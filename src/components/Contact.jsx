import { useState } from 'react';
import { profile } from '../data/profile';
import { ArrowUp, ArrowUpRight } from './Icons';

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function Contact({ onNotify }) {
  const [copiedId, setCopiedId] = useState('');

  const handleCopy = async (item) => {
    const ok = await copyText(item.copyValue);
    if (ok) {
      setCopiedId(item.index);
      onNotify?.(
        item.label === 'WhatsApp'
          ? `Copied ${item.copyValue} — search on WhatsApp`
          : `Copied ${item.label}: ${item.copyValue}`
      );
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.index ? '' : prev));
      }, 2200);
    } else {
      onNotify?.(`Handle: ${item.copyValue}`);
    }
  };

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__head" data-reveal="">
          <div>
            <div className="section-index contact__index">
              <span className="section-index__num">04</span>
              <span>/</span>
              <span>Contact</span>
            </div>
            <h2 id="contact-heading" className="contact__heading">
              <span className="voice-wide">Let&rsquo;s</span>
              <span className="voice-serif">start a</span>
              <span className="voice-compressed">Conversation</span>
            </h2>
          </div>

          <p className="contact__lead">
            Reach out directly for conversations about programming, quantum physics, science,
            computers, or ideas worth exploring.
          </p>
        </div>

        <ul className="contact-list" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
          {profile.contacts.map((item) => {
            const isCopied = copiedId === item.index;
            const hasHref = Boolean(item.href);

            return (
              <li
                key={item.index}
                className={`contact-row${!hasHref ? ' contact-row--copy-only' : ''}`}
              >
                <span className="contact-row__num">{item.index}</span>
                <span className="contact-row__label">{item.label}</span>

                {hasHref ? (
                  <a
                    href={item.href}
                    className="contact-row__value"
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    {item.value}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="contact-row__value"
                    onClick={() => handleCopy(item)}
                    aria-label={`Copy ${item.label} handle ${item.value}`}
                  >
                    {item.value}
                  </button>
                )}

                <div className="contact-row__actions">
                  <button
                    type="button"
                    className={`contact-pill${isCopied ? ' is-copied' : ''}`}
                    onClick={() => handleCopy(item)}
                    aria-label={`Copy ${item.label} ${item.copyValue}`}
                  >
                    {isCopied ? 'Copied' : hasHref ? 'Copy' : 'Copy Handle'}
                  </button>

                  {hasHref && (
                    <a
                      href={item.href}
                      className="contact-arrow"
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={`${item.actionLabel} — ${item.label} (${item.value})`}
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="colophon">
          <span>
            &copy; {profile.year} {profile.fullName}
          </span>
          <span>
            {profile.boardShort} · {profile.grade} · {profile.region}
          </span>
          <a href="#top" className="colophon__top" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={13} />
          </a>
        </div>

        <div className="wordmark" aria-hidden="true" data-reveal="">
          <span className="wordmark__first">{profile.firstName}</span>
          <span className="wordmark__last">{profile.lastName}</span>
        </div>
      </div>
    </footer>
  );
}
