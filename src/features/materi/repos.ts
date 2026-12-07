export type RepoTag = 'Bahasa' | 'Low-level' | 'OS' | 'Linux' | 'Live'

export interface Repo {
  name: string
  description: string
  language: string
  tag: RepoTag
}

export const REPOS: readonly Repo[] = [
  {
    name: 'tutorial-python',
    description: 'Kode sumber tutorial Python. Titik awal untuk pemula.',
    language: 'Python',
    tag: 'Bahasa',
  },
  {
    name: 'tutorial-java',
    description: 'Kode sumber tutorial Java untuk Warga Slowy.',
    language: 'Java',
    tag: 'Bahasa',
  },
  {
    name: 'tutorial-rust',
    description: 'Kode sumber tutorial Rust dari video YouTube.',
    language: 'Rust',
    tag: 'Bahasa',
  },
  {
    name: 'tutorial-assembly-aarch64',
    description: 'Tutorial Assembly untuk arsitektur AArch64 (ARM 64-bit).',
    language: 'Assembly',
    tag: 'Low-level',
  },
  {
    name: 'materi-arsitektur-komputer',
    description: 'Memahami cara kerja mesin di balik kode.',
    language: 'Materi',
    tag: 'Low-level',
  },
  {
    name: 'enya',
    description: 'Belajar membuat bootloader bersama Warga Slowy.',
    language: 'C',
    tag: 'OS',
  },
  {
    name: 'VibeCodingLunaOs',
    description: 'Versi Luna OS yang dibuat dengan gaya vibe coding.',
    language: 'Assembly',
    tag: 'OS',
  },
  {
    name: 'belajar-container',
    description: 'Belajar cara kerja container dari dasar.',
    language: 'C',
    tag: 'OS',
  },
  {
    name: 'slowy-env',
    description: 'Dotfiles Wayland dengan Quickshell untuk Warga Slowy.',
    language: 'QML',
    tag: 'Linux',
  },
  {
    name: 'belajar_bareng',
    description: 'Materi dari sesi livestream belajar bareng.',
    language: 'Jupyter',
    tag: 'Live',
  },
]

export const ALL_TAG = 'Semua'
export type TagFilter = typeof ALL_TAG | RepoTag

export const TAG_FILTERS: readonly TagFilter[] = [ALL_TAG, ...new Set(REPOS.map((r) => r.tag))]
