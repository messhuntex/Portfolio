import { useCallback, useEffect, useRef, useState } from 'react';
import { Contact } from './components/Contact';
import { Domains } from './components/Domains';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Identity } from './components/Identity';
import { Synthesis } from './components/Synthesis';
import { Toast } from './components/Toast';
import { profile } from './data/profile';
import { useReveal } from './hooks/useReveal';
import { useScrollProgress } from './hooks/useScrollProgress';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'ink' || attr === 'paper') return attr;
  }
  return 'paper';
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [toast, setToast] = useState({ message: '', visible: false });

  const toastTimer = useRef(0);
  const themeTimer = useRef(0);
  const scrolled = useScrollProgress();

  useReveal();

  // Trigger crisp opening masked reveal on first painted frame
  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setReady(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  // Track active section in navigation
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = ['top', ...profile.nav.map((item) => item.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'top' ? '' : entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current);
      window.clearTimeout(themeTimer.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'paper' ? 'ink' : 'paper';
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      root.classList.add('theme-transitioning');
      window.clearTimeout(themeTimer.current);
      themeTimer.current = window.setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 500);
    }

    root.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'ink' ? '#0B0B0A' : '#F4F1EB');

    try {
      localStorage.setItem('sd-theme', next);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setTheme(next);
  }, [theme]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      <Header
        scrolled={scrolled}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
      />

      <main id="main-content">
        <Hero ready={ready} onNotify={showToast} />
        <Identity />
        <Domains />
        <Synthesis />
      </main>

      <Contact onNotify={showToast} />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
