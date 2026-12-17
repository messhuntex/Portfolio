import { profile } from '../data/profile';

export function Synthesis() {
  return (
    <section
      id="synthesis"
      className="section section--bordered"
      aria-labelledby="synthesis-heading"
    >
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-head__left">
            <div className="section-index">
              <span className="section-index__num">03</span>
              <span>/</span>
              <span>Synthesis</span>
            </div>
            <h2 id="synthesis-heading" className="section-heading">
              <span className="voice-compressed">Where</span>
              <span className="voice-serif">the</span>
              <span className="voice-wide">Lines</span>
              <span className="voice-serif">Cross</span>
            </h2>
          </div>

          <p className="micro-label">Interdisciplinary Architecture</p>
        </div>

        <div className="triptych">
          {profile.intersections.map((item, idx) => (
            <article
              key={item.roman}
              className="triptych__col"
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <div className="triptych__top">
                <span className="triptych__roman">{item.roman}</span>
                <span className="triptych__code">{item.code}</span>
              </div>

              <div className="triptych__pair">
                <h3 className="triptych__heading">
                  <span className="triptych__left">{item.left}</span>
                  <span className="triptych__times" aria-hidden="true">
                    ×
                  </span>
                  <span className="triptych__right">{item.right}</span>
                </h3>
                <p className="triptych__subtitle">{item.subtitle}</p>
              </div>

              <p className="triptych__desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="aphorism" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
          <span className="micro-label">
            {profile.boardShort} // {profile.grade} · Guiding Ethos
          </span>
          <p className="aphorism__quote">
            <span className="voice-wide">Curiosity</span>{' '}
            <span className="voice-serif">without borders.</span>{' '}
            <span className="voice-compressed">Craft</span>{' '}
            <span className="voice-serif">with discipline.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
