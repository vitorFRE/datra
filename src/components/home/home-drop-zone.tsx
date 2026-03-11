import { useCallback, useRef } from "react"
import { IconUpload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type HomeDropZoneProps = {
  onFileSelect: (file: File) => void
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_SIZE_MB = 50

function isValidFile(file: File): boolean {
  if (!ACCEPTED_TYPES.includes(file.type)) return false
  if (file.size > MAX_SIZE_MB * 1024 * 1024) return false
  return true
}

export function HomeDropZone({ onFileSelect }: HomeDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (file: File | null) => {
      if (!file || !isValidFile(file)) return
      onFileSelect(file)
    },
    [onFileSelect]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      handleFile(file ?? null)
      e.target.value = ""
    },
    [handleFile]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      handleFile(e.dataTransfer.files?.[0] ?? null)
    },
    [handleFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleClick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  return (
    <section className="mx-auto w-full max-w-4xl">
      <Card
        className={cn(
          "group cursor-pointer border-2 border-dashed border-primary/30 p-12 transition-all hover:border-primary dark:border-primary/20",
          "flex flex-col items-center justify-center shadow-sm"
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          className="hidden"
          onChange={handleChange}
        />
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10 transition-transform group-hover:scale-110">
          <IconUpload className="size-10 text-primary" />
        </div>
        <h3 className="mb-2 text-xl font-bold">Arraste e solte sua imagem aqui</h3>
        <p className="mb-8 text-muted-foreground">
          Suporta JPG, PNG, WEBP até 50MB
        </p>
        <Button size="lg" onClick={handleClick} className="min-w-[180px] shadow-lg">
          Selecionar Imagem
        </Button>
      </Card>
    </section>
  )
}
