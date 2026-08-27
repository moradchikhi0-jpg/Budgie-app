import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"

import { analyzeBudgieImage } from "./analyze.server.ts"

export const analyzeBudgie = createServerFn({ method: "POST" })
  .validator(z.object({ imageDataUrl: z.string().min(1) }))
  .handler(async ({ data }) => analyzeBudgieImage(data.imageDataUrl))

export type AnalyzeResult = Awaited<ReturnType<typeof analyzeBudgieImage>>
