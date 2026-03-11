import { IconInfoCircle, IconShieldCheck } from "@tabler/icons-react"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import type { DisplayMetadata } from "@/lib/exif"

type MetadataItem = {
  label: string
  value: string | null | { coords: string; location: string }
}

type MetadataPanelProps = {
  metadata: DisplayMetadata | null
  isLoading?: boolean
}

function MetadataRow({ label, value }: MetadataItem) {
  const gps = typeof value === "object" && value !== null && "coords" in value
    ? (value as { coords: string; location: string })
    : null
  const text = gps ? null : (value ?? "—")
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-right">
        {gps ? (
          <>
            <p className="text-sm font-medium">{gps.coords}</p>
            <p className="mt-1 text-[10px] font-bold uppercase text-primary">
              {gps.location}
            </p>
          </>
        ) : (
          <span className="text-sm font-medium">{typeof text === "string" ? text : "—"}</span>
        )}
      </div>
    </div>
  )
}

export function MetadataPanel({ metadata, isLoading }: MetadataPanelProps) {
  if (isLoading) {
    return (
      <Card className="flex h-full flex-col border border-border shadow-sm">
        <CardHeader className="border-b border-border pb-5">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <IconInfoCircle className="size-5 text-primary" />
            Análise de Metadados
          </h3>
        </CardHeader>
        <CardContent className="space-y-4 p-5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[85%]" />
          <Skeleton className="h-4 w-[75%]" />
          <Skeleton className="h-4 w-[90%]" />
        </CardContent>
        <CardFooter className="mt-auto rounded-b-xl bg-muted/30 p-5">
          <div className="flex items-center gap-3 text-xs italic text-muted-foreground">
            <IconShieldCheck className="size-4 shrink-0" />
            Analisando...
          </div>
        </CardFooter>
      </Card>
    )
  }

  if (!metadata) {
    return (
      <Card className="flex h-full flex-col border border-border shadow-sm">
        <CardHeader className="border-b border-border pb-5">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <IconInfoCircle className="size-5 text-primary" />
            Análise de Metadados
          </h3>
        </CardHeader>
        <CardContent className="flex flex-1 items-center justify-center p-5">
          <p className="text-center text-sm text-muted-foreground">
            Nenhum metadado EXIF encontrado
          </p>
        </CardContent>
        <CardFooter className="mt-auto rounded-b-xl bg-muted/30 p-5">
          <div className="flex items-center gap-3 text-xs italic text-muted-foreground">
            <IconShieldCheck className="size-4 shrink-0" />
            Toda a informação é extraída no navegador e nunca é enviada para
            nenhum servidor.
          </div>
        </CardFooter>
      </Card>
    )
  }

  const items: MetadataItem[] = [
    { label: "Data da Foto", value: metadata.date },
    { label: "Modelo da Câmera", value: metadata.camera },
    { label: "Lente", value: metadata.lens },
    { label: "Coordenadas GPS", value: metadata.gps },
    { label: "Dimensões", value: metadata.dimensions },
    { label: "Exposição", value: metadata.exposure },
    { label: "Software", value: metadata.software },
  ]

  return (
    <Card className="flex h-full flex-col border border-border shadow-sm">
      <CardHeader className="border-b border-border pb-5">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <IconInfoCircle className="size-5 text-primary" />
          Análise de Metadados
        </h3>
      </CardHeader>
      <CardContent className="space-y-0 p-5">
        {items.map((item, i) => (
          <div key={item.label}>
            <MetadataRow label={item.label} value={item.value} />
            {i < items.length - 1 && <Separator className="my-0" />}
          </div>
        ))}
      </CardContent>
      <CardFooter className="mt-auto rounded-b-xl bg-muted/30 p-5">
        <div className="flex items-center gap-3 text-xs italic text-muted-foreground">
          <IconShieldCheck className="size-4 shrink-0" />
          Toda a informação acima é extraída no navegador e nunca é enviada
          para nenhum servidor.
        </div>
      </CardFooter>
    </Card>
  )
}
