import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export interface TransitionRequest {
  id: number
  targetSelector: string
  variant: 'ink' | 'petal'
  kanji?: string
  label?: string
  accent?: string
  skipJump?: boolean
}

interface PageTransitionProps {
  request: TransitionRequest | null
}

export function PageTransition({ request }: PageTransitionProps) {
  const layerRef = useRef<HTMLDivElement>(null)
  const veilRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!request) return
    const veil = veilRef.current
    const mark = markRef.current
    if (!veil || !mark) return

    if (!request.skipJump) {
      const target = document.querySelector(request.targetSelector)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.killTweensOf([veil, mark])

      gsap
        .timeline()
        .fromTo(
          veil,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: 'sine.out' },
          0,
        )
        .fromTo(
          mark,
          { y: 18, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' },
          0.02,
        )
        .to(
          mark,
          { y: -12, opacity: 0, scale: 1.04, duration: 0.42, ease: 'sine.inOut' },
          0.42,
        )
        .to(
          veil,
          { opacity: 0, duration: 0.46, ease: 'sine.inOut' },
          0.38,
        )
    }, layerRef)

    return () => ctx.revert()
  }, [request])

  const accent = request?.accent ?? '#e6b422'
  const kanji = request?.kanji ?? ''
  const label = request?.label ?? ''

  return (
    <div ref={layerRef} className="chapter-whisper" aria-hidden="true">
      <div ref={veilRef} className="chapter-whisper__blur" />
      <div
        ref={markRef}
        className="chapter-whisper__mark"
        style={{ color: accent }}
      >
        <span className="chapter-whisper__kanji jp">{kanji}</span>
        {label && <span className="chapter-whisper__label">{label}</span>}
      </div>
    </div>
  )
}
