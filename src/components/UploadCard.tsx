import { useServerFn } from "@tanstack/react-start"
import { useRef, useState } from "react"

import { Button } from "#/components/ui/button.tsx"
import { analyzeBudgie, type AnalyzeResult } from "#/features/analyze.functions.ts"
import { SERIES_LABEL } from "#/lib/budgies.ts"
import { fileToAnalysisDataUrl } from "#/lib/image.ts"

const CERTAINTY_LABEL: Record<string, string> = {
  high: "احتمال مرتفع",
  medium: "احتمال متوسط",
  low: "احتمال منخفض",
}

function ConfidenceBar({ value }: { value?: number }) {
  if (value === undefined) return null
  const pct = Math.round(value * 100)
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-muted-foreground">درجة الثقة</span>
        <span className="font-bold text-brand-deep">{pct}%</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function UploadCard() {
  const analyzeFn = useServerFn(analyzeBudgie)
  const inputRef = useRef<HTMLInputElement>(null)
  const fileRef = useRef<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalyzeResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const applyFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return
    fileRef.current = file
    setPreview(URL.createObjectURL(file))
    setResult(null)
    setError(null)
    setAnalyzing(false)
  }

  const analyze = async () => {
    const file = fileRef.current
    if (!file) return
    setAnalyzing(true)
    setError(null)
    setResult(null)
    try {
      const imageDataUrl = await fileToAnalysisDataUrl(file)
      const res = await analyzeFn({ data: { imageDataUrl } })
      setResult(res)
    } catch (e) {
      setError(
        e instanceof Error && e.message
          ? e.message
          : "تعذّر تحليل الصورة. حاول مرة أخرى.",
      )
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="rounded-3xl bg-card p-5 shadow-[0_18px_50px_-20px_rgba(50,90,50,0.4)] ring-1 ring-border">
        <h2 className="font-display text-xl font-extrabold text-foreground">
          ارفع صورة بادجيتك
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          اختر صورة واضحة من الأمام قدر الإمكان لنقرأ ألوانها وطفرتها.
        </p>

        {/* Drop zone */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click()
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            applyFile(e.dataTransfer.files?.[0])
          }}
          className={`mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
            dragging
              ? "border-brand bg-leaf"
              : "border-border bg-muted/40 hover:border-brand/60 hover:bg-leaf/50"
          }`}
        >
          {preview ? (
            <img
              src={preview}
              alt="معاينة صورة البادجي"
              className="max-h-52 rounded-xl object-contain"
            />
          ) : (
            <>
              <div className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 16V4m0 0L7 9m5-5 5 5" />
                  <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-foreground">
                اسحب الصورة هنا أو اضغط للاختيار
              </p>
              <p className="text-xs text-muted-foreground">
                JPG أو PNG — يُقلَّص حجم الصورة تلقائياً
              </p>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => applyFile(e.target.files?.[0])}
          />
        </div>

        {/* Analyze */}
        <Button
          className="mt-4 w-full"
          size="lg"
          disabled={!preview || analyzing}
          onClick={analyze}
        >
          {analyzing ? "جارٍ تحليل الصورة..." : "ابدأ التحليل"}
        </Button>
        {preview && !result && !analyzing && !error && (
          <p className="mt-2 text-center text-xs text-muted-foreground">
            تُرسَل نسخة مصغّرة من الصورة إلى خدمة ذكاء اصطناعي لتحليلها.
          </p>
        )}

        {/* Analyzing */}
        {analyzing && (
          <div className="mt-4 rounded-2xl bg-muted/50 p-5">
            <div className="flex items-center gap-3">
              <span className="size-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
              <p className="text-sm font-medium text-foreground">
                نقرأ تموجات الريش وألوان القشدة...
              </p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
            <p className="text-sm font-bold text-destructive">لم يكتمل التحليل</p>
            <p className="mt-1 text-sm text-destructive/90">{error}</p>
          </div>
        )}

        {/* Result */}
        {result && !analyzing && (
          <div className="mt-4 rounded-2xl border border-border bg-background p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-brand">نتيجة التحديد</p>
              <span className="rounded-full bg-leaf px-2.5 py-0.5 text-[11px] font-bold text-brand-deep">
                تحليل بالذكاء الاصطناعي
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span
                className="size-4 shrink-0 rounded-full ring-2 ring-white"
                style={{ background: result.swatch ?? "#999" }}
              />
              <h3 className="font-display text-lg font-extrabold text-foreground">
                {result.name ?? "طفرة غير معروفة"}
              </h3>
              {result.english && (
                <span className="text-sm font-medium text-muted-foreground">
                  {result.english}
                </span>
              )}
            </div>
            {result.series && (
              <p className="mt-1 text-sm font-semibold text-muted-foreground">
                {SERIES_LABEL[result.series]}
              </p>
            )}

            {result.short && (
              <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                {result.short}
              </p>
            )}

            {result.reasons && (
              <p className="mt-3 rounded-xl bg-leaf/50 p-3 text-sm leading-relaxed text-foreground/90">
                <span className="font-bold text-brand-deep">لماذا هذا التحديد؟ </span>
                {result.reasons}
              </p>
            )}

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-muted/50 p-3">
                <p className="text-xs font-bold text-muted-foreground">الجد: الجنس</p>
                <p className="mt-1 font-display text-lg font-extrabold text-foreground">
                  {result.gender}
                </p>
                {result.genderCertainty && CERTAINTY_LABEL[result.genderCertainty] && (
                  <p className="text-xs text-muted-foreground">
                    {CERTAINTY_LABEL[result.genderCertainty]}
                  </p>
                )}
              </div>
              <ConfidenceBar value={result.confidence} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
