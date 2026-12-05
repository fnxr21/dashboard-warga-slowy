import { TOPIC_MAP, type TopicLevel } from '@/data/topics'

const CELL_CLASS: Record<TopicLevel, string | undefined> = { 0: undefined, 1: 'on', 2: 'cr' }

export function TopicMap() {
  return (
    <div className="map">
      <h2>Peta topik</h2>
      <div className="mg">
        {TOPIC_MAP.map(({ label, cells }) => (
          <TopicRow key={label} label={label} cells={cells} />
        ))}
      </div>
      <div className="scale">
        <span>Tingkat tinggi</span>
        <span>Dekat mesin</span>
      </div>
    </div>
  )
}

function TopicRow({ label, cells }: { label: string; cells: readonly TopicLevel[] }) {
  return (
    <>
      <span className="lb">{label}</span>
      <span className="cells">
        {cells.map((level, i) => (
          <i key={i} className={CELL_CLASS[level]} />
        ))}
      </span>
    </>
  )
}
