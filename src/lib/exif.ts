import exifr from "exifr"

export type DisplayMetadata = {
  date: string | null
  camera: string | null
  lens: string | null
  gps: { coords: string; location: string } | null
  dimensions: string | null
  exposure: string | null
  software: string | null
}

type ExifResult = Awaited<ReturnType<typeof exifr.parse>>
type ImageDimensions = { width: number; height: number }

function formatDate(value: Date | string | undefined): string | null {
  if (!value) return null
  const d = typeof value === "string" ? new Date(value) : value
  if (Number.isNaN(d.getTime())) return null
  const day = d.getDate()
  const months = [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ]
  const month = months[d.getMonth()]
  const year = d.getFullYear()
  const hours = d.getHours().toString().padStart(2, "0")
  const mins = d.getMinutes().toString().padStart(2, "0")
  return `${day} ${month} ${year} • ${hours}:${mins}`
}

function formatGpsCoords(lat: number, lng: number): string {
  const latDir = lat >= 0 ? "N" : "S"
  const lngDir = lng >= 0 ? "E" : "W"
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`
}

export function exifToDisplayMetadata(
  exifResult: ExifResult | null,
  dimensions: ImageDimensions | null,
  gpsResult: { latitude: number; longitude: number } | null
): DisplayMetadata {
  if (!exifResult) {
    return {
      date: null,
      camera: null,
      lens: null,
      gps: null,
      dimensions: dimensions
        ? `${dimensions.width} x ${dimensions.height} px`
        : null,
      exposure: null,
      software: null,
    }
  }

  const date = formatDate(
    exifResult.DateTimeOriginal ?? exifResult.CreateDate ?? undefined
  )
  const make = exifResult.Make as string | undefined
  const model = exifResult.Model as string | undefined
  const camera = [make, model].filter(Boolean).join(" ") || null
  const lens = (exifResult.LensModel as string | undefined) ?? null

  let gps: { coords: string; location: string } | null = null
  if (gpsResult) {
    gps = {
      coords: formatGpsCoords(gpsResult.latitude, gpsResult.longitude),
      location: "—",
    }
  }

  const dims = dimensions
    ? `${dimensions.width} x ${dimensions.height} px`
    : exifResult.ImageWidth && exifResult.ImageHeight
      ? `${exifResult.ImageWidth} x ${exifResult.ImageHeight} px`
      : null

  const exp = exifResult.ExposureTime
  const fnum = exifResult.FNumber
  const iso = exifResult.ISO
  const exposureParts: string[] = []
  if (exp != null) {
    const expStr =
      typeof exp === "number"
        ? exp >= 1
          ? `${exp}s`
          : `1/${Math.round(1 / exp)}s`
        : String(exp)
    exposureParts.push(expStr)
  }
  if (fnum != null) exposureParts.push(`f/${fnum}`)
  if (iso != null) exposureParts.push(`ISO ${iso}`)
  const exposure = exposureParts.length > 0 ? exposureParts.join(", ") : null

  const software = (exifResult.Software as string | undefined) ?? null

  return {
    date,
    camera,
    lens,
    gps,
    dimensions: dims,
    exposure,
    software,
  }
}

export async function parseImageMetadata(
  file: File,
  previewUrl: string
): Promise<{ metadata: DisplayMetadata; hasMetadata: boolean }> {
  const [exifResult, gpsResult] = await Promise.all([
    exifr.parse(file).catch(() => null),
    exifr.gps(file).catch(() => null),
  ])

  const dimensions = await new Promise<ImageDimensions | null>((resolve) => {
    const img = new Image()
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight })
    }
    img.onerror = () => resolve(null)
    img.src = previewUrl
  })

  const metadata = exifToDisplayMetadata(exifResult, dimensions, gpsResult)
  const hasMetadata = exifResult != null

  return { metadata, hasMetadata }
}
