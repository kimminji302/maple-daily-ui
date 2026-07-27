type IconProps = {
  className?: string;
};

// Custom icon/symbol set drawn as flat SVG shapes in the maple palette.
// Kept as one file so the whole "iconography" pass is easy to review together.

export function CoinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="13" fill="#ffc23c" stroke="#e8940a" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="8.5" fill="none" stroke="#e8940a" strokeWidth="1.5" />
      <text x="16" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e8940a">M</text>
    </svg>
  );
}

export function TicketIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M4 12a3 3 0 0 0 0 8v4h24v-4a3 3 0 0 1 0-8V8H4Z"
        fill="#ff8fb3"
        stroke="#c65a7c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="16" y1="8" x2="16" y2="24" stroke="#c65a7c" strokeWidth="2" strokeDasharray="2.5 2.5" />
    </svg>
  );
}

export function TowerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="10" y="4" width="12" height="24" rx="2" fill="#7ecbf0" stroke="#3f8bb0" strokeWidth="2.5" />
      <rect x="13" y="9" width="6" height="4" rx="1" fill="#fff6e3" />
      <rect x="13" y="16" width="6" height="4" rx="1" fill="#fff6e3" />
      <rect x="7" y="26" width="18" height="3" rx="1.5" fill="#3f8bb0" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M16 3 19.5 12.5 29 13 21.5 19.3 24 29 16 23.3 8 29 10.5 19.3 3 13 12.5 12.5Z"
        fill="#ffc23c"
        stroke="#e8940a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GiftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="5" y="13" width="22" height="15" rx="2" fill="#79cc6a" stroke="#4a8f3f" strokeWidth="2.5" />
      <rect x="4" y="9" width="24" height="6" rx="2" fill="#8fe07d" stroke="#4a8f3f" strokeWidth="2.5" />
      <rect x="14.5" y="9" width="3" height="19" fill="#4a8f3f" />
      <path d="M16 9c-2-5-9-5-8 0Z" fill="#ff8fb3" stroke="#4a8f3f" strokeWidth="1.5" />
      <path d="M16 9c2-5 9-5 8 0Z" fill="#ff8fb3" stroke="#4a8f3f" strokeWidth="1.5" />
    </svg>
  );
}

export function SwordIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M17 4 24 11 14 21l-4 -4Z"
        fill="#eef2f7"
        stroke="#5f6b7a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="8"
        y="17.5"
        width="14"
        height="3.4"
        rx="1"
        transform="rotate(45 15 19.2)"
        fill="#ffc23c"
        stroke="#e8940a"
        strokeWidth="1.5"
      />
      <rect
        x="4.5"
        y="21.5"
        width="6"
        height="6"
        rx="1.5"
        transform="rotate(45 7.5 24.5)"
        fill="#8a5a34"
        stroke="#5f3b1f"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="14" fill="#79cc6a" />
      <path
        d="M9 17l4.5 4.5L23 11"
        fill="none"
        stroke="#fff6e3"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M4 16 16 5l12 11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 14v12h18V14" fill="currentColor" opacity="0.15" />
      <path d="M7 14v12h18V14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <rect x="13.5" y="19" width="5" height="7" rx="1" fill="currentColor" />
    </svg>
  );
}

export function UsersIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="12" cy="11" r="4.2" fill="currentColor" opacity="0.85" />
      <circle cx="21" cy="12.5" r="3.4" fill="currentColor" opacity="0.55" />
      <path d="M4 27c0-5 3.6-8 8-8s8 3 8 8" fill="currentColor" opacity="0.85" />
      <path d="M18 27c0-4 2.6-6.5 6-6.5s6 2.5 6 6.5" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 8c-3-2-8-2-11-1v18c3-1 8-1 11 1 3-2 8-2 11-1V7c-3-1-8-1-11 1Z" fill="currentColor" opacity="0.15" />
      <path d="M16 8c-3-2-8-2-11-1v18c3-1 8-1 11 1 3-2 8-2 11-1V7c-3-1-8-1-11 1Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M16 8v18" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function SparkleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M16 2c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9Z"
        fill="#fff6e3"
      />
    </svg>
  );
}
