/**
 * RiyaIntro — "Hi! I'm Riya." with her 5 trait cards, straight from
 * clidemy.com. Riya reacts on hover; trait cards lift and tilt.
 */
import { useState } from 'react';
import { riya } from '@/data/content';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import { Riya } from '@/components/common/Mascots/Mascots.jsx';
import './RiyaIntro.css';

export default function RiyaIntro() {
  const [waving, setWaving] = useState(false);

  return (
    <SectionWrapper
      id="riya"
      accent="green"
      kicker="Meet Your Guide"
      kickerColor="accent--green"
      className="riya"
    >
      <div className="riya__inner">
        <button
          type="button"
          className={`riya__bubble ${waving ? 'is-waving' : ''}`}
          onClick={() => {
            setWaving(true);
            setTimeout(() => setWaving(false), 800);
          }}
          aria-label="Say hi to Riya!"
        >
          <Riya className="m-float" />
        </button>

        <div className="riya__speech reveal">
          <h2 className="riya__title">{riya.title}</h2>
          <p className="riya__intro">{riya.intro}</p>
        </div>
      </div>

      <div className="riya__traits">
        {riya.traits.map((t) => (
          <article key={t.title} className="trait-card reveal">
            <span className="trait-card__icon" aria-hidden="true">
              {t.icon}
            </span>
            <h3 className="trait-card__title">{t.title}</h3>
            <p className="trait-card__text">{t.text}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
