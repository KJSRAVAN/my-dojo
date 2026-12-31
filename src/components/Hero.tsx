interface HeroProps {
  artworkUrl?: string
  figureUrl?: string
}

export function Hero({ artworkUrl, figureUrl }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        {figureUrl && (
          <img
            src={figureUrl}
            alt=""
            className="hero__figure"
            loading="eager"
          />
        )}
        {artworkUrl && (
          <img
            src={artworkUrl}
            alt=""
            className="hero__artwork"
            loading="eager"
          />
        )}
      </div>

      <div className="container hero__stage">
        <div className="hero__center">
          <span className="eyebrow hero__eyebrow">Karate Institute</span>
          <h1 className="display hero__title">MYDOJO</h1>
          <p className="hero__subtitle jp">空手道 · Way of the Empty Hand</p>
        </div>

        <div className="hero__bottom-bar">
          <figure className="hero__quote-block">
            <blockquote className="hero__promise">
              &ldquo;The ultimate aim of karate lies not in victory or defeat,
              but in the perfection of the character of its participants.&rdquo;
            </blockquote>
            <figcaption className="hero__quote-author">
              &mdash; Gichin Funakoshi
            </figcaption>
          </figure>

          <a href="#dojos" className="text-link hero__link">
            Explore our dojos
          </a>
        </div>
      </div>
    </section>
  )
}
