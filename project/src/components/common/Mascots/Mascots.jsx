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

/** Elephant — blue with big ears. */
export function Elephant({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <ellipse cx="30" cy="52" rx="20" ry="26" fill="#7EC8FF" />
      <ellipse cx="90" cy="52" rx="20" ry="26" fill="#7EC8FF" />
      <ellipse cx="30" cy="54" rx="12" ry="17" fill="#B5E0FF" />
      <ellipse cx="90" cy="54" rx="12" ry="17" fill="#B5E0FF" />
      <circle cx="60" cy="60" r="32" fill="#4DB6FF" />
      <g className="mascot-blink">
        <circle cx="49" cy="54" r="4.5" fill="#2B2D42" />
        <circle cx="71" cy="54" r="4.5" fill="#2B2D42" />
      </g>
      <ellipse cx="60" cy="68" rx="6" ry="5" fill="#1E88E5" />
      <path
        d="M60 72 C 60 88, 48 92, 44 100"
        stroke="#4DB6FF"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M36 34 Q42 26 50 30" stroke="#7EC8FF" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Monkey — brown with big ears and a smile. */
export function Monkey({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <circle cx="26" cy="52" r="14" fill="#A9713B" />
      <circle cx="94" cy="52" r="14" fill="#A9713B" />
      <ellipse cx="26" cy="54" rx="7" ry="9" fill="#E8B98A" />
      <ellipse cx="94" cy="54" rx="7" ry="9" fill="#E8B98A" />
      <circle cx="60" cy="60" r="32" fill="#A9713B" />
      <ellipse cx="60" cy="68" rx="22" ry="18" fill="#E8B98A" />
      <g className="mascot-blink">
        <circle cx="49" cy="52" r="4.5" fill="#2B2D42" />
        <circle cx="71" cy="52" r="4.5" fill="#2B2D42" />
      </g>
      <ellipse cx="60" cy="64" rx="5" ry="4" fill="#7B4A1E" />
      <path d="M48 74 Q60 84 72 74" stroke="#2B2D42" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Giraffe — tall neck, patches. */
export function Giraffe({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <rect x="50" y="38" width="18" height="64" rx="9" fill="#FFCE6B" />
      <circle cx="60" cy="30" r="22" fill="#FFCE6B" />
      <circle cx="44" cy="26" r="5" fill="#FFCE6B" />
      <circle cx="76" cy="26" r="5" fill="#FFCE6B" />
      <circle cx="44" cy="24" r="2.5" fill="#7B4A1E" />
      <circle cx="76" cy="24" r="2.5" fill="#7B4A1E" />
      <g className="mascot-blink">
        <circle cx="52" cy="30" r="4" fill="#2B2D42" />
        <circle cx="68" cy="30" r="4" fill="#2B2D42" />
      </g>
      <ellipse cx="60" cy="38" rx="7" ry="5" fill="#E8A84C" />
      <circle cx="55" cy="56" r="4" fill="#E8A84C" />
      <circle cx="65" cy="70" r="4" fill="#E8A84C" />
      <circle cx="55" cy="86" r="4" fill="#E8A84C" />
      <circle cx="66" cy="50" r="3.5" fill="#E8A84C" />
      <circle cx="54" cy="72" r="3.5" fill="#E8A84C" />
    </svg>
  );
}

/** Owl — wise night friend. */
export function Owl({ className = '', ...rest }) {
  return (
    <svg {...base} className={className} {...rest} aria-hidden="true">
      <ellipse cx="60" cy="64" rx="34" ry="40" fill="#9B5DE5" />
      <path d="M26 34 Q34 20 44 30" stroke="#7B3FD1" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M94 34 Q86 20 76 30" stroke="#7B3FD1" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="72" rx="24" ry="26" fill="#F3EBFF" />
      <circle cx="47" cy="52" r="13" fill="#fff" />
      <circle cx="73" cy="52" r="13" fill="#fff" />
      <g className="mascot-blink">
        <circle cx="47" cy="52" r="6" fill="#2B2D42" />
        <circle cx="73" cy="52" r="6" fill="#2B2D42" />
      </g>
      <circle cx="49" cy="50" r="2" fill="#fff" />
      <circle cx="75" cy="50" r="2" fill="#fff" />
      <path d="M55 62 L60 70 L65 62 Z" fill="#FFC93C" />
      <path d="M40 84 h40" stroke="#D9C7F7" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 90 h28" stroke="#D9C7F7" strokeWidth="3" strokeLinecap="round" />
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
