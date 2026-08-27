import { env } from "cloudflare:workers"

import { MUTATIONS, type Series } from "#/lib/budgies.ts"

const MODEL = "claude-sonnet-4.6"

const KNOWN_MUTATIONS = MUTATIONS.map((m) => m.english).join(", ")

const PROMPT = `أنت خبير في طيور الدُرّة (البادجي). حلّل صورة طائر البادجي في المقدّمة وحدّد طفرته ولونه وجنسه بدقة من خلال علامات الريش والتموجات ولون القشدة.
أعِد JSON واحداً فقط بهذا الشكل (بدون أي نص آخر ولا علامات مائلة):
{
  "mutation": "الاسم الإنجليزي للطفرة الأكثر احتمالاً",
  "series": "green أو blue أو yellow أو white أو muted",
  "gender": "male أو female أو unknown",
  "genderCertainty": "high أو medium أو low",
  "confidence": "0.0 إلى 1.0",
  "reasons": "جملة عربية تشرح مبرر التحديد بالاعتماد على علامات الريش والتموجات ولون القشدة"
}
قائمة الطفرات المقبولة (الاسم الإنجليزي): ${KNOWN_MUTATIONS}.
قاعدة الجنس: الذكر البالغ قشدة زرقاء/بنفسجية، الأنثى البالغة قشدة بنية/متقشرة. إذا لم تكن متأكداً ضع gender=unknown. لا تُضِف أي نص خارج JSON.`

interface ProviderMessage {
  type?: string
  text?: string
}

interface ProviderEnvelope {
  status?: string
  data?: {
    content?: ProviderMessage[]
  }
}

function parseSseText(body: string): string {
  let provider: { content?: ProviderMessage[] } | undefined
  for (const line of body.split("\n")) {
    const trimmed = line.trim()
    if (!trimmed.startsWith("data:")) continue
    const dataStr = trimmed.slice(5).trim()
    if (!dataStr) continue
    try {
      const parsed = JSON.parse(dataStr) as ProviderEnvelope
      if (parsed && parsed.status === "succeeded" && parsed.data) {
        provider = parsed.data
      }
    } catch {
      // ignore non-JSON or lifecycle-only lines
    }
  }
  if (!provider?.content) return ""
  return provider.content
    .map((c) => c?.text ?? "")
    .join(" ")
    .trim()
}

interface RawAnalysis {
  mutation?: unknown
  series?: unknown
  gender?: unknown
  genderCertainty?: unknown
  confidence?: unknown
  reasons?: unknown
}

function extractJson(text: string): RawAnalysis {
  const cleaned = text.replace(/```json|```/g, "").trim()
  const start = cleaned.indexOf("{")
  const end = cleaned.lastIndexOf("}")
  if (start === -1 || end === -1) return {}
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as RawAnalysis
  } catch {
    return {}
  }
}

function toSeries(value: unknown): Series {
  if (typeof value === "string") {
    const s = value.toLowerCase()
    if (s === "green" || s === "blue" || s === "yellow" || s === "white" || s === "muted") {
      return s
    }
  }
  return "muted"
}

function matchMutation(name: unknown) {
  if (typeof name !== "string") return undefined
  const n = name.toLowerCase()
  return (
    MUTATIONS.find((m) => m.english.toLowerCase() === n) ??
    MUTATIONS.find(
      (m) => m.english.toLowerCase().includes(n) || n.includes(m.english.toLowerCase()),
    )
  )
}

/**
 * اقرأ الإعداد من ربط Cloudflare (env) أو من process.env (متاح أثناء التطوير).
 * بهذا يعمل التحليل في بيئة التطوير وبيئة الإنتاج على حدّ سواء.
 */
function getConfig(key: keyof Cloudflare.Env): string | undefined {
  const binding = (env ?? {})[key] as string | undefined
  if (binding) return binding
  const proc = globalThis.process?.env as Record<string, string | undefined> | undefined
  return proc?.[key]
}

export async function analyzeBudgieImage(imageDataUrl: string) {
  const baseUrl = getConfig("REACTUS_BASE_URL")
  const apiKey = getConfig("BTY_LLM_SERVER_API_KEY")
  const projectId = getConfig("HAPPYSEEDS_PROJECT_ID")

  if (!baseUrl || !apiKey || !projectId) {
    throw new Error("Missing server configuration for image analysis")
  }

  const mimeMatch = /^data:(image\/[a-z]+);base64,(.+)$/s.exec(imageDataUrl)
  const mediaType = mimeMatch?.[1] ?? "image/png"
  const base64 = (mimeMatch?.[2] ?? imageDataUrl).replace(/\s/g, "")

  const body = {
    model: MODEL,
    max_tokens: 1024,
    stream: false,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType,
              data: base64,
            },
          },
          { type: "text", text: PROMPT },
        ],
      },
    ],
  }

  const res = await fetch(`${baseUrl}/v1/llm_server/sse`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "x-bty-model": MODEL,
      "x-bty-app": projectId,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    throw new Error(`Analysis service error: ${res.status}`)
  }

  const text = parseSseText(await res.text())
  if (!text) {
    throw new Error("Analysis returned no text")
  }

  const raw = extractJson(text)
  const matched = matchMutation(raw.mutation)

  const genderRaw = typeof raw.gender === "string" ? raw.gender : "unknown"
  const gender =
    genderRaw === "male"
      ? "ذكر"
      : genderRaw === "female"
        ? "أنثى"
        : "غير محدد"

  const confidence =
    typeof raw.confidence === "number"
      ? Math.max(0, Math.min(1, raw.confidence))
      : undefined

  return {
    mutationId: matched?.id,
    name: matched?.name ?? (typeof raw.mutation === "string" ? raw.mutation : undefined),
    english: matched?.english ?? (typeof raw.mutation === "string" ? raw.mutation : undefined),
    series: matched?.series ?? toSeries(raw.series),
    swatch: matched?.swatch,
    short: matched?.short,
    gender,
    genderKey: genderRaw,
    genderCertainty:
      typeof raw.genderCertainty === "string" ? raw.genderCertainty : undefined,
    confidence,
    reasons: typeof raw.reasons === "string" ? raw.reasons : undefined,
  }
}
