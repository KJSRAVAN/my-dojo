import { ArrowUpRight } from 'lucide-react'
import { BRAND, getWhatsAppUrl } from '../data/dojoData'

interface ClosingCTAProps {
  artworkUrl?: string
}

export function ClosingCTA({ artworkUrl }: ClosingCTAProps) {
  return (
    <section id="contact" className="closing">
      <div className="closing__media" aria-hidden="true">
        {artworkUrl && (
          <img
            src={artworkUrl}
            alt=""
            className="closing__artwork parallax-img"
            loading="lazy"
          />
        )}
        <div className="closing__shade" />
        <div className="closing__crimson-glow" />
        <div className="closing__violet-glow" />
      </div>

      <div className="closing__jp jp" aria-hidden="true">
        覚悟
      </div>

      <div className="container closing__inner reveal">
        <h2 className="display closing__title">
          Enter The <span className="closing__title-red">Dojo</span>
        </h2>

        <p className="closing__lead">
          Start quiet. Leave sharp. Message us on WhatsApp for class timings,
          trials, or your nearest training floor.
        </p>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="btn btn-crimson"
        >
          WhatsApp Enquiry
          <ArrowUpRight size={15} />
        </a>
        <p className="closing__reassurance">
          First visit is simply a conversation — no obligation.
        </p>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <span className="seal" aria-hidden="true">
              道
            </span>
            <span>{BRAND.name}</span>
          </div>
          <p className="footer__tagline">
            Affiliated with JKA India · Thrissur, Kerala
          </p>
          <a href="#top" className="text-link footer__top">
            Back to top
          </a>
        </div>
      </footer>
    </section>
  )
}
