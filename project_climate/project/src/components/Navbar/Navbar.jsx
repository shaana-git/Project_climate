/**
 * Navbar — sticky top bar with smooth-scroll links and a hamburger
 * menu on small screens. Becomes solid once the page scrolls.
 */
import { useEffect, useState } from 'react';
import { brand, nav } from '@/data/content';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu when a link is clicked.
  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__logo" onClick={close}>
          <span aria-hidden="true">{brand.logoEmoji}</span>
          <span className="navbar__name">{brand.logoText}</span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="navbar__link" onClick={close}>
              {l.label}
            </a>
          ))}
          <a href={nav.ctaHref} className="btn btn--green btn--sm navbar__cta" onClick={close}>
            {nav.cta}
          </a>
        </nav>

        <button
          type="button"
          className="navbar__burger"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
