/**
 * VideoSection — "Shorts Universe" from clidemy.com.
 * The shorts row auto-scrolls marquee-style, pauses on hover,
 * and clicking a short loads it into the big player above
 * (click-to-play, never autoplay with sound).
 */
import { useState } from 'react';
import { shorts } from '@/data/content';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import Button from '@/components/common/Button/Button.jsx';
import './VideoSection.css';

function embedUrl(id) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

export default function VideoSection() {
  const [playing, setPlaying] = useState(null); // {id, title}

  return (
    <SectionWrapper
      id="shorts"
      accent="purple"
      kicker="CliDemy @ YouTube"
      kickerColor="accent--purple"
      title={shorts.title}
      sub={shorts.sub}
    >
      {/* Big player — shows a poster until a short is picked */}
      <div className="player reveal">
        {playing ? (
          <iframe
            src={embedUrl(playing.id)}
            title={playing.title}
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="player__poster">
            <span className="player__play" aria-hidden="true">
              ▶
            </span>
            <p className="player__hint">Pick a short below — it plays right here!</p>
          </div>
        )}
      </div>

      {/* Auto-moving shorts rail — pauses on hover */}
      <div
        className="rail"
        role="region"
        aria-label="CliDemy shorts — hover to pause, click to play"
      >
        <div className="rail__track">
          {[0, 1].map((copy) => (
            <div className="rail__group" key={copy} aria-hidden={copy === 1}>
              {shorts.items.map((s, i) => (
                <button
                  key={`${copy}-${i}`}
                  type="button"
                  className={`short ${playing?.title === s.title ? 'is-playing' : ''}`}
                  onClick={() => setPlaying(s)}
                  tabIndex={copy === 1 ? -1 : 0}
                  aria-label={`Play short: ${s.title}`}
                >
                  <span className="short__thumb" aria-hidden="true">
                    {emojiFor(s.title)}
                  </span>
                  <span className="short__title">{s.title}</span>
                  <span className="short__play" aria-hidden="true">
                    ▶ Watch
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="rail__hint" aria-hidden="true">
        ⬆ Hover to pause • click to play
      </p>

      <div className="video__more">
        <Button href={shorts.channelHref} color="coral" target="_blank" rel="noopener noreferrer">
          Visit CliDemy on YouTube
        </Button>
      </div>
    </SectionWrapper>
  );
}

/** Friendly emoji per short title (swap for real thumbnails later). */
function emojiFor(title) {
  const t = title.toLowerCase();
  if (t.includes('energy')) return '⚡';
  if (t.includes('batter')) return '🔋';
  if (t.includes('bicycl')) return '🚴';
  if (t.includes('earthworm')) return '🪱';
  if (t.includes('banana')) return '🍌';
  if (t.includes('microbe')) return '🦠';
  if (t.includes('whale')) return '🐋';
  return '🎬';
}
