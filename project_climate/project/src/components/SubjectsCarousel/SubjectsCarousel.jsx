/**
 * SubjectsCarousel — the three Miniature Worlds (realms) from
 * clidemy.com as auto-moving panels. Pauses on hover/focus,
 * swipeable on touch, arrows + dots. Panels tilt on hover.
 */
import { useEffect, useState } from 'react';
import { realms } from '@/data/content';
import useCarousel from '@/hooks/useCarousel';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import './SubjectsCarousel.css';

const AUTO_MS = 4000;

export default function SubjectsCarousel() {
  const perView = usePerView(3);
  const { index, next, prev, setIsPaused, onTouchStart, onTouchEnd, setIndex } =
    useCarousel(realms.items.length, { autoMs: AUTO_MS, perView });

  return (
    <SectionWrapper
      id="realms"
      accent="yellow"
      kicker="Living Biomes of Climate Action"
      kickerColor="accent--yellow"
      title={realms.title}
      sub={realms.sub}
    >
      <div
        className="carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="CliDemy realms carousel"
      >
        <button type="button" className="carousel__arrow" onClick={prev} aria-label="Previous realm">
          ◀
        </button>

        <div className="carousel__viewport" aria-live="polite">
          <div
            className="carousel__track"
            style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
          >
            {realms.items.map((r) => (
              <a
                key={r.id}
                href={r.href}
                className={`realm-card realm-card--${r.color}`}
                aria-label={`Open realm: ${r.title}`}
              >
                <span className="realm-card__emoji" aria-hidden="true">
                  {r.emoji}
                </span>
                <h3 className="realm-card__title">{r.title}</h3>
                <p className="realm-card__text">{r.text}</p>
                <span className="realm-card__cta" aria-hidden="true">
                  Open all episodes →
                </span>
              </a>
            ))}
          </div>
        </div>

        <button type="button" className="carousel__arrow" onClick={next} aria-label="Next realm">
          ▶
        </button>
      </div>

      <div className="carousel__dots">
        {realms.items.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className={`carousel__dot ${i === index ? 'is-active' : ''}`}
            aria-label={`Show ${r.title}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

/** usePerView — how many panels fit; simple matchMedia helper. */
function usePerView(desktop) {
  const [n, setN] = useState(desktop);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setN(mq.matches ? 1 : desktop);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [desktop]);
  return n;
}
