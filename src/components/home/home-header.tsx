import { IconPhotoSearch, IconLock } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"

export function HomeHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/95 px-4 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6 lg:px-20">
      <div className="flex items-center gap-3 text-primary">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
          <IconPhotoSearch className="size-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold leading-tight tracking-tight text-foreground">
          Datra
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <Badge
          variant="secondary"
          className="hidden items-center gap-2 bg-green-500/10 text-green-600 dark:bg-green-400/90 dark:text-green-950 md:flex"
        >
          <IconLock className="size-3.5" />
          100% Local e Privado
        </Badge>
      </div>
    </header>
  )
}
