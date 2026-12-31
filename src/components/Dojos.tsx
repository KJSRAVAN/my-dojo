import { ArrowUpRight } from 'lucide-react'
import { DOJO_LOCATIONS } from '../data/dojoData'

export function Dojos() {
  return (
    <section id="dojos" className="dojos">
      <div
        className="bg-kanji bg-kanji--crimson parallax-kanji"
        aria-hidden="true"
      >
        道
      </div>
      <div className="dojos__glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head reveal">
          <div>
            <h2 className="display section-title dojos__title">
              Find Your <span className="dojos__accent">Dojo</span>
            </h2>
          </div>
          <p className="section-lead dojos__lead">
            Four active training floors across the Thrissur region. Select any
            dojo below for exact map directions and class timings.
          </p>
        </div>

        <div className="dojos__grid">
          {DOJO_LOCATIONS.map((dojo) => (
            <article key={dojo.index} className="dojo-card reveal">
              <span className="dojo-card__index">{dojo.index}</span>
              <h3 className="display dojo-card__name">{dojo.name}</h3>
              <p className="dojo-card__area">{dojo.area}</p>
              <p className="dojo-card__schedule">{dojo.schedule}</p>
              <a
                href={dojo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link dojo-card__link"
              >
                Open Map
                <ArrowUpRight size={13} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
