import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import peachTreeArtwork from './assets/peach-tree.jpg'
import heroFigureArtwork from './assets/hero-silhouette.jpg'
import strikeArtwork from './assets/strike-silhouette.jpg'
import mydojoCrest from './assets/mydojo-crest.png'
import { Preloader } from './components/Preloader'
import {
  PageTransition,
  type TransitionRequest,
} from './components/PageTransition'
import { CustomCursor } from './components/CustomCursor'
import { SoundToggle } from './components/SoundToggle'
import { ScrollProgressJP } from './components/ScrollProgressJP'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { PhilosophyQuote } from './components/PhilosophyQuote'
import { Programs } from './components/Programs'
import { Lineage } from './components/Lineage'
import { Dojos } from './components/Dojos'
import { ClosingCTA } from './components/ClosingCTA'

const AtmosphereCanvas = lazy(() =>
  import('./components/AtmosphereCanvas').then((m) => ({
    default: m.AtmosphereCanvas,
  })),
)

gsap.registerPlugin(ScrollTrigger)

const CHAPTERS = [
  { id: 'top', kanji: '静', label: 'Stillness', accent: '#e6b422', variant: 'ink' as const },
  { id: 'philosophy', kanji: '礼', label: 'Respect', accent: '#a88a55', variant: 'petal' as const },
  { id: 'programs', kanji: '型', label: 'Form', accent: '#b68a71', variant: 'ink' as const },
  { id: 'discipline', kanji: '力', label: 'Impact', accent: '#a83b4a', variant: 'petal' as const },
  { id: 'dojos', kanji: '道', label: 'Dojos', accent: '#b32034', variant: 'ink' as const },
  { id: 'contact', kanji: '覚', label: 'Resolve', accent: '#c41e35', variant: 'petal' as const },
]

function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [transition, setTransition] = useState<TransitionRequest | null>(null)

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  const handleNavigate = useCallback(
    (
      targetSelector: string,
      variant: 'ink' | 'petal',
      kanji?: string,
      accent?: string,
      label?: string,
    ) => {
      setTransition({
        id: Date.now(),
        targetSelector,
        variant,
        kanji,
        accent,
        label,
      })
    },
    [],
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    let currentIdx = 0
    let cooling = false
    let cooldownTimer = 0

    const onScrollTransition = () => {
      if (cooling) return
      const probe = window.innerHeight * 0.45
      let nextIdx = currentIdx
      CHAPTERS.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id)
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) nextIdx = i
      })

      if (nextIdx !== currentIdx) {
        currentIdx = nextIdx
        const chapter = CHAPTERS[nextIdx]
        cooling = true
        setTransition({
          id: Date.now(),
          targetSelector: `#${chapter.id}`,
          variant: chapter.variant,
          kanji: chapter.kanji,
          label: chapter.label,
          accent: chapter.accent,
          skipJump: true,
        })
        cooldownTimer = window.setTimeout(() => {
          cooling = false
        }, 650)
      }
    }

    window.addEventListener('scroll', onScrollTransition, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScrollTransition)
      window.clearTimeout(cooldownTimer)
    }
  }, [loaded])

  useEffect(() => {
    if (!loaded) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.btn-crimson, .hero__link').forEach((el) => {
        const moveX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
        const moveY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })
        el.addEventListener('pointermove', (e) => {
          const rect = el.getBoundingClientRect()
          moveX((e.clientX - (rect.left + rect.width / 2)) * 0.2)
          moveY((e.clientY - (rect.top + rect.height / 2)) * 0.2)
        })
        el.addEventListener('pointerleave', () => {
          moveX(0)
          moveY(0)
        })
      })

      const clampSkew = gsap.utils.clamp(-2.4, 2.4)
      const skewSetters = gsap.utils
        .toArray<HTMLElement>('.display')
        .map((el) => gsap.quickTo(el, 'skewY', { duration: 0.28, ease: 'power2.out' }))
      let skewResetTimer = 0
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = clampSkew(self.getVelocity() / -650)
          skewSetters.forEach((fn) => fn(v))
          window.clearTimeout(skewResetTimer)
          skewResetTimer = window.setTimeout(() => {
            skewSetters.forEach((fn) => fn(0))
          }, 90)
        },
      })

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero__artwork', {
          scale: 1.06,
          opacity: 0,
          duration: 1.1,
          clearProps: 'transform,opacity',
        })
        .from(
          '.hero__eyebrow, .hero__title, .hero__promise, .hero__lead, .hero__link',
          {
            y: 30,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.8',
        )

      gsap.to('.hero__artwork', {
        yPercent: 18,
        xPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero__title', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('.parallax-kanji').forEach((kanji) => {
        gsap.fromTo(
          kanji,
          { yPercent: 14 },
          {
            yPercent: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: kanji.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      gsap.utils.toArray<SVGPathElement>('.brush-draw').forEach((path) => {
        const length = path.getTotalLength?.() || 460
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: path.closest('.brush-bridge'),
            start: 'top 95%',
            end: 'bottom 35%',
            scrub: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('section:not(.hero)').forEach((section, idx) => {
        const fromX = idx % 2 === 0 ? -42 : 42
        const heading = section.querySelector<HTMLElement>('h2, blockquote')
        if (heading) {
          gsap.from(heading, {
            x: fromX,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          })
        }

        const items = section.querySelectorAll<HTMLElement>('.reveal')
        if (items.length) {
          gsap.from(items, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          })
        }
      })

      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.05 },
          {
            yPercent: 6,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      ScrollTrigger.refresh()
    }, rootRef)

    return () => ctx.revert()
  }, [loaded])

  return (
    <div ref={rootRef} className="page-shell">
      {!loaded && <Preloader onComplete={handleLoadComplete} />}
      <CustomCursor />
      <PageTransition request={transition} />
      <Suspense fallback={null}>
        <AtmosphereCanvas />
      </Suspense>
      <ScrollProgressJP onNavigate={handleNavigate} />
      <SoundToggle chapterId={transition?.id} />
      <Navbar onNavigate={handleNavigate} />
      <main className="journey">
        <Hero artworkUrl={peachTreeArtwork} figureUrl={heroFigureArtwork} />
        <PhilosophyQuote artworkUrl={strikeArtwork} />
        <Programs />
        <Lineage crestUrl={mydojoCrest} videoUrl="/dojo-bg.mp4" />
        <Dojos />
        <ClosingCTA artworkUrl={mydojoCrest} />
      </main>
    </div>
  )
}

export default App
