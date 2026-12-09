/**
 * VideoSection — "Shorts Universe".
 * One endless, slowly gliding reel of vertical video cards (thumbnail,
 * title, play button). Hover pauses the reel; clicking a card opens it
 * in a pop-up player. Cards use the real YouTube thumbnail once a Short
 * ID is filled in content.js; until then they show an illustrated cover.
 */
import { useEffect, useState } from 'react';
import { shorts, brand } from '@/data/content';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import './VideoSection.css';

const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&loop=1`;
const thumbUrl = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function VideoSection() {
  const [playing, setPlaying] = useState(null);

  // Close the pop-up player with Escape.
  useEffect(() => {
    if (!playing) return undefined;
    const onKey = (e) => e.key === 'Escape' && setPlaying(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);

  const open = (s, e) => {
    // Drop focus from the clicked card so the reel keeps moving afterwards
    e?.currentTarget?.blur();
    if (s.id) setPlaying(s);
    else window.open(shorts.channelHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <SectionWrapper
      id="shorts"
      accent="purple"
      kicker="CliDemy @ YouTube"
      kickerColor="accent--purple"
      title={shorts.title}
      sub={shorts.sub}
      className="shorts"
    >
      {/* Endless reel — spans the full screen width */}
      <div className="reel" role="region" aria-label="CliDemy Shorts — hover to pause, click to watch">
        <div className="reel__track">
          {[0, 1].map((copy) => (
            <div className="reel__group" key={copy} aria-hidden={copy === 1}>
              {shorts.items.map((s, i) => (
                <button
                  key={`${copy}-${i}`}
                  type="button"
                  className={`short short--${s.color}`}
                  onClick={(e) => open(s, e)}
                  tabIndex={copy === 1 ? -1 : 0}
                  aria-label={`Watch short: ${s.title}`}
                >
                  <span className="short__media">
                    {s.id ? (
                      <img src={thumbUrl(s.id)} alt="" loading="lazy" />
                    ) : (
                      <span className="short__cover" aria-hidden="true">
                        <span className="short__emoji">{s.emoji}</span>
                        <span className="short__bubbles" />
                      </span>
                    )}
                    <span className="short__badge">
                      <img src={brand.logoSrc} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} /> Shorts
                    </span>
                    <span className="short__time">0:60</span>
                    <span className="short__play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22">
                        <path d="M8 5v14l11-7z" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="short__title">{s.title}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="shorts__foot">
        <p className="shorts__hint">✋ Hover to pause the reel · 👆 click any short to watch</p>
        <a
          href={shorts.channelHref}
          className="btn btn--coral"
          target="_blank"
          rel="noopener noreferrer"
        >
          See all Shorts on YouTube <span className="btn__icon" aria-hidden="true">↗</span>
        </a>
      </div>

      {/* Pop-up player */}
      {playing && (
        <div className="short-modal" role="dialog" aria-modal="true" aria-label={playing.title} onClick={() => setPlaying(null)}>
          <div className="short-modal__frame" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={embedUrl(playing.id)}
              title={playing.title}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <button type="button" className="short-modal__close" onClick={() => setPlaying(null)} aria-label="Close video">
              ✕
            </button>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
