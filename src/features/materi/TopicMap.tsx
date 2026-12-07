import clsx from 'clsx'
import { TOPIC_MAP, type TopicLevel } from '@/features/materi/topics'

const CELL_CLASS: Record<TopicLevel, string> = { 0: 'bg-ln', 1: 'bg-ac', 2: 'bg-cr' }

// Label column width; the scale below is offset by the same amount so both line up.
const LABEL_COL = 'grid-cols-[7rem_minmax(0,1fr)] xs:grid-cols-[9rem_minmax(0,1fr)]'
const LABEL_OFFSET = 'ml-[calc(7rem+14px)] xs:ml-[calc(9rem+14px)]'

export function TopicMap() {
  return (
    <div className="border border-ln bg-bk2 p-4 sm:p-5.5">
      <h2 className="m-0 mb-4 font-display text-[26px] font-normal tracking-[0.02em] uppercase">
        Peta topik
      </h2>
      <div className={clsx('grid items-center gap-x-3.5 gap-y-1.5', LABEL_COL)}>
        {TOPIC_MAP.map(({ label, cells }) => (
          <TopicRow key={label} label={label} cells={cells} />
        ))}
      </div>
      <div
        className={clsx(
          'mt-3 flex justify-between font-mono text-[11px] font-bold text-mu uppercase',
          LABEL_OFFSET,
        )}
      >
        <span>Tingkat tinggi</span>
        <span>Dekat mesin</span>
      </div>
    </div>
  )
}

function TopicRow({ label, cells }: { label: string; cells: readonly TopicLevel[] }) {
  return (
    <>
      <span className="font-mono text-[11px] font-bold uppercase">{label}</span>
      <span className="grid grid-cols-8 gap-1">
        {cells.map((level, i) => (
          <i key={i} className={clsx('block h-4', CELL_CLASS[level])} />
        ))}
      </span>
    </>
  )
}
