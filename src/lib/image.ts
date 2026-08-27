const MAX_BYTES = 1048576 // 1 MiB

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ""
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  const mime = blob.type === "image/jpeg" ? "image/jpeg" : "image/png"
  return `data:${mime};base64,${bytesToBase64(bytes)}`
}

/**
 * Compresses a user-selected image down to a small, whitespace-free PNG/JPEG
 * data URI so it can be sent to the analysis service within the size limit.
 * Runs entirely in the browser; the original file is never uploaded.
 */
export async function fileToAnalysisDataUrl(file: File): Promise<string> {
  const bmp = await createImageBitmap(file)
  let maxDim = 1024

  for (let attempt = 0; attempt < 6; attempt++) {
    const scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height))
    const width = Math.max(1, Math.round(bmp.width * scale))
    const height = Math.max(1, Math.round(bmp.height * scale))

    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas not supported")
    ctx.drawImage(bmp, 0, 0, width, height)

    const png = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png"),
    )
    if (png && png.size <= MAX_BYTES) {
      return blobToDataUrl(png)
    }

    const jpeg = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    )
    if (jpeg && jpeg.size <= MAX_BYTES) {
      return blobToDataUrl(jpeg)
    }

    maxDim = Math.round(maxDim * 0.7)
  }

  throw new Error("تعذّر تجهيز الصورة للتحليل")
}
