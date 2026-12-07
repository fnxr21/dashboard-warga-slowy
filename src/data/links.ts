export const LINKS = {
  youtube: 'https://www.youtube.com/@arfyslowy',
  instagram: 'https://www.instagram.com/arfy.slowy/',
  threads: 'https://www.threads.com/@arfy.slowy',
  github: 'https://github.com/WargaSlowy',
  githubRepos: 'https://github.com/orgs/WargaSlowy/repositories',
  githubPeople: 'https://github.com/orgs/WargaSlowy/people',
  portfolio: 'https://slowy-portofolio-website.vercel.app/',
  discord: 'https://discord.gg/2nttUSj63W',
} as const

export type SocialKey = 'discord' | 'youtube' | 'instagram' | 'threads' | 'github' | 'portfolio'

export const SOCIALS: ReadonlyArray<{ key: SocialKey; label: string }> = [
  { key: 'discord', label: 'Discord' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'threads', label: 'Threads' },
  { key: 'github', label: 'GitHub' },
  { key: 'portfolio', label: 'Portofolio' },
]
