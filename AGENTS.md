# AGENTS.md

This document provides an overview of the Vishal Photo Studio project for developers and AI agents.

## Project Overview

A personal photography portfolio website. Single-page app with sticky navigation, hero section, client-side photo gallery with upload, about, and contact sections.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
├── src/
│   ├── routes/
│   │   ├── __root.tsx   # HTML shell, sets page title
│   │   └── index.tsx    # Entire portfolio (all sections)
│   ├── components/ui/   # shadcn primitives (unused by portfolio, safe to remove)
│   ├── lib/utils.ts     # cn() helper
│   └── styles.css       # Tailwind v4 globals, dark background
├── content/             # Content Collections markdown (from template, unused)
├── public/              # Static assets
├── netlify.toml         # Netlify build config
└── vite.config.ts       # Vite plugins
```

## Key Decisions

- **All sections on one page**: Home, Gallery, About, Contact are anchor-linked within `index.tsx`. No multi-page routing needed for a simple portfolio.
- **Client-side gallery only**: Photos uploaded via `<input type="file">` are held in React state as base64 data URLs. They reset on page refresh. To persist uploads, integrate Netlify Blobs.
- **Dark theme colors are inline arbitrary values**: `bg-[#0b1220]`, `bg-[#1e293b]` etc. match the original design spec exactly.
- **Placeholder contact info**: WhatsApp (`91XXXXXXXXXX`) and email (`yourmail@gmail.com`) should be replaced with real contact details.
- **Unused template files**: `content/`, `content-collections.ts`, and `src/components/ui/` are left over from the portfolio template scaffold and are harmless.

## Conventions

- Components: PascalCase
- Tailwind utility classes throughout
- `@/` alias resolves to `src/`
