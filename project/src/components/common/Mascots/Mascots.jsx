/**
 * Mascots — hand-drawn-style SVG animal friends used across the page.
 * Each accepts className so callers add float/bounce/sway animation.
 * All are decorative (aria-hidden) since they add charm, not information.
 */

const base = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 120 120' };

/** Lion — round mane, friendly face. */
export function Lion({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <circle cx="60" cy="60" r="46" fill="#FFC93C" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={60 + Math.cos(a) * 44}
            cy={60 + Math.sin(a) * 44}
            r="13"
            fill="#F0A500"
          />
        );
      })}
      <circle cx="60" cy="60" r="34" fill="#FFE08A" />
      <g className="mascot-blink">
        <circle cx="48" cy="54" r="4.5" fill="#2B2D42" />
        <circle cx="72" cy="54" r="4.5" fill="#2B2D42" />
      </g>
      <circle cx="42" cy="66" r="5" fill="#FF6B6B" opacity="0.6" />
      <circle cx="78" cy="66" r="5" fill="#FF6B6B" opacity="0.6" />
      <ellipse cx="60" cy="70" rx="9" ry="7" fill="#2B2D42" />
      <path d="M60 74 L60 80 M54 82 Q60 87 66 82" stroke="#2B2D42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Riya — the guide character from clidemy.com (simple friendly version). */
export function Riya({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <circle cx="60" cy="60" r="40" fill="#C68642" opacity="0.15" />
      <circle cx="60" cy="58" r="30" fill="#8D5524" />
      <path d="M32 50 Q38 26 60 26 Q82 26 88 50 Q80 42 60 42 Q40 42 32 50" fill="#2B2D42" />
      <circle cx="49" cy="56" r="4.5" fill="#2B2D42" />
      <circle cx="71" cy="56" r="4.5" fill="#2B2D42" />
      <circle cx="50.5" cy="54.5" r="1.5" fill="#fff" />
      <circle cx="72.5" cy="54.5" r="1.5" fill="#fff" />
      <path d="M50 70 Q60 78 70 70" stroke="#2B2D42" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="42" cy="66" r="4" fill="#FF6B6B" opacity="0.5" />
      <circle cx="78" cy="66" r="4" fill="#FF6B6B" opacity="0.5" />
      {/* leaf hair clip — nature loving */}
      <path d="M80 40 Q90 32 92 42 Q84 46 80 40" fill="#5CD65C" />
    </svg>
  );
}

/** Sprout — a tiny plant buddy used as a divider decoration. */
export function Sprout({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <path d="M60 100 C 60 76, 60 68, 60 56" stroke="#2FA82F" strokeWidth="6" strokeLinecap="round" />
      <path d="M60 66 Q36 62 32 40 Q56 42 60 66" fill="#5CD65C" />
      <path d="M60 56 Q84 52 88 32 Q64 32 60 56" fill="#5CD65C" />
      <ellipse cx="60" cy="102" rx="16" ry="6" fill="#E8B98A" />
    </svg>
  );
}
