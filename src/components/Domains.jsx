import { useState } from 'react';
import { profile } from '../data/profile';

export function Domains() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="domains" className="section section--bordered" aria-labelledby="domains-heading">
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-head__left">
            <div className="section-index">
              <span className="section-index__num">02</span>
              <span>/</span>
              <span>Domains of Inquiry</span>
            </div>
            <h2 id="domains-heading" className="section-heading">
              <span className="voice-wide">What</span>
              <span className="voice-serif">I</span>
              <span className="voice-compressed">Explore</span>
            </h2>
          </div>

          <p className="micro-label">0{profile.domains.length} Fields — Select to expand</p>
        </div>

        <div className="domains-list" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
          {profile.domains.map((domain, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `domain-panel-${domain.index}`;
            const triggerId = `domain-trigger-${domain.index}`;

            return (
              <article key={domain.index} className={`domain-row${isOpen ? ' is-open' : ''}`}>
                <button
                  id={triggerId}
                  type="button"
                  className="domain-row__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                >
                  <span className="domain-row__num">[{domain.index}]</span>

                  <span className="domain-row__title">
                    {domain.titleParts.map((part, pIdx) => (
                      <span key={pIdx} className={`domain-row__part--${part.voice}`}>
                        {part.text}
                      </span>
                    ))}
                  </span>

                  <span className="domain-row__tag">{domain.tag}</span>
                  <span className="domain-row__icon" aria-hidden="true" />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="domain-row__panel"
                >
                  <div className="domain-row__panel-inner">
                    <div className="domain-row__content">
                      <p className="domain-row__summary">{domain.summary}</p>
                      <div className="domain-row__aside">
                        <code className="domain-row__formula">{domain.formula}</code>
                        <p className="domain-row__topics">{domain.topics.join(' · ')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
