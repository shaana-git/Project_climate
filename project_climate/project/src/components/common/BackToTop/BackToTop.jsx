/**
 * BackToTop — balloon button that appears after scrolling down.
 */
import { useEffect, useState } from 'react';
import './BackToTop.css';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${show ? 'is-shown' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
        <path d="M24 4 C33 10 34 24 24 30 C14 24 15 10 24 4" fill="#FF6B6B" />
        <path d="M24 6 C29 10 30 20 24 26 C18 20 19 10 24 6" fill="#FF9B9B" />
        <path d="M24 30 C22 34 26 36 24 40 C22 43 25 45 24 46" stroke="#2B2D42" strokeWidth="1.6" fill="none" />
      </svg>
    </button>
  );
}
