/**
 * Navbar — fixed top bar with the CliDemy logo (top-left), pill-hover
 * links, and a hamburger menu on small screens. Turns into frosted
 * glass once the page scrolls.
 */
import { useEffect, useState } from 'react';
import { brand, nav } from '@/data/content';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu when a link is clicked.
  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__logo" onClick={close} aria-label={`${brand.name} home`}>
          {logoFailed ? (
            <span className="navbar__logo-emoji" aria-hidden="true">
              {brand.logoEmoji}
            </span>
          ) : (
            <span className="navbar__logo-badge">
              <img
                src={brand.logoSrc}
                alt=""
                width="40"
                height="40"
                onError={() => setLogoFailed(true)}
              />
            </span>
          )}
          <span className="navbar__name">{brand.logoText}</span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="navbar__link" onClick={close}>
              {l.label}
            </a>
          ))}
          <a href={nav.ctaHref} className="btn btn--aurora btn--sm navbar__cta" onClick={close}>
            {nav.cta}
            <span className="btn__icon" aria-hidden="true">→</span>
          </a>
        </nav>

        <button
          type="button"
          className={`navbar__burger ${open ? 'is-open' : ''}`}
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
