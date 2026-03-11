import { IconTrash, IconSparkles, IconDownload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AspectRatio } from "@/components/ui/aspect-ratio"

type ImagePreviewCardProps = {
  file: File
  previewUrl: string
  hasMetadata: boolean
  onClear: () => void
  onRemoveMetadata: () => void
  onDownload: () => void
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function ImagePreviewCard({
  file,
  previewUrl,
  hasMetadata,
  onClear,
  onRemoveMetadata,
  onDownload,
}: ImagePreviewCardProps) {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border/50 pb-4">
          <CardTitle className="text-lg">Pré-visualização da Imagem</CardTitle>
          <CardDescription>
            {file.name} • {formatFileSize(file.size)}
          </CardDescription>
          <CardAction>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-destructive"
              onClick={onClear}
              aria-label="Remover imagem"
            >
              <IconTrash className="size-5" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="relative overflow-hidden rounded-lg border border-border bg-muted">
            <AspectRatio ratio={16 / 9} className="flex items-center justify-center">
              <img
                src={previewUrl}
                alt={file.name}
                className="h-full w-full object-cover"
              />
            </AspectRatio>
            {hasMetadata && (
              <Badge
                variant="destructive"
                className="absolute right-4 top-4 text-[10px] uppercase tracking-widest shadow-lg"
              >
                Contém Metadados
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Button
          size="lg"
          className="flex-1 gap-2"
          onClick={onRemoveMetadata}
        >
          <IconSparkles className="size-5" />
          Remover Todos os Metadados
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className="flex-1 gap-2"
          onClick={onDownload}
        >
          <IconDownload className="size-5" />
          Baixar Limpa
        </Button>
      </div>
    </div>
  )
}
