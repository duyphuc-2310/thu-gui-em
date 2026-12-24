import { useMemo } from 'react';

export default function ChristmasEffects({ snowCount = 34 }) {
  const snowflakes = useMemo(() => {
    return Array.from({ length: snowCount }, (_, i) => {
      const left = ((i * 31 + 7) % 98) + 1;
      const size = 6 + ((i * 5) % 10);
      const duration = 8 + ((i * 3) % 8);
      const delay = -((i * 1.4) % 12);
      const swayX = (i % 2 === 0 ? 1 : -1) * (16 + ((i * 7) % 28));
      const opacity = 0.45 + ((i % 5) * 0.1);
      const isCrisp = i % 3 === 0;
      return { id: i, left, size, duration, delay, swayX, opacity, isCrisp };
    });
  }, [snowCount]);

  const stars = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: ((i * 43 + 9) % 94) + 3,
      top: ((i * 19 + 5) % 42) + 3,
      size: 4 + (i % 4) * 2,
      dur: 2.2 + (i % 4) * 0.8,
      delay: (i * 0.45) % 3,
    }));
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Twinkling winter stars */}
      {stars.map((s) => (
        <div
          key={`star-${s.id}`}
          className="animate-twinkle absolute rounded-full bg-amber-100 shadow-[0_0_8px_rgba(253,230,138,0.8)]"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--twinkle-dur': `${s.dur}s`,
            '--twinkle-delay': `${s.delay}s`,
          }}
        />
      ))}

      {/* Gliding Santa Claus & Reindeer Sleigh */}
      <div className="animate-santa absolute top-10 left-0 sm:top-14">
        <svg
          width="190"
          height="56"
          viewBox="0 0 190 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-36 opacity-90 drop-shadow-[0_4px_12px_rgba(253,224,71,0.35)] sm:w-48"
        >
          {/* Golden stardust trail */}
          <path
            d="M4 38 Q30 34 55 40"
            stroke="#FDE68A"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          {/* Sleigh */}
          <path
            d="M44 38 H86 C90 38 93 35 94 31 L97 25 H88 L85 31 H52 L48 22 H40 L44 38Z"
            fill="#DC2626"
          />
          <path
            d="M40 42 H90 C95 42 98 39 99 35"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Gift bag */}
          <circle cx="56" cy="24" r="6" fill="#15803D" />
          <circle cx="62" cy="22" r="4.5" fill="#F59E0B" />
          {/* Santa */}
          <circle cx="74" cy="23" r="6.5" fill="#DC2626" />
          <circle cx="75" cy="14" r="4.2" fill="#FDE2C4" />
          {/* Santa beard */}
          <path d="M72 16 Q75 21 79 16 Z" fill="#FFFFFF" />
          {/* Santa hat */}
          <path d="M70 12 L75 5 L80 12 Z" fill="#DC2626" />
          <circle cx="75" cy="5" r="1.8" fill="#FFFFFF" />
          <rect x="70" y="11.5" width="10" height="2" rx="1" fill="#FFFFFF" />
          {/* Reins */}
          <path
            d="M84 26 Q108 29 126 24"
            stroke="#FDE68A"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          {/* Reindeer 1 */}
          <ellipse cx="136" cy="27" rx="10" ry="5.5" fill="#92400E" />
          <circle cx="147" cy="20" r="3.5" fill="#92400E" />
          {/* Red nose */}
          <circle cx="151" cy="20" r="1.6" fill="#EF4444" />
          {/* Antlers */}
          <path
            d="M146 16 L144 10 M144 13 L141 11 M148 16 L151 10"
            stroke="#D97706"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Reindeer legs */}
          <path
            d="M130 31 L126 39 M134 32 L133 39 M140 31 L143 38 M143 30 L148 36"
            stroke="#78350F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Falling Snowflakes */}
      {snowflakes.map((f) => (
        <div
          key={f.id}
          className="animate-snow absolute -top-6"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            '--duration': `${f.duration}s`,
            '--delay': `${f.delay}s`,
            '--sway-x': `${f.swayX}px`,
            '--snow-opacity': f.opacity,
          }}
        >
          {f.isCrisp ? (
            <svg viewBox="0 0 24 24" fill="none" className="h-full w-full text-white/90">
              <path
                d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <div className="h-full w-full rounded-full bg-white/85 blur-[0.5px] shadow-[0_0_6px_rgba(255,255,255,0.65)]" />
          )}
        </div>
      ))}

      {/* Subtle snowy pine trees silhouette along bottom */}
      <svg
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        className="absolute right-0 bottom-0 left-0 h-16 w-full opacity-35 sm:h-24"
      >
        <path
          d="M0 110 L0 85 L45 45 L80 85 L120 35 L165 85 L220 55 L260 95 L320 40 L370 90 L440 60 L500 95 L580 50 L640 92 L710 38 L765 90 L840 58 L900 95 L970 42 L1025 88 L1090 48 L1145 92 L1200 60 L1200 110 Z"
          fill="#09131C"
        />
      </svg>
    </div>
  );
}
