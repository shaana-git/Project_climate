import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal — adds "is-visible" once the element scrolls into view.
 * Uses IntersectionObserver so it is cheap and works without scroll math.
 * Returns a ref to attach to the element and the visibility flag.
 */
export default function useScrollReveal(options = {}) {
  const { threshold = 0.15, once = true } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    // If the browser has no IntersectionObserver, just show content.
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, isVisible];
}
