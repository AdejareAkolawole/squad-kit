'use client';

interface Props {
  primary: string;
  secondary: string;
  number: number;
  size?: number;
  isGK?: boolean;
}

// Returns a darker/contrasting shade for GK
function gkColor(hex: string): string {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    // Darken and desaturate slightly
    const nr = Math.round(r * 0.55 + 30 * 0.45);
    const ng = Math.round(g * 0.55 + 80 * 0.45);
    const nb = Math.round(b * 0.55 + 30 * 0.45);
    return `rgb(${nr},${ng},${nb})`;
  } catch {
    return '#1a5c2a';
  }
}

export default function JerseyIcon({ primary, secondary, number, size = 48, isGK = false }: Props) {
  const bodyColor = isGK ? gkColor(primary) : primary;
  const w = size;
  const h = size * 0.88;
  const uid = `j${number}-${size}`;

  return (
    <svg width={w} height={h} viewBox="0 0 48 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={`sh-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="rgba(0,0,0,0.55)" />
        </filter>
        <linearGradient id={`grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
        </linearGradient>
      </defs>

      <g filter={`url(#sh-${uid})`}>
        {/* Left sleeve */}
        <path d="M0,9 L10,2 L15,11 L9,14 L9,38 L0,38Z" fill={bodyColor} />
        {/* Right sleeve */}
        <path d="M48,9 L38,2 L33,11 L39,14 L39,38 L48,38Z" fill={bodyColor} />
        {/* Main body */}
        <path d="M10,2 Q14,0 20,7 Q22,9 24,9 Q26,9 28,7 Q34,0 38,2 L39,14 L39,38 L9,38 L9,14Z" fill={bodyColor} />
        {/* Highlight overlay */}
        <path d="M10,2 Q14,0 20,7 Q22,9 24,9 Q26,9 28,7 Q34,0 38,2 L39,14 L9,14Z"
          fill={`url(#grad-${uid})`} />
        {/* V-collar */}
        <path d="M20,7 Q22,13 24,13 Q26,13 28,7"
          fill="none" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
        {/* Sleeve accent lines */}
        <line x1="1.5" y1="22" x2="8.5" y2="22" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <line x1="39.5" y1="22" x2="46.5" y2="22" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      </g>

      {/* Number */}
      <text
        x="24" y="30"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={secondary}
        fontSize={number >= 10 ? '14' : '16'}
        fontWeight="900"
        fontFamily="'Bebas Neue', 'Impact', system-ui"
        letterSpacing="1"
        style={{ userSelect: 'none', paintOrder: 'stroke' }}
        stroke={bodyColor}
        strokeWidth="0.5"
      >
        {number}
      </text>
    </svg>
  );
}
