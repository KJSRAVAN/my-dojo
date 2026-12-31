import { useEffect, useState } from 'react'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const leaveDelay = prefersReduced ? 80 : 1450
    const doneDelay = prefersReduced ? 180 : 1950

    const leaveTimer = window.setTimeout(() => setLeaving(true), leaveDelay)
    const doneTimer = window.setTimeout(onComplete, doneDelay)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <div
      className={`preloader ${leaving ? 'preloader--leave' : ''}`}
      role="status"
      aria-label="Loading MYDOJO"
    >
      <div className="preloader__trace">
        <svg
          viewBox="0 0 640 160"
          className="preloader__word"
          aria-hidden="true"
        >
          <text
            x="50%"
            y="112"
            textAnchor="middle"
            className="preloader__stroke-text"
          >
            MYDOJO
          </text>
        </svg>
        <div className="preloader__kanji jp" aria-hidden="true">
          空手道
        </div>
      </div>
    </div>
  )
}
