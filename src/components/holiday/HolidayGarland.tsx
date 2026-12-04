// Seasonal decoration: active from Dec 1 to Jan 6 (Reyes). Purely decorative.
export const isHolidaySeason = (d = new Date()) =>
  d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

const GOLD = "#C5A059";
const GOLD_LIGHT = "#E5C378";
const PINE = "#1F4D3A";
const PINE_DARK = "#143528";

// One repeating garland segment: pine sprigs, a pine cone and a champagne bow.
const Segment = ({ x, bow }: { x: number; bow: boolean }) => (
  <g transform={`translate(${x},0)`}>
    {[0, 18, 36, 54, 72, 90, 108].map((dx, i) => (
      <g key={i} transform={`translate(${dx},${6 + (i % 2) * 3}) rotate(${i % 2 ? 25 : -25})`}>
        <path d="M0 0 L14 0" stroke={PINE_DARK} strokeWidth="1.2" />
        {[2, 5, 8, 11].map((p) => (
          <g key={p}>
            <path d={`M${p} 0 l3 -4`} stroke={PINE} strokeWidth="1.1" strokeLinecap="round" />
            <path d={`M${p} 0 l3 4`} stroke={PINE} strokeWidth="1.1" strokeLinecap="round" />
          </g>
        ))}
      </g>
    ))}
    <ellipse cx="40" cy="14" rx="3" ry="4.5" fill="#6B4A2B" opacity="0.9" />
    <circle cx="84" cy="13" r="2" fill={GOLD_LIGHT} />
    <circle cx="20" cy="15" r="1.6" fill={GOLD} />
    {bow && (
      <g transform="translate(60,10)">
        <path d="M0 0 C-10 -8 -14 4 0 0 Z" fill={GOLD} />
        <path d="M0 0 C10 -8 14 4 0 0 Z" fill={GOLD} />
        <path d="M0 0 L-5 12 M0 0 L5 12" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" />
        <circle r="2" fill={GOLD_LIGHT} />
      </g>
    )}
  </g>
);

const HolidayGarland = ({ className = "" }: { className?: string }) => {
  if (!isHolidaySeason()) return null;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none block w-full h-6 ${className}`}
      viewBox="0 0 1440 26"
      preserveAspectRatio="xMidYMin slice"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <Segment key={i} x={i * 120} bow={i % 3 === 1} />
      ))}
    </svg>
  );
};

// Small champagne bow to sit on the logo corner.
export const HolidayBow = ({ className = "" }: { className?: string }) => {
  if (!isHolidaySeason()) return null;
  return (
    <svg aria-hidden="true" viewBox="-16 -10 32 26" className={`pointer-events-none ${className}`}>
      <path d="M0 0 C-12 -10 -16 6 0 0 Z" fill={GOLD} />
      <path d="M0 0 C12 -10 16 6 0 0 Z" fill={GOLD} />
      <path d="M0 0 L-6 14 M0 0 L6 14" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <circle r="2.5" fill={GOLD_LIGHT} />
    </svg>
  );
};

export default HolidayGarland;
