/**
 * Mission — "Ready to Take Real Climate Action?"
 * A glowing call-to-action card: mission stats, one big pulsing main
 * button, and three clickable action tiles so it's obvious where to go.
 */
import { mission } from '@/data/content';
import useScrollReveal from '@/hooks/useScrollReveal';
import { Riya, Lion, Sprout } from '@/components/common/Mascots/Mascots.jsx';
import './Mission.css';

export default function Mission() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="mission" ref={ref} className={`mission section ${isVisible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="mission__card reveal">
          <div className="mission__glow" aria-hidden="true" />
          <Lion className="mission__lion m-float" />
          <Sprout className="mission__sprout m-sway" />

          <div className="mission__top">
            <Riya className="mission__mascot m-bounce" />
            <span className="mission__kicker">Join 1 Billion Climate Heroes 🌍</span>
            <h2 className="mission__title">
              Ready to Take <span className="grad-text">Real Climate Action?</span>
            </h2>
            <p className="mission__text">{mission.text}</p>

            <ul className="mission__stats">
              {mission.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>

            <a href={mission.ctaHref} className="mission__cta">
              <span className="mission__cta-ring" aria-hidden="true" />
              <span>{mission.cta}</span>
              <span className="mission__cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mission__actions">
            {mission.actions.map((a) => (
              <a
                key={a.title}
                href={a.href}
                className={`action-tile action-tile--${a.color}`}
                {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="action-tile__icon" aria-hidden="true">{a.icon}</span>
                <span className="action-tile__body">
                  <strong>{a.title}</strong>
                  <span>{a.text}</span>
                </span>
                <span className="action-tile__go" aria-hidden="true">
                  {a.external ? '↗' : '→'}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
