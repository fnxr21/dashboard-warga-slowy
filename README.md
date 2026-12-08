# Warga Slowy

Situs komunitas Warga Slowy, dibangun dengan React, TypeScript, dan Zustand.

## Stack

- React 19 + TypeScript
- Vite
- React Router (routing per halaman)
- Tailwind CSS v4 (tema Everblush di `src/styles/global.css`, mobile-first: `xs` 480, `sm` 640, `md` 768, `lg` 1024)
- Zustand 5 (filter materi dipersist ke `localStorage`, menu mobile, loading screen, data People)
- Motion (`motion/react`, penerus Framer Motion) untuk loading screen
- ESLint + Prettier

## Menjalankan

```bash
npm install
npm run dev        # server pengembangan (atau: make run)
npm run build      # typecheck + build produksi ke dist/
npm run preview    # menjalankan hasil build
npm run lint       # ESLint
npm run format     # Prettier
```

## Struktur

```
src/
  app/               entry point (main.tsx) dan router
  components/
    layout/          Header, Footer, Layout, LoadingScreen, Brand, ScrollManager
    ui/              komponen umum: Section, ButtonLink, SmartLink, Crumb, PageTitle,
                     NumberCardGrid, NumberedList, CtaSection, Stamp, Terminal, Icons
  features/          satu folder per fitur: komponen, store, dan data milik fitur itu
    home/            ProcessSteps, daftar stack
    materi/          RepoRow, TopicMap, filter repositori (store + hook), data repo & topik
    people/          People (anggota org GitHub), Moderator, dan Partner, beserta datanya
  data/              data lintas halaman: link sosial, navigasi
  lib/               helper kecil (format angka, kelas layout)
  pages/             satu file per halaman
  store/             state global (useUiStore: menu mobile, loading screen)
  styles/            global.css: token warna, font, utilitas bersama
public/              wargaslowy_banner.png (logo & favicon)
manual/              file referensi lokal (desain asli), tidak ikut git
```

### Menambah moderator atau partner

Tambahkan satu entri di `MODERATORS` atau `PARTNERS` dalam `src/features/people/people.ts`.
