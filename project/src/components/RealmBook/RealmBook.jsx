/**
 * RealmBook — "Explore the Miniature Worlds of CliDemy" as an open
 * storybook. Each realm is a chapter (one two-page spread):
 *   left page  → video player + description
 *   right page → the chapter's episode list (click to play on the left)
 * Turning the page flips a real 3D leaf to the next realm. Bookmark
 * tabs, stacked page edges, a peeling corner and a "Chapter x of y"
 * counter all make it obvious there are more pages to turn.
 * On small screens it becomes a single page with a slide transition.
 */
import { useCallback, useEffect, useState } from 'react';
import { realms } from '@/data/content';
import SectionWrapper from '@/components/common/SectionWrapper/SectionWrapper.jsx';
import './RealmBook.css';

const FLIP_MS = 900;
const items = realms.items;
const thumb = (id, q = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
const embed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;

export default function RealmBook() {
  const [index, setIndex] = useState(0); // current chapter
  const [ep, setEp] = useState(0); // selected episode on the current chapter
  const [playing, setPlaying] = useState(false);
  const [flip, setFlip] = useState(null); // { dir: 'next'|'prev', to }
  const [touched, setTouched] = useState(false); // hide "turn me" hint after first turn
  const isMobile = useIsMobile();

  const last = items.length - 1;

  const goTo = useCallback(
    (to) => {
      if (flip || to === index || to < 0 || to > last) return;
      setTouched(true);
      setPlaying(false);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isMobile || reduce) {
        setIndex(to);
        setEp(0);
        return;
      }
      setFlip({ dir: to > index ? 'next' : 'prev', to });
    },
    [flip, index, last, isMobile]
  );

  const finishFlip = () => {
    if (!flip) return;
    setIndex(flip.to);
    setEp(0);
    setFlip(null);
  };

  // Arrow keys turn pages when the book has focus.
  const onKey = (e) => {
    if (e.key === 'ArrowRight') goTo(index + 1);
    if (e.key === 'ArrowLeft') goTo(index - 1);
  };

  // Which chapters are shown underneath the flipping leaf
  const leftIdx = flip?.dir === 'prev' ? flip.to : index;
  const rightIdx = flip?.dir === 'next' ? flip.to : index;

  const pagesLeftAhead = last - index; // used for page-edge thickness
  const pagesBehind = index;

  const pageProps = { ep, setEp, playing, setPlaying, goTo, last };

  return (
    <SectionWrapper
      id="realms"
      accent="yellow"
      kicker="The CliDemy Storybook"
      kickerColor="accent--yellow"
      title={realms.title}
      sub={realms.sub}
    >
      {/* Bookmark tabs — one per chapter */}
      <div className="book-tabs reveal" role="tablist" aria-label="Realm chapters">
        {items.map((r, i) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`book-tab book-tab--${r.color} ${i === index ? 'is-active' : ''}`}
            onClick={() => goTo(i)}
          >
            <span aria-hidden="true">{r.emoji}</span>
            <span className="book-tab__text">
              <small>{r.chapter}</small>
              {r.title}
            </span>
          </button>
        ))}
      </div>

      <div className="book-stage reveal">
        <button
          type="button"
          className="book-arrow book-arrow--prev"
          onClick={() => goTo(index - 1)}
          disabled={index === 0 || !!flip}
          aria-label="Previous chapter"
        >
          ←
        </button>

        <div
          className={`book ${flip ? 'is-flipping' : ''}`}
          tabIndex={0}
          onKeyDown={onKey}
          aria-roledescription="book"
          aria-label={`Chapter ${index + 1} of ${items.length}: ${items[index].title}`}
          style={{ '--ahead': pagesLeftAhead, '--behind': pagesBehind }}
        >
          <div className="book__edges book__edges--left" aria-hidden="true" />
          <div className="book__edges book__edges--right" aria-hidden="true" />

          <div className="book__spread" key={isMobile ? index : 'spread'}>
            <LeftPage
              realm={items[leftIdx]}
              chapterIdx={leftIdx}
              live={leftIdx === index && !flip}
              {...pageProps}
            />
            <RightPage
              realm={items[rightIdx]}
              chapterIdx={rightIdx}
              live={rightIdx === index && !flip}
              showHint={!touched && index < last}
              {...pageProps}
            />
          </div>

          {/* The turning leaf */}
          {flip && (
            <div
              className={`leaf leaf--${flip.dir}`}
              style={{ animationDuration: `${FLIP_MS}ms` }}
              onAnimationEnd={finishFlip}
              aria-hidden="true"
            >
              <div className="leaf__face leaf__face--front">
                {flip.dir === 'next' ? (
                  <RightPage realm={items[index]} chapterIdx={index} {...pageProps} />
                ) : (
                  <LeftPage realm={items[index]} chapterIdx={index} {...pageProps} />
                )}
              </div>
              <div className="leaf__face leaf__face--back">
                {flip.dir === 'next' ? (
                  <LeftPage realm={items[flip.to]} chapterIdx={flip.to} {...pageProps} ep={0} />
                ) : (
                  <RightPage realm={items[flip.to]} chapterIdx={flip.to} {...pageProps} ep={0} />
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className={`book-arrow book-arrow--next ${index < last ? 'is-inviting' : ''}`}
          onClick={() => goTo(index + 1)}
          disabled={index === last || !!flip}
          aria-label="Next chapter"
        >
          →
        </button>
      </div>

      {/* Progress */}
      <div className="book-progress reveal">
        <div className="book-progress__dots">
          {items.map((r, i) => (
            <button
              key={r.id}
              type="button"
              className={`book-progress__dot book-progress__dot--${r.color} ${i === index ? 'is-active' : ''} ${i < index ? 'is-read' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to ${r.title}`}
            />
          ))}
        </div>
        <p className="book-progress__label">
          Chapter <strong>{index + 1}</strong> of {items.length}
          {index < last ? (
            <> · <span className="book-progress__more">{last - index} more world{last - index > 1 ? 's' : ''} to discover — turn the page!</span></>
          ) : (
            <> · You’ve reached the last chapter 🎉</>
          )}
        </p>
      </div>
    </SectionWrapper>
  );
}

/* ---------------- Pages ---------------- */

function LeftPage({ realm, chapterIdx, live, ep, playing, setPlaying }) {
  const episode = realm.episodes[Math.min(ep, realm.episodes.length - 1)];
  const showIframe = live && playing;

  return (
    <div className={`page page--left page--${realm.color}`}>
      <header className="page__head">
        <span className="page__chapter">{realm.chapter}</span>
        <h3 className="page__title">
          <span aria-hidden="true">{realm.emoji}</span> {realm.title}
        </h3>
      </header>

      <div className="page__player">
        {showIframe ? (
          <iframe
            src={embed(episode.id)}
            title={episode.title}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="page__poster"
            onClick={() => live && setPlaying(true)}
            tabIndex={live ? 0 : -1}
            aria-label={`Play: ${episode.title}`}
          >
            <img src={thumb(episode.id)} alt="" loading="lazy" />
            <span className="page__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <p className="page__now">
        <span className="page__ep-tag">EP {ep}</span> {episode.title}
      </p>
      <p className="page__text">{realm.text}</p>

      <span className="page__num" aria-hidden="true">
        {chapterIdx * 2 + 1}
      </span>
    </div>
  );
}

function RightPage({ realm, chapterIdx, live, ep, setEp, setPlaying, goTo, last, showHint }) {
  const next = chapterIdx < last ? chapterIdx + 1 : null;

  return (
    <div className={`page page--right page--${realm.color}`}>
      <header className="page__head page__head--right">
        <span className="page__chapter">Episodes in this chapter</span>
        <span className="page__count">{realm.episodes.length} videos</span>
      </header>

      <ol className="ep-list">
        {realm.episodes.map((e, i) => (
          <li key={e.id}>
            <button
              type="button"
              className={`ep ${live && i === ep ? 'is-active' : ''}`}
              tabIndex={live ? 0 : -1}
              onClick={() => {
                if (!live) return;
                setEp(i);
                setPlaying(true);
              }}
            >
              <span className="ep__thumb">
                <img src={thumb(e.id, 'mqdefault')} alt="" loading="lazy" />
                <span className="ep__play" aria-hidden="true">▶</span>
              </span>
              <span className="ep__meta">
                <small>EP {i}</small>
                <span className="ep__title">{e.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="page__foot">
        <a href={realm.href} target="_blank" rel="noopener noreferrer" className="page__all" tabIndex={live ? 0 : -1}>
          Watch all on YouTube ↗
        </a>
        {next !== null ? (
          <button
            type="button"
            className={`page__turn ${showHint && live ? 'is-inviting' : ''}`}
            onClick={() => goTo(next)}
            tabIndex={live ? 0 : -1}
          >
            Turn page: {items[next].emoji} {items[next].title} <span aria-hidden="true">→</span>
          </button>
        ) : (
          <span className="page__end">The End… for now ✨</span>
        )}
      </div>

      {/* Peeling corner — the "there's more" cue */}
      {next !== null && (
        <button
          type="button"
          className="page__corner"
          onClick={() => goTo(next)}
          tabIndex={-1}
          aria-hidden="true"
        />
      )}

      <span className="page__num" aria-hidden="true">
        {chapterIdx * 2 + 2}
      </span>
    </div>
  );
}

/** useIsMobile — true below 900px (single-page book). */
function useIsMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const update = () => setM(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return m;
}
