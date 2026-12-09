/**
 * RiyaIntro — "Hi! I'm Riya." Riya's intro video sits beside her
 * greeting; below it, five trait cards that pop, tilt toward the
 * cursor and fill with a pastel gradient on hover.
 */
import { useRef, useState } from 'react';
import { riya } from '@/data/content';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import './RiyaIntro.css';

export default function RiyaIntro() {
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <SectionWrapper
      id="riya"
      accent="green"
      kicker="Meet Your Guide"
      kickerColor="accent--green"
      className="riya"
    >
      <div className="riya__inner">
        <div className="riya__video-wrap reveal">
          <div className="riya__video-glow" aria-hidden="true" />
          <div className="riya__video">
            <video
              ref={videoRef}
              src={riya.videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Riya introduces herself"
            />
            <button type="button" className="riya__sound" onClick={toggleSound}>
              {muted ? '🔇 Tap for sound' : '🔊 Sound on'}
            </button>
          </div>
        </div>

        <div className="riya__speech reveal">
          <h2 className="riya__title">
            Hi! I’m <span className="grad-text">Riya.</span>
          </h2>
          <p className="riya__intro">{riya.intro}</p>
          <p className="riya__hint">👇 Hover the cards to get to know me</p>
        </div>
      </div>

      <div className="riya__traits">
        {riya.traits.map((t, i) => (
          <TraitCard key={t.title} trait={t} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}

/** TraitCard — tilts toward the pointer and tracks a soft spotlight. */
function TraitCard({ trait, index }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={ref}
      className={`trait-card trait-card--${trait.color} reveal`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      tabIndex={0}
    >
      <span className="trait-card__num" aria-hidden="true">
        0{index + 1}
      </span>
      <span className="trait-card__icon" aria-hidden="true">
        {trait.icon}
      </span>
      <h3 className="trait-card__title">{trait.title}</h3>
      <p className="trait-card__text">{trait.text}</p>
    </article>
  );
}
