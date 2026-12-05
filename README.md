# Warga Slowy

Situs komunitas Warga Slowy, dibangun dengan React, TypeScript, dan Zustand.

## Stack

- React 19 + TypeScript
- Vite
- React Router (routing per halaman)
- Zustand 5 (state filter materi, dipersist ke `localStorage`)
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
    layout/          Header, Footer, Layout, ScrollManager
  data/              konten statis: link, navigasi, repositori, peta topik
  hooks/             hook turunan (useFilteredRepos)
  pages/             satu file per halaman
  store/             store Zustand
  styles/            global.css + CSS per halaman
public/              logo.svg
manual/              file referensi lokal (desain asli), tidak ikut git
```
