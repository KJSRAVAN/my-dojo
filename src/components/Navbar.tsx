import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { BRAND } from '../data/dojoData'

interface NavbarProps {
  onNavigate?: (selector: string, variant: 'ink' | 'petal') => void
}

const NAV_ITEMS: Array<{
  href: string
  label: string
  variant: 'ink' | 'petal'
}> = [
  { href: '#philosophy', label: 'Philosophy', variant: 'petal' },
  { href: '#programs', label: 'Training', variant: 'ink' },
  { href: '#dojos', label: 'Dojos', variant: 'petal' },
  { href: '#contact', label: 'Contact', variant: 'ink' },
]

export function Navbar({ onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false)

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    variant: 'ink' | 'petal',
  ) => {
    setOpen(false)
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(href, variant)
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="#top"
          className="navbar__brand"
          aria-label={BRAND.name}
          onClick={(e) => handleClick(e, '#top', 'ink')}
        >
          <span className="seal" aria-hidden="true">
            道
          </span>
          <span className="navbar__wordmark">{BRAND.name}</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.variant)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="navbar__drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.variant)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
