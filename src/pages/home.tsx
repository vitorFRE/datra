import { useState, useCallback, useEffect, useRef } from "react"
import { HomeHeader } from "@/components/home/home-header"
import { HomeHero } from "@/components/home/home-hero"
import { HomeDropZone } from "@/components/home/home-drop-zone"
import { ImagePreviewCard } from "@/components/home/image-preview-card"
import { MetadataPanel } from "@/components/home/metadata-panel"
import { HomeFooter } from "@/components/home/home-footer"
import { parseImageMetadata } from "@/lib/exif"
import {
  stripExifToBlob,
  downloadBlob,
  getCleanFilename,
} from "@/lib/strip-exif"
import type { DisplayMetadata } from "@/lib/exif"

export function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [metadata, setMetadata] = useState<DisplayMetadata | null>(null)
  const [hasMetadata, setHasMetadata] = useState(false)
  const [isLoadingMetadata, setIsLoadingMetadata] = useState(false)
  const [cleanBlob, setCleanBlob] = useState<Blob | null>(null)
  const parsingForRef = useRef<File | null>(null)

  const handleFileSelect = useCallback(
    (file: File) => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      const url = URL.createObjectURL(file)
      setSelectedFile(file)
      setPreviewUrl(url)
      setMetadata(null)
      setHasMetadata(false)
      setIsLoadingMetadata(true)
      setCleanBlob(null)

      parsingForRef.current = file
      parseImageMetadata(file, url).then(
        ({ metadata: m, hasMetadata: hm }) => {
          if (parsingForRef.current === file) {
            setMetadata(m)
            setHasMetadata(hm)
          }
          setIsLoadingMetadata(false)
        },
        () => {
          if (parsingForRef.current === file) {
            setMetadata(null)
            setHasMetadata(false)
          }
          setIsLoadingMetadata(false)
        }
      )
    },
    [previewUrl]
  )

  const handleClear = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setSelectedFile(null)
    setPreviewUrl(null)
    setMetadata(null)
    setHasMetadata(false)
    setIsLoadingMetadata(false)
    setCleanBlob(null)
  }, [previewUrl])

  const ensureCleanBlob = useCallback(async (): Promise<Blob | null> => {
    if (!selectedFile || !previewUrl) return null
    if (cleanBlob) return cleanBlob
    try {
      const blob = await stripExifToBlob(selectedFile, previewUrl)
      setCleanBlob(blob)
      return blob
    } catch {
      return null
    }
  }, [selectedFile, previewUrl, cleanBlob])

  const handleRemoveMetadata = useCallback(async () => {
    const blob = await ensureCleanBlob()
    if (blob) setHasMetadata(false)
  }, [ensureCleanBlob])

  const handleDownload = useCallback(async () => {
    const blob = await ensureCleanBlob()
    if (blob && selectedFile) {
      downloadBlob(blob, getCleanFilename(selectedFile.name))
    }
  }, [ensureCleanBlob, selectedFile])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <HomeHeader />
      <main className="flex flex-1 flex-col items-center px-4 py-10 md:px-6 lg:px-20">
        <div className="mx-auto w-full max-w-[1200px]">
          <HomeHero />
          <HomeDropZone onFileSelect={handleFileSelect} />

          {selectedFile && previewUrl && (
            <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col gap-6 lg:col-span-7">
                <ImagePreviewCard
                  file={selectedFile}
                  previewUrl={previewUrl}
                  hasMetadata={hasMetadata}
                  onClear={handleClear}
                  onRemoveMetadata={handleRemoveMetadata}
                  onDownload={handleDownload}
                />
              </div>
              <div className="lg:col-span-5">
                <MetadataPanel
                  metadata={metadata}
                  isLoading={isLoadingMetadata}
                />
              </div>
            </section>
          )}
        </div>
      </main>
      <HomeFooter />
    </div>
  )
}
