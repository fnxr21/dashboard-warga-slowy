/** 0 = kosong, 1 = tercakup, 2 = fokus utama (paling dekat ke mesin). */
export type TopicLevel = 0 | 1 | 2

export const TOPIC_MAP: ReadonlyArray<{ label: string; cells: readonly TopicLevel[] }> = [
  { label: 'Python', cells: [1, 1, 0, 0, 0, 0, 0, 0] },
  { label: 'Java', cells: [1, 1, 1, 0, 0, 0, 0, 0] },
  { label: 'Rust', cells: [0, 1, 1, 1, 1, 0, 0, 0] },
  { label: 'Container', cells: [0, 0, 0, 1, 1, 1, 0, 0] },
  { label: 'Linux / Wayland', cells: [0, 0, 1, 1, 1, 0, 0, 0] },
  { label: 'Arsitektur', cells: [0, 0, 0, 0, 1, 1, 1, 0] },
  { label: 'Bootloader', cells: [0, 0, 0, 0, 0, 1, 1, 2] },
  { label: 'Assembly', cells: [0, 0, 0, 0, 0, 1, 1, 2] },
]
