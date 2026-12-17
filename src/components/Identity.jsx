import { profile } from '../data/profile';

export function Identity() {
  return (
    <section id="identity" className="section" aria-labelledby="identity-heading">
      <div className="container">
        <div className="identity__grid">
          <aside className="identity__rail" data-reveal="">
            <div className="section-index">
              <span className="section-index__num">01</span>
              <span>/</span>
              <span>Identity</span>
            </div>

            <dl className="ledger">
              {profile.ledger.map((item) => (
                <div key={item.label} className="ledger__row">
                  <dt className="ledger__label">{item.label}</dt>
                  <dd className="ledger__value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="identity__body">
            <h2
              id="identity-heading"
              className="manifesto"
              data-reveal=""
              style={{ '--reveal-delay': '80ms' }}
            >
              I build with <span className="manifesto__compressed">code</span>, question through{' '}
              <span className="manifesto__serif">philosophy</span>, and study the{' '}
              <span className="manifesto__wide">universe</span> — from{' '}
              <span className="manifesto__mono">subatomic</span> mechanics to conscious{' '}
              <span className="manifesto__serif manifesto__accent">minds</span>.
            </h2>

            <div className="identity__prose" data-reveal="" style={{ '--reveal-delay': '160ms' }}>
              {profile.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
