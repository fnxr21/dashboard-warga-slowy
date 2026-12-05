# Warga Slowy

Situs komunitas Warga Slowy, dibangun dengan React, TypeScript, dan Zustand.

## Stack

- React 19 + TypeScript
- Vite
- React Router (routing per halaman)
- Tailwind CSS v4 (tema di `src/styles/global.css`, mobile-first: `xs` 480, `sm` 640, `md` 768, `lg` 1024)
- Zustand 5 (filter materi dipersist ke `localStorage`, state menu mobile)
- ESLint + Prettier

## Menjalankan

```bash
npm install
npm run dev        # server pengembangan
npm run build      # typecheck + build produksi ke dist/
npm run preview    # menjalankan hasil build
npm run lint       # ESLint
npm run format     # Prettier
```

## Struktur

```
src/
  components/        komponen bersama (RepoRow, TopicMap, Terminal, ...)
    ui/              primitif: Section, ButtonLink, SmartLink
    layout/          Header, Footer, Layout, ScrollManager
  data/              konten statis: link, navigasi, repositori, peta topik
  hooks/             hook turunan (useFilteredRepos)
  pages/             satu file per halaman
  store/             store Zustand
  styles/            global.css: token warna, font, utilitas bersama
public/              logo.svg
manual/              file referensi lokal (desain asli), tidak ikut git
```
