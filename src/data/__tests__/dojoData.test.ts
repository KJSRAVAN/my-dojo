import { describe, expect, it } from 'vitest'
import {
  BRAND,
  DOJO_LOCATIONS,
  LINEAGE_PILLARS,
  PROGRAMS,
  getWhatsAppUrl,
} from '../dojoData'

describe('dojoData', () => {
  it('defines brand metadata and tagline', () => {
    expect(BRAND.name).toBe('MYDOJO')
    expect(BRAND.jpMark).toBe('空手道')
    expect(BRAND.tagline.length).toBeGreaterThan(0)
  })

  it('builds a properly encoded WhatsApp enquiry URL', () => {
    const url = getWhatsAppUrl()
    expect(url).toContain(`https://wa.me/${BRAND.whatsappNumber}?text=`)
    expect(url).toContain(encodeURIComponent(BRAND.whatsappMessage))
  })

  it('provides structured programs, pillars, and dojo locations', () => {
    expect(PROGRAMS.length).toBe(4)
    expect(LINEAGE_PILLARS.length).toBe(3)
    expect(DOJO_LOCATIONS.length).toBeGreaterThanOrEqual(4)

    DOJO_LOCATIONS.forEach((dojo) => {
      expect(dojo.mapUrl.startsWith('https://')).toBe(true)
      expect(dojo.name.length).toBeGreaterThan(0)
    })
  })
})
