import type { ReactNode } from 'react'

const burstRays = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8
  const p = (r: number) =>
    `${(26 + r * Math.cos(a)).toFixed(1)} ${(26 + r * Math.sin(a)).toFixed(1)}`
  return `M${p(9)}L${p(20)}`
})

const STEPS: ReadonlyArray<{ title: string; text: string; icon: ReactNode }> = [
  {
    title: 'Tonton',
    text: 'Ikuti video dari awal sampai paham konsepnya.',
    icon: (
      <>
        <rect
          x="6"
          y="10"
          width="40"
          height="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M22 18l10 6-10 6z" fill="currentColor" />
      </>
    ),
  },
  {
    title: 'Clone',
    text: 'Ambil kode sumber dari repositori WargaSlowy.',
    icon: (
      <path
        d="M26 8v26M16 24l10 10 10-10M10 42h32"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    ),
  },
  {
    title: 'Ngoprek',
    text: 'Ubah, rusak, perbaiki. Di situ belajarnya.',
    icon: (
      <path d="M26 6v40M6 26h40M12 12l28 28M40 12L12 40" stroke="currentColor" strokeWidth="1.6" />
    ),
  },
  {
    title: 'Tanya',
    text: 'Bawa pertanyaan ke live atau kolom komentar.',
    icon: (
      <>
        <circle cx="26" cy="26" r="19" fill="none" stroke="currentColor" strokeWidth="2" />
        <ellipse
          cx="26"
          cy="26"
          rx="8"
          ry="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M7 26h38" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  {
    title: 'Kontribusi',
    text: 'Kirim perbaikan lewat pull request.',
    icon: (
      <>
        <g stroke="currentColor" strokeWidth="1.6">
          {burstRays.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <circle cx="26" cy="26" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
      </>
    ),
  },
]

export function ProcessSteps() {
  return (
    <div>
      {STEPS.map(({ title, text, icon }) => (
        <div
          key={title}
          className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-4 border-b border-ln py-4 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-4.5"
        >
          <svg className="size-11 sm:size-13" viewBox="0 0 52 52" aria-hidden="true">
            {icon}
          </svg>
          <div>
            <h3 className="m-0 font-mono text-[15px] font-bold uppercase sm:text-base">{title}</h3>
            <p className="mt-0.5 mb-0 font-mono text-[13px]/normal text-mu">{text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
