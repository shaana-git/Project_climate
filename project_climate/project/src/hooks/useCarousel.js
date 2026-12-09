import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useCarousel — powers the auto-moving panels and the testimonials slider.
 * Handles: current index, next/prev, auto-play with pause, wrap-around,
 * and touch swiping on mobile.
 *
 * @param {number} count    how many slides/panels
 * @param {object} options  autoMs (0 disables autoplay), perView (panels visible)
 */
export default function useCarousel(count, { autoMs = 3500, perView = 1 } = {}) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const maxIndex = Math.max(0, count - perView);

  const next = useCallback(
    () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
    [maxIndex]
  );
  const prev = useCallback(
    () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
    [maxIndex]
  );

  // Auto-advance, pausing on hover/focus so kids can read.
  useEffect(() => {
    if (!autoMs || isPaused || count <= perView) return undefined;
    const timer = setInterval(next, autoMs);
    return () => clearInterval(timer);
  }, [autoMs, isPaused, next, count, perView]);

  // Touch handlers for swipe support.
  const onTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 40) (delta > 0 ? prev : next)();
      touchStartX.current = null;
    },
    [next, prev]
  );

  return {
    index,
    setIndex,
    next,
    prev,
    isPaused,
    setIsPaused,
    onTouchStart,
    onTouchEnd,
  };
}
