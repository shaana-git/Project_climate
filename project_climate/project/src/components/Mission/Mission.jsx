/**
 * Mission — "Ready to Take Real Climate Action?" banner with the
 * 1-billion-minds mission from clidemy.com and a CTA to the realms.
 */
import { mission } from '@/data/content';
import Button from '@/components/common/Button/Button.jsx';
import useScrollReveal from '@/hooks/useScrollReveal';
import { Riya, Lion, Sprout } from '@/components/common/Mascots/Mascots.jsx';
import './Mission.css';

export default function Mission() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="mission" ref={ref} className={`mission section ${isVisible ? 'is-visible' : ''}`}>
      <div className="container mission__inner">
        <Riya className="mission__mascot m-bounce" />
        <h2 className="mission__title reveal">{mission.title}</h2>
        <p className="mission__text reveal">{mission.text}</p>
        <div className="reveal">
          <Button href={mission.ctaHref} color="yellow" size="lg">
            {mission.cta} 🌍
          </Button>
        </div>
        <Lion className="mission__lion m-float" />
        <Sprout className="mission__sprout m-sway" />
      </div>
    </section>
  );
}
