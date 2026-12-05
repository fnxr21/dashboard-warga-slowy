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
    <div className="term">
      <div className="bar mono">
        <span>{title}</span>
        <button className="copy" type="button" onClick={copy}>
          {COPY_LABEL[state]}
        </button>
      </div>
      <pre>
        {lines.map((line, i) => (
          <span key={i}>
            {line.kind === 'command' ? (
              <>
                <span className="c">$</span> {line.text}
              </>
            ) : (
              <span className="m"># {line.text}</span>
            )}
            {i < lines.length - 1 && '\n'}
          </span>
        ))}
      </pre>
    </div>
  )
}
