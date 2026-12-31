import { useEffect, useState, type MouseEvent } from 'react'

interface ScrollProgressJPProps {
  onNavigate?: (
    selector: string,
    variant: 'ink' | 'petal',
    kanji: string,
    accent: string,
    label: string,
  ) => void
}

const STAGES = [
  { id: 'top', jp: '静', label: 'Stillness', variant: 'ink' as const, accent: '#e6b422' },
  { id: 'philosophy', jp: '礼', label: 'Respect', variant: 'petal' as const, accent: '#a88a55' },
  { id: 'programs', jp: '型', label: 'Form', variant: 'ink' as const, accent: '#b68a71' },
  { id: 'discipline', jp: '力', label: 'Impact', variant: 'petal' as const, accent: '#a83b4a' },
  { id: 'dojos', jp: '道', label: 'Dojos', variant: 'ink' as const, accent: '#b32034' },
  { id: 'contact', jp: '覚', label: 'Resolve', variant: 'petal' as const, accent: '#c41e35' },
]

export function ScrollProgressJP({ onNavigate }: ScrollProgressJPProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      const pct = Math.min(Math.max(window.scrollY / max, 0), 1)
      setProgress(pct)

      const probe = window.innerHeight * 0.42
      let current = 0
      STAGES.forEach((stage, i) => {
        const el = document.getElementById(stage.id)
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top <= probe) current = i
      })
      setActiveIndex(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement>,
    stage: (typeof STAGES)[number],
  ) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(`#${stage.id}`, stage.variant, stage.jp, stage.accent, stage.label)
  }

  const toneClass =
    progress < 0.32
      ? 'jp-rail--light'
      : progress < 0.68
        ? 'jp-rail--crimson'
        : 'jp-rail--violet'

  return (
    <>
      <div className="scroll-hairline" aria-hidden="true">
        <div
          className="scroll-hairline__fill"
          style={{
            transform: `scaleX(${progress})`,
            backgroundColor:
              progress < 0.32
                ? '#e6b422'
                : progress < 0.55
                  ? '#b68a71'
                  : '#b32034',
          }}
        />
      </div>
      <aside
        className={`jp-rail ${toneClass}`}
        aria-label="Page section progress"
      >
      <div className="jp-rail__track" aria-hidden="true">
        <div
          className="jp-rail__fill"
          style={{ transform: `scaleY(${progress})` }}
        />
      </div>
      <ul className="jp-rail__list">
        {STAGES.map((stage, i) => (
          <li key={stage.id}>
            <a
              href={`#${stage.id}`}
              onClick={(e) => handleClick(e, stage)}
              className={`jp-rail__item ${i === activeIndex ? 'is-active' : i < activeIndex ? 'is-passed' : ''}`}
              aria-label={`Jump to ${stage.label}`}
              aria-current={i === activeIndex ? 'step' : undefined}
            >
              <span className="jp-rail__char jp">{stage.jp}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
    </>
  )
}
