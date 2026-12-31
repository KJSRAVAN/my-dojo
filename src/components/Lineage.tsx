import { useEffect, useRef } from 'react'
import { INSTRUCTORS, LINEAGE_PILLARS } from '../data/dojoData'

interface LineageProps {
  crestUrl?: string
  videoUrl?: string
}

export function Lineage({ crestUrl, videoUrl }: LineageProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoUrl) return
    video.muted = true
    video.defaultMuted = true

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }

    tryPlay()
    video.addEventListener('canplay', tryPlay)
    return () => video.removeEventListener('canplay', tryPlay)
  }, [videoUrl])

  return (
    <section id="discipline" className="lineage">
      {videoUrl && (
        <div className="lineage__media" aria-hidden="true">
          <video
            ref={videoRef}
            className="lineage__video"
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="lineage__shade" />
        </div>
      )}
      <div
        className="bg-kanji bg-kanji--crimson parallax-kanji"
        aria-hidden="true"
      >
        力
      </div>
      <div className="lineage__glow" aria-hidden="true" />
      <div className="container lineage__inner">
        <div className="lineage__header-row">
          <div className="lineage__top reveal">
            <h2 className="display lineage__title">
              Calm Builds <span className="lineage__accent">Impact</span>
            </h2>
            <p className="lineage__lead">
              Affiliated with <strong>JKA India</strong>. Traditional Shotokan
              standards carried forward across generations of disciplined
              training.
            </p>
          </div>

          {crestUrl && (
            <div className="lineage__crest-wrap reveal" aria-hidden="true">
              <img src={crestUrl} alt="" className="lineage__crest" />
              <span className="lineage__affiliation">Affiliated · JKA India</span>
            </div>
          )}
        </div>

        <div className="instructors">
          {INSTRUCTORS.map((person) => (
            <article key={person.name} className="instructor reveal">
              <span className="instructor__role">{person.role}</span>
              <h3 className="display instructor__name">{person.name}</h3>
              <p className="instructor__rank">{person.rank}</p>
            </article>
          ))}
        </div>

        <div className="lineage__grid">
          {LINEAGE_PILLARS.map((pillar) => (
            <div key={pillar.value} className="pillar reveal">
              <span className="display pillar__value">{pillar.value}</span>
              <h3 className="pillar__label">{pillar.label}</h3>
              <p className="pillar__note">{pillar.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
