// Seasonal decoration: active from Dec 1 to Jan 6 (Reyes). Purely decorative.
export const isHolidaySeason = (d = new Date()) =>
  d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

const GOLD = "#C5A059";
const GOLD_LIGHT = "#E5C378";
const PINE = "#1F4D3A";
const PINE_LIGHT = "#2E6B50";
const PINE_DARK = "#143528";

// One swag of the garland: drooping pine branch with baubles, lights and a bow.
const Swag = ({ x }: { x: number }) => {
  const pts = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return { px: t * 240, py: 6 + Math.sin(t * Math.PI) * 22 };
  });
  return (
    <g transform={`translate(${x},0)`}>
      {pts.map(({ px, py }, i) => (
        <g key={i} transform={`translate(${px},${py})`}>
          {[-60, -25, 10, 45, 80, 120, 160, 200].map((a, j) => (
            <path
              key={j}
              d="M0 0 l12 0"
              transform={`rotate(${a + i * 7})`}
              stroke={j % 2 ? PINE_LIGHT : PINE}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ))}
          <circle r="3" fill={PINE_DARK} />
        </g>
      ))}
      {/* Baubles hanging from the swag */}
      {[3, 6, 9].map((i, k) => (
        <g key={i} transform={`translate(${pts[i].px},${pts[i].py + 8})`}>
          <line x1="0" y1="-6" x2="0" y2={k === 1 ? 10 : 4} stroke={GOLD} strokeWidth="0.8" />
          <circle cy={k === 1 ? 16 : 10} r={k === 1 ? 6.5 : 5} fill={k === 1 ? GOLD : "#8B1E2D"} />
          <circle cx="-2" cy={(k === 1 ? 16 : 10) - 2} r="1.5" fill="#fff" opacity="0.6" />
        </g>
      ))}
      {/* Warm fairy lights */}
      {[1, 2, 4, 5, 7, 8, 10, 11].map((i) => (
        <circle
          key={i}
          cx={pts[i].px}
          cy={pts[i].py - 4}
          r="2"
          fill={GOLD_LIGHT}
          className="holiday-twinkle"
          style={{ animationDelay: `${(i % 4) * 0.5}s` }}
        />
      ))}
      {/* Bow at the hanging point */}
      <g transform="translate(0,8)">
        <path d="M0 0 C-16 -12 -20 8 0 0 Z" fill={GOLD} />
        <path d="M0 0 C16 -12 20 8 0 0 Z" fill={GOLD} />
        <path d="M0 0 L-7 18 M0 0 L7 18" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        <circle r="3" fill={GOLD_LIGHT} />
      </g>
    </g>
  );
};

const HolidayGarland = ({ className = "" }: { className?: string }) => {
  if (!isHolidaySeason()) return null;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none block w-full h-12 md:h-14 ${className}`}
      viewBox="0 0 1440 56"
      preserveAspectRatio="xMidYMin slice"
    >
      {Array.from({ length: 7 }).map((_, i) => (
        <Swag key={i} x={i * 240} />
      ))}
    </svg>
  );
};

// Elegant "Felices Fiestas" ribbon badge.
export const HolidayGreeting = ({ className = "" }: { className?: string }) => {
  if (!isHolidaySeason()) return null;
  return (
    <div
      className={`inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-[#C5A059]/70 bg-[#0F382C]/70 backdrop-blur-md shadow-[0_0_24px_rgba(229,195,120,0.35)] ${className}`}
    >
      <span className="text-[#E5C378] holiday-twinkle" aria-hidden="true">✦</span>
      <span className="font-display italic text-lg md:text-2xl text-[#E5C378] tracking-wide">
        Felices Fiestas
      </span>
      <span className="text-[#E5C378] holiday-twinkle" style={{ animationDelay: "1s" }} aria-hidden="true">✦</span>
    </div>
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
