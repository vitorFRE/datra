export function HomeFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card px-4 py-6 md:px-6 lg:px-20">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="text-xs text-muted-foreground">
          © 2026 Utilitário Datra. Criado para uma web preocupada com a
          privacidade.
        </p>
        <div className="flex items-center gap-6">
          <span className="text-xs text-muted-foreground">Status: Operacional</span>
          <div className="flex size-4 items-center justify-center rounded-full bg-primary/20">
            <div className="size-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </footer>
  )
}
