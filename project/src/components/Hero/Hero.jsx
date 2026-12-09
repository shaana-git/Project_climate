/**
 * Hero — dark, cinematic opener. CliDemy's own header video plays
 * softly in the background (muted, see-through, darkened) so the
 * text stays readable. Two eye-catching CTAs lead to Realms & Shorts.
 * No floating icons or mascots — the video is the star.
 */
import { useEffect, useRef } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';
import { hero } from '@/data/content';
import './Hero.css';

export default function Hero() {
  const [ref, isVisible] = useScrollReveal();
  const videoRef = useRef(null);

  // Respect reduced-motion: don't autoplay the background video.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <section id="top" ref={ref} className={`hero ${isVisible ? 'is-visible' : ''}`}>
      {/* Background video — transparent & darkened */}
      <div className="hero__media" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__video"
          src={hero.videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__kicker reveal">
            <span className="hero__kicker-dot" aria-hidden="true" />
            {hero.kicker}
          </span>
          <h1 className="hero__title reveal">
            Climate Education <span className="grad-text">for Children</span>
          </h1>
          <p className="hero__sub reveal">{hero.subtitle}</p>

          <div className="hero__actions reveal">
            <a href={hero.primaryHref} className="hero-cta hero-cta--primary">
              <span className="hero-cta__badge" aria-hidden="true">🌱</span>
              <span className="hero-cta__label">
                <small>Start here</small>
                {hero.primaryCta}
              </span>
              <span className="hero-cta__arrow" aria-hidden="true">→</span>
            </a>

            <a href={hero.secondaryHref} className="hero-cta hero-cta--secondary">
              <span className="hero-cta__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
              <span className="hero-cta__label">
                <small>60-second videos</small>
                {hero.secondaryCta}
              </span>
            </a>
          </div>
        </div>
      </div>

      <a href="#riya" className="hero__scroll" aria-label="Scroll to meet Riya">
        <span />
      </a>
    </section>
  );
}
