import { profile } from '../data/profile';
import { useIstClock } from '../hooks/useIstClock';
import { ArrowDown, ArrowUpRight } from './Icons';
import { Marquee } from './Marquee';
import { PortraitFrame } from './PortraitFrame';

export function Hero({ ready, onNotify }) {
  const istTime = useIstClock();

  const scrollTo = (event, id) => {
    const el = document.getElementById(id);
    if (el) {
      event.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className={`hero${ready ? ' is-ready' : ''}`} aria-label="Introduction">
      <div className="container">
        <div className="hero__meta-bar hero-fade" style={{ '--enter-delay': '40ms' }}>
          <span className="hero__meta-item">No. 01 — Personal Identity</span>
          <span className="hero__meta-item hero__meta-item--center">
            {profile.boardShort} // {profile.grade}
          </span>
          <span className="hero__meta-item hero__meta-item--right">
            <span className="hero__pulse" aria-hidden="true" />
            <span>
              {profile.region}
              {istTime ? ` · ${istTime} IST` : ''}
            </span>
          </span>
        </div>
      </div>

      <div className="hero__stage">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__title-col">
              <h1 className="hero__name">
                <span className="mask-line">
                  <span className="mask-line__inner" style={{ '--enter-delay': '100ms' }}>
                    <span className="hero__first-wrap">
                      <span className="hero__first">{profile.firstName}</span>
                      <span className="hero__sup">/{profile.year.slice(-2)}</span>
                    </span>
                  </span>
                </span>

                <span className="hero__second-row">
                  <span className="mask-line">
                    <span className="mask-line__inner" style={{ '--enter-delay': '180ms' }}>
                      <span className="hero__last">{profile.lastName}</span>
                    </span>
                  </span>

                  <span className="hero__epithet hero-fade" style={{ '--enter-delay': '300ms' }}>
                    <span className="hero__epithet-kicker">
                      {profile.grade} · {profile.boardShort}
                    </span>
                    <span className="hero__epithet-line">
                      <span className="voice-sans">Programmer,</span>{' '}
                      <span className="voice-serif">developer,</span>{' '}
                      <span className="voice-mono">coder.</span>
                    </span>
                  </span>
                </span>
              </h1>

              <div className="hero__divider" aria-hidden="true" />

              <p className="hero__summary hero-fade" style={{ '--enter-delay': '360ms' }}>
                Exploring <span className="inline-serif">quantum physics</span> &amp; mechanics,{' '}
                <span className="inline-mono">computers</span>, science,{' '}
                <span className="inline-serif">neuroscience</span>, philosophy, and mathematics —
                building at the intersection of deep inquiry and software.
              </p>

              <div className="hero__actions hero-fade" style={{ '--enter-delay': '440ms' }}>
                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => scrollTo(e, 'contact')}
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={14} className="btn-primary__arrow" />
                </a>

                <a
                  href="#domains"
                  className="btn-secondary link-underline"
                  onClick={(e) => scrollTo(e, 'domains')}
                >
                  <span>Explore Domains</span>
                  <ArrowDown size={14} className="btn-secondary__arrow" />
                </a>
              </div>
            </div>

            <PortraitFrame onNotify={onNotify} />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
