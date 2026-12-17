import { useEffect } from 'react';
import { profile } from '../data/profile';

export function Header({
  scrolled,
  activeSection,
  theme,
  onToggleTheme,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
}) {
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMenu();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, onCloseMenu]);

  const handleNavClick = (event, id) => {
    onCloseMenu();
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}
      >
        <div className="container site-header__inner">
          <a
            href="#top"
            className="brand-mark"
            aria-label={`${profile.fullName} — back to top`}
            onClick={(e) => handleNavClick(e, 'top')}
          >
            <span className="brand-mark__mono" aria-hidden="true">
              <span className="brand-mark__s">S</span>
              <span className="brand-mark__d">D</span>
            </span>
            <span className="brand-mark__dot" aria-hidden="true" />
            <span className="brand-mark__name">{profile.fullName}</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {profile.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="site-nav__link link-underline"
                aria-current={activeSection === item.id ? 'true' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'paper' ? 'dark ink' : 'light paper'} theme`}
              aria-pressed={theme === 'ink'}
            >
              <span className="theme-toggle__swatch" aria-hidden="true" />
              <span>{theme === 'paper' ? 'Ink' : 'Paper'}</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu__list">
          {profile.nav.map((item, idx) => (
            <li key={item.id} className="mobile-menu__item">
              <a
                href={`#${item.id}`}
                className="mobile-menu__link"
                tabIndex={menuOpen ? 0 : -1}
                style={{ '--item-delay': `${menuOpen ? 120 + idx * 65 : 0}ms` }}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span className="mobile-menu__title">{item.label}</span>
                <span className="mobile-menu__num">0{idx + 1}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu__footer">
          <span>
            {profile.boardShort} · {profile.grade}
          </span>
          <span>{profile.handle}</span>
        </div>
      </div>
    </>
  );
}
