import { PROGRAMS } from '../data/dojoData'

export function Programs() {
  return (
    <section id="programs" className="programs">
      <div className="bg-kanji bg-kanji--violet parallax-kanji" aria-hidden="true">
        型
      </div>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <h2 className="display section-title">
              Train With <span className="programs__accent">Purpose</span>
            </h2>
          </div>
          <p className="section-lead programs__lead">
            A calm progression from quiet foundations into sharp, decisive
            movement.
          </p>
        </div>

        <div className="programs__list">
          {PROGRAMS.map((item) => (
            <article key={item.index} className="program-row reveal">
              <div className="program-row__meta">
                <span className="program-row__index">{item.index}</span>
                <span className="program-row__jp jp" aria-hidden="true">
                  {item.jp}
                </span>
              </div>

              <h3 className="display program-row__title">{item.title}</h3>
              <p className="program-row__summary">{item.summary}</p>
              <span className="program-row__level">{item.level}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
