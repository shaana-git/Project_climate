/**
 * Footer — brand + socials on the left, three link columns on the
 * right, and a bottom bar. Sits at the very bottom of the page
 * (see #root flex layout in global.css).
 */
import { footer, brand } from '@/data/content';
import './Footer.css';

/* Inline SVG social icons — no icon library needed */
const SocialIcons = {
  youtube: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M23 7.5s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.4 4 12 4 12 4s-4.4 0-7.7.2c-.5.1-1.5.1-2.4 1-.7.7-.9 2.3-.9 2.3S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.9.2 7.6.2 7.6.2s4.4 0 7.7-.2c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8zM9.8 15.1V8.7l6.2 3.2-6.2 3.2z" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M23 5.1c-.8.4-1.7.6-2.6.8a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.5 4a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.5v.1a4.5 4.5 0 0 0 3.6 4.4 4.6 4.6 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 19.1a12.7 12.7 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.6 1.6-1.4 2.3-2.6z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.2V9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__line" aria-hidden="true" />

      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo">
            <span className="footer__logo-badge">
              <img
                src={brand.logoSrc}
                alt=""
                width="40"
                height="40"
                onError={(e) => {
                  e.currentTarget.replaceWith(document.createTextNode(brand.logoEmoji));
                }}
              />
            </span>
            {brand.logoText}
          </a>
          <p className="footer__blurb">{footer.blurb}</p>
          <div className="footer__socials">
            {footer.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className={`footer__social footer__social--${s.icon}`}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SocialIcons[s.icon]}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__cols">
          {footer.linkGroups.map((g) => (
            <nav key={g.title} className="footer__group" aria-label={g.title}>
              <h3 className="footer__title">{g.title}</h3>
              <ul>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="footer__base">
        <div className="container footer__base-inner">
          <p>{footer.copyright}</p>
          <p>{footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
