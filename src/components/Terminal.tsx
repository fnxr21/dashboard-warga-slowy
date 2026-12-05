import { useEffect, useState } from 'react'

export type TerminalLine = { kind: 'comment' | 'command'; text: string }

type CopyState = 'idle' | 'copied' | 'failed'

const COPY_LABEL: Record<CopyState, string> = {
  idle: 'Salin',
  copied: 'Tersalin!',
  failed: 'Gagal',
}

interface TerminalProps {
  title: string
  lines: readonly TerminalLine[]
}

export function Terminal({ title, lines }: TerminalProps) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const id = window.setTimeout(() => setState('idle'), 1600)
    return () => window.clearTimeout(id)
  }, [state])

  const copy = async () => {
    const commands = lines
      .filter((l) => l.kind === 'command')
      .map((l) => l.text)
      .join('\n')
    try {
      await navigator.clipboard.writeText(commands)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="border border-ln bg-ink text-paper">
      <div className="flex items-center justify-between gap-2 border-b border-steel py-2 pr-2 pl-3.5 label">
        <span>{title}</span>
        <button
          type="button"
          onClick={copy}
          className="min-h-9 cursor-pointer border-0 bg-acid px-3.5 font-mono text-xs font-bold text-ink uppercase"
        >
          {COPY_LABEL[state]}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto p-4 font-mono text-xs/[1.8] sm:p-4.5 sm:text-[13px]/[1.8]">
        {lines.map((line, i) => (
          <span key={i}>
            {line.kind === 'command' ? (
              <>
                <span className="text-acid">$</span> {line.text}
              </>
            ) : (
              <span className="text-dust"># {line.text}</span>
            )}
            {i < lines.length - 1 && '\n'}
          </span>
        ))}
      </pre>
    </div>
  )
}
