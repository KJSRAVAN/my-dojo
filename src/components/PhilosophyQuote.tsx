import { DOJO_TENETS } from '../data/dojoData'
import { BrushBridge } from './BrushBridge'

interface PhilosophyQuoteProps {
  artworkUrl?: string
}

export function PhilosophyQuote({ artworkUrl }: PhilosophyQuoteProps) {
  return (
    <section id="philosophy" className="philosophy">
      <div className="bg-kanji bg-kanji--ink parallax-kanji" aria-hidden="true">
        礼
      </div>
      <div className="philosophy__media" aria-hidden="true">
        {artworkUrl && (
          <img
            src={artworkUrl}
            alt=""
            className="philosophy__artwork parallax-img"
            loading="lazy"
          />
        )}
        <div className="philosophy__shade" />
      </div>

      <div className="container philosophy__inner">
        <div className="philosophy__grid-top">
          <div className="philosophy__copy reveal">
            <blockquote className="display philosophy__quote">
              Begins with respect.
              <br />
              <span className="philosophy__accent">Ends with respect.</span>
            </blockquote>

            <p className="philosophy__jp-line">
              <span className="jp">礼に始まり、礼に終わる</span>
              <span className="philosophy__jp-meaning">
                Rei ni hajimari, rei ni owaru
              </span>
            </p>
          </div>

          <div className="philosophy__aside reveal">
            <p className="philosophy__body">
              True karate is never loud. It lives in the breath before movement,
              the weight of a grounded stance, and the discipline to stay calm
              when the room grows sharp.
            </p>
            <p className="philosophy__body">
              Every class begins in stillness and builds toward sharp, decisive
              character — cultivating poise, resilience, and humility that carry
              far beyond the dojo floor.
            </p>
            <p className="philosophy__note">
              &mdash; Shijith Rami · Founder Instructor, MYDOJO
            </p>
          </div>
        </div>

        <div className="tenets">
          {DOJO_TENETS.map((tenet) => (
            <article key={tenet.index} className="tenet reveal">
              <div className="tenet__top">
                <span className="tenet__index">{tenet.index}</span>
                <span className="tenet__jp jp" aria-hidden="true">
                  {tenet.jp}
                </span>
              </div>
              <h3 className="display tenet__title">{tenet.title}</h3>
              <p className="tenet__desc">{tenet.description}</p>
            </article>
          ))}
        </div>
      </div>

      <BrushBridge tone="crimson" align="left" flip />
    </section>
  )
}
