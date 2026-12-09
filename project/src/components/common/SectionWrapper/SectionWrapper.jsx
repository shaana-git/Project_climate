/**
 * SectionWrapper — consistent shell for every page section:
 * accent background class, optional wave dividers, scroll-reveal,
 * and a standard heading block.
 */
import useScrollReveal from '@/hooks/useScrollReveal';
import './SectionWrapper.css';

export default function SectionWrapper({
  id,
  accent = 'cream',
  kicker,
  title,
  sub,
  kickerColor = 'accent--blue',
  waveTop,
  waveBottom,
  children,
  className = '',
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id={id}
      ref={ref}
      className={`section section--${accent} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {waveTop && <Wave color={waveTop} flip />}
      <div className="container">
        {(title || kicker) && (
          <header className="section-head reveal">
            {kicker && (
              <span className={`section-head__kicker ${kickerColor}`}>{kicker}</span>
            )}
            {title && <h2 className="section-head__title">{title}</h2>}
            {sub && <p className="section-head__sub">{sub}</p>}
          </header>
        )}
        {children}
      </div>
      {waveBottom && <Wave color={waveBottom} />}
    </section>
  );
}

/** Wave — decorative SVG divider between differently coloured sections. */
function Wave({ color, flip = false }) {
  return (
    <div className={`wave ${flip ? 'wave--flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <path
          d="M0 28 Q 60 0 120 28 T 240 28 T 360 28 T 480 28 T 600 28 T 720 28 T 840 28 T 960 28 T 1080 28 T 1200 28 T 1320 28 T 1440 28 V 56 H 0 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
