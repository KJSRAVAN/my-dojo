import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '../Hero'
import { PhilosophyQuote } from '../PhilosophyQuote'
import { Programs } from '../Programs'
import { Lineage } from '../Lineage'
import { Dojos } from '../Dojos'
import { ClosingCTA } from '../ClosingCTA'
import { BrushBridge } from '../BrushBridge'
import { AtmosphereCanvas } from '../AtmosphereCanvas'
import { Preloader } from '../Preloader'
import { PageTransition } from '../PageTransition'
import { ScrollProgressJP } from '../ScrollProgressJP'
import { CustomCursor } from '../CustomCursor'
import { SoundToggle } from '../SoundToggle'
import {
  BRAND,
  DOJO_LOCATIONS,
  DOJO_TENETS,
  LINEAGE_PILLARS,
  PROGRAMS,
  getWhatsAppUrl,
} from '../../data/dojoData'

describe('Page Sections', () => {
  it('renders Hero with balanced title, Funakoshi quote, and artwork', () => {
    const { container } = render(
      <Hero artworkUrl="/hero.jpg" figureUrl="/figure.jpg" />,
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      BRAND.name,
    )
    expect(
      screen.getByText(/perfection of the character of its participants/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/Gichin Funakoshi/i)).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Explore our dojos' }),
    ).toHaveAttribute('href', '#dojos')
    expect(container.querySelector('.hero__artwork')).toHaveAttribute(
      'src',
      '/hero.jpg',
    )
    expect(container.querySelector('.hero__figure')).toHaveAttribute(
      'src',
      '/figure.jpg',
    )
  })

  it('renders PhilosophyQuote with Japanese phrase, tenets, and artwork', () => {
    const { container } = render(<PhilosophyQuote artworkUrl="/strike.jpg" />)

    expect(screen.getByText('礼に始まり、礼に終わる')).toBeInTheDocument()
    DOJO_TENETS.forEach((tenet) => {
      expect(
        screen.getByRole('heading', { name: tenet.title }),
      ).toBeInTheDocument()
    })
    expect(container.querySelector('.philosophy__artwork')).toHaveAttribute(
      'src',
      '/strike.jpg',
    )
  })

  it('renders all training programs', () => {
    render(<Programs />)

    PROGRAMS.forEach((program) => {
      expect(
        screen.getByRole('heading', { name: program.title }),
      ).toBeInTheDocument()
      expect(screen.getByText(program.summary)).toBeInTheDocument()
      expect(screen.getByText(program.level)).toBeInTheDocument()
    })
  })

  it('renders lineage pillars', () => {
    render(<Lineage />)

    LINEAGE_PILLARS.forEach((pillar) => {
      expect(
        screen.getByRole('heading', { name: pillar.label }),
      ).toBeInTheDocument()
      expect(screen.getByText(pillar.note)).toBeInTheDocument()
    })
  })

  it('renders dojo locations with clean text map links', () => {
    render(<Dojos />)

    DOJO_LOCATIONS.forEach((dojo) => {
      expect(
        screen.getByRole('heading', { name: dojo.name }),
      ).toBeInTheDocument()
    })

    const mapLinks = screen.getAllByRole('link', { name: /Open Map/i })
    expect(mapLinks).toHaveLength(DOJO_LOCATIONS.length)
    mapLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    })
  })

  it('renders ClosingCTA with WhatsApp button and footer', () => {
    const { container } = render(<ClosingCTA artworkUrl="/closing.jpg" />)

    expect(
      screen.getByRole('link', { name: /WhatsApp Enquiry/i }),
    ).toHaveAttribute('href', getWhatsAppUrl())
    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveAttribute(
      'href',
      '#top',
    )
    expect(container.querySelector('.closing__artwork')).toHaveAttribute(
      'src',
      '/closing.jpg',
    )
  })

  it('renders BrushBridge with bold stroke tone and alignment', () => {
    const { container } = render(
      <BrushBridge tone="crimson" align="left" flip />,
    )

    const bridge = container.querySelector('.brush-bridge')
    expect(bridge).toHaveClass('brush-bridge--left', 'brush-bridge--flip')
    expect(container.querySelector('path')).toHaveAttribute('stroke', '#b32034')
  })

  it('mounts AtmosphereCanvas safely without crashing in jsdom', () => {
    const { container } = render(<AtmosphereCanvas />)
    expect(container.querySelector('.atmosphere__webgl')).toBeInTheDocument()
    expect(container.querySelector('.atmosphere__ink')).toBeInTheDocument()
  })

  it('mounts Preloader with minimal MYDOJO letter trace', () => {
    render(<Preloader onComplete={() => {}} />)
    expect(
      screen.getByRole('status', { name: 'Loading MYDOJO' }),
    ).toBeInTheDocument()
    expect(screen.getByText('MYDOJO')).toBeInTheDocument()
    expect(screen.getByText('空手道')).toBeInTheDocument()
  })

  it('mounts PageTransition as a non-blocking chapter whisper', () => {
    const { container } = render(<PageTransition request={null} />)
    expect(container.querySelector('.chapter-whisper')).toBeInTheDocument()
    expect(
      container.querySelector('.chapter-whisper__mark'),
    ).toBeInTheDocument()
  })

  it('renders ScrollProgressJP with 6 chapter kanji links', () => {
    render(<ScrollProgressJP />)
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(6)
    expect(screen.getByText('静')).toBeInTheDocument()
    expect(screen.getByText('覚')).toBeInTheDocument()
  })

  it('mounts CustomCursor overlay cleanly', () => {
    const { container } = render(<CustomCursor />)
    expect(container.querySelector('.cursor__dot')).toBeInTheDocument()
    expect(container.querySelector('.cursor__ring')).toBeInTheDocument()
  })

  it('renders SoundToggle muted by default', () => {
    render(<SoundToggle />)
    const btn = screen.getByRole('button', { name: 'Enable ambient sound' })
    expect(btn).toHaveAttribute('aria-pressed', 'false')
  })
})
