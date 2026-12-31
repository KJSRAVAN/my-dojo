import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'default' | 'link'>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!canHover || prefersReduced) return

    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }

      const el = e.target as HTMLElement | null
      if (el?.closest('a, button')) {
        setMode('link')
      } else {
        setMode('default')
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ringX += (targetX - ringX) * 0.14
      ringY += (targetY - ringY) * 0.14
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      className={`cursor ${visible ? 'is-visible' : ''} cursor--${mode}`}
      aria-hidden="true"
    >
      <div ref={dotRef} className="cursor__dot" />
      <div ref={ringRef} className="cursor__ring" />
    </div>
  )
}
