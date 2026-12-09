/**
 * Hero — mirrors clidemy.com's opener: CliDemy + "Climate Education
 * for Children", one-line intro, CTAs to Realms and Shorts.
 * Background shapes drift; Riya peeks in below with her greeting.
 */
import useScrollReveal from '@/hooks/useScrollReveal';
import { hero } from '@/data/content';
import Button from '@/components/common/Button/Button.jsx';
import { Riya, Lion, Elephant, Monkey } from '@/components/common/Mascots/Mascots.jsx';
import './Hero.css';

export default function Hero() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="top" ref={ref} className={`hero ${isVisible ? 'is-visible' : ''}`}>
      <div className="hero__shapes" aria-hidden="true">
        {hero.shapes.map((s, i) => (
          <span key={i} className={`hero__shape hero__shape--${i}`}>
            {s}
          </span>
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__kicker reveal">{hero.kicker}</span>
          <h1 className="hero__title reveal">{hero.title}</h1>
          <p className="hero__sub reveal">{hero.subtitle}</p>
          <div className="hero__actions reveal">
            <Button href={hero.primaryHref} color="green" size="lg">
              {hero.primaryCta} 🌱
            </Button>
            <Button href={hero.secondaryHref} color="ghost" size="lg">
              {hero.secondaryCta} 🎬
            </Button>
          </div>
        </div>

        <div className="hero__mascots reveal">
          <Riya className="hero__riya m-float" />
          <Lion className="hero__mini hero__mini--lion m-bounce" />
          <Elephant className="hero__mini hero__mini--elephant m-sway" />
          <Monkey className="hero__mini hero__mini--monkey m-float" />
        </div>
      </div>

      <div className="wave" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
          <path
            d="M0 28 Q 60 0 120 28 T 240 28 T 360 28 T 480 28 T 600 28 T 720 28 T 840 28 T 960 28 T 1080 28 T 1200 28 T 1320 28 T 1440 28 V 56 H 0 Z"
            fill="var(--green-tint)"
          />
        </svg>
      </div>
    </section>
  );
}
