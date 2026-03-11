# Datra

Remova metadados (EXIF) de imagens direto no navegador. Tudo roda no seu dispositivo — nada é enviado a servidores.

## O que faz

- **Selecionar imagem** — Arraste e solte ou escolha um arquivo (JPG, PNG, WEBP até 50 MB).
- **Ver metadados** — Exibe data, câmera, lente, GPS, exposição e outros dados extraídos da imagem.
- **Remover metadados** — Gera uma cópia da imagem sem EXIF, preservando a orientação.
- **Baixar limpa** — Download da imagem sem metadados, com nome no formato `arquivo_limpa.ext`.

O processamento usa **exifr** para leitura dos metadados e **Canvas API** para gerar a imagem limpa, mantendo privacidade e funcionando offline.

## Stack

- Vite, React 19, TypeScript
- Tailwind CSS v4, shadcn/ui
- [exifr](https://www.npmjs.com/package/exifr) — leitura de EXIF

## Desenvolvimento

```bash
pnpm install
pnpm run dev
```

Build: `pnpm run build`
