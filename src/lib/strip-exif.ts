import exifr from "exifr"

export async function stripExifToBlob(file: File, previewUrl: string): Promise<Blob> {
  const [img, rotation] = await Promise.all([
    loadImage(previewUrl),
    exifr.rotation(file).catch(() => null),
  ])

  const w = img.naturalWidth
  const h = img.naturalHeight

  let canvasW = w
  let canvasH = h
  if (rotation?.canvas && rotation?.dimensionSwapped) {
    canvasW = h
    canvasH = w
  }

  const canvas = document.createElement("canvas")
  canvas.width = canvasW
  canvas.height = canvasH
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas 2d context not available")

  if (rotation?.canvas) {
    ctx.translate(canvasW / 2, canvasH / 2)
    ctx.rotate(rotation.rad)
    ctx.scale(rotation.scaleX, rotation.scaleY)
    ctx.drawImage(img, -w / 2, -h / 2, w, h)
  } else {
    ctx.drawImage(img, 0, 0)
  }

  const mime = file.type || "image/jpeg"
  const quality = mime === "image/jpeg" ? 0.92 : undefined

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error("Failed to create blob"))
      },
      mime,
      quality
    )
  })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error("Failed to load image"))
    img.src = src
  })
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function getCleanFilename(originalName: string): string {
  const lastDot = originalName.lastIndexOf(".")
  if (lastDot === -1) return `${originalName}_limpa`
  const base = originalName.slice(0, lastDot)
  const ext = originalName.slice(lastDot)
  return `${base}_limpa${ext}`
}
