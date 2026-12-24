import { useMemo } from 'react';

export default function ChristmasEffects({ snowCount = 68 }) {
  const snowflakes = useMemo(() => {
    return Array.from({ length: snowCount }, (_, i) => {
      const left = ((i * 29 + 3) % 98) + 1;
      const size = 5 + ((i * 5) % 12);
      const duration = 6.5 + ((i * 3) % 8);
      const delay = -((i * 1.1) % 12);
      const swayX = (i % 2 === 0 ? 1 : -1) * (18 + ((i * 7) % 34));
      const opacity = 0.5 + ((i % 5) * 0.1);
      const isCrisp = i % 3 === 0;
      return { id: i, left, size, duration, delay, swayX, opacity, isCrisp };
    });
  }, [snowCount]);

  const stars = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: ((i * 41 + 7) % 94) + 3,
      top: ((i * 17 + 4) % 45) + 3,
      size: 4 + (i % 4) * 2,
      dur: 2 + (i % 4) * 0.7,
      delay: (i * 0.4) % 3,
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
          className="animate-twinkle absolute rounded-full bg-pink-100 shadow-[0_0_8px_rgba(251,207,232,0.9)]"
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
      <div className="animate-santa absolute top-6 left-0 sm:top-10">
        <svg
          width="200"
          height="60"
          viewBox="0 0 200 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-40 opacity-95 drop-shadow-[0_4px_14px_rgba(251,207,232,0.4)] sm:w-52"
        >
          <path
            d="M4 40 Q32 35 58 42"
            stroke="#FDE68A"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          <path
            d="M46 40 H88 C92 40 95 37 96 33 L99 27 H90 L87 33 H54 L50 24 H42 L46 40Z"
            fill="#E11D48"
          />
          <path
            d="M42 44 H92 C97 44 100 41 101 37"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Gift boxes & pink letter on sleigh */}
          <rect x="52" y="21" width="10" height="9" rx="1.5" fill="#16A34A" />
          <path d="M57 21 V30 M52 25.5 H62" stroke="#FDE047" strokeWidth="1.4" />
          <rect x="61" y="23" width="9" height="7" rx="1.5" fill="#F472B6" />
          {/* Santa */}
          <circle cx="77" cy="24" r="6.5" fill="#E11D48" />
          <circle cx="78" cy="15" r="4.2" fill="#FDE2C4" />
          <path d="M75 17 Q78 22 82 17 Z" fill="#FFFFFF" />
          <path d="M73 13 L78 5 L83 13 Z" fill="#E11D48" />
          <circle cx="78" cy="5" r="1.8" fill="#FFFFFF" />
          <rect x="73" y="12.5" width="10" height="2" rx="1" fill="#FFFFFF" />
          {/* Reins & Reindeer */}
          <path d="M86 27 Q110 30 128 25" stroke="#FDE68A" strokeOpacity="0.75" strokeWidth="1.2" />
          <ellipse cx="138" cy="28" rx="10" ry="5.5" fill="#92400E" />
          <circle cx="149" cy="21" r="3.5" fill="#92400E" />
          <circle cx="153" cy="21" r="1.6" fill="#EF4444" />
          <path d="M148 17 L146 11 M146 14 L143 12 M150 17 L153 11" stroke="#D97706" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M132 32 L128 40 M136 33 L135 40 M142 32 L145 39 M145 31 L150 37" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Cute Santa holding a Gift Box & a Pink Love Letter (bottom-left) */}
      <div className="animate-float-slow absolute bottom-4 left-2 z-10 opacity-95 sm:bottom-6 sm:left-6">
        <svg
          width="118"
          height="128"
          viewBox="0 0 118 128"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-24 drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)] sm:w-28"
        >
          {/* Boots */}
          <rect x="41" y="106" width="14" height="10" rx="4" fill="#1F2937" />
          <rect x="61" y="106" width="14" height="10" rx="4" fill="#1F2937" />
          {/* Body */}
          <rect x="34" y="62" width="48" height="46" rx="20" fill="#E11D48" />
          {/* White fur trim */}
          <rect x="33" y="99" width="50" height="8" rx="4" fill="#FFFFFF" />
          {/* Belt */}
          <rect x="34" y="83" width="48" height="6" fill="#1F2937" />
          <rect x="53" y="81.5" width="10" height="9" rx="2" stroke="#FBBF24" strokeWidth="2.2" fill="#374151" />
          {/* Head */}
          <circle cx="58" cy="44" r="16" fill="#FDE2C4" />
          {/* Rosy cheeks */}
          <circle cx="49" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.8" />
          <circle cx="67" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.8" />
          {/* Eyes */}
          <circle cx="52" cy="41" r="2" fill="#1F2937" />
          <circle cx="64" cy="41" r="2" fill="#1F2937" />
          {/* Beard */}
          <path d="M41 47 C41 64 75 64 75 47 C70 52 46 52 41 47Z" fill="#FFFFFF" />
          {/* Hat */}
          <path d="M41 36 C43 16 68 12 77 28 L75 36 Z" fill="#E11D48" />
          <circle cx="79" cy="29" r="5" fill="#FFFFFF" />
          <rect x="39" y="33" width="38" height="7" rx="3.5" fill="#FFFFFF" />

          {/* Left hand holding Gift Box */}
          <circle cx="24" cy="76" r="6" fill="#FFFFFF" />
          <rect x="6" y="64" width="22" height="20" rx="4" fill="#16A34A" />
          <rect x="4" y="61" width="26" height="6" rx="2" fill="#22C55E" />
          <path d="M17 61 V84 M6 73 H28" stroke="#FDE047" strokeWidth="2.4" />
          <circle cx="17" cy="60" r="3" fill="#FDE047" />

          {/* Right hand holding Pink Love Letter */}
          <circle cx="92" cy="76" r="6" fill="#FFFFFF" />
          <g transform="translate(82, 54) rotate(8)">
            <rect x="0" y="0" width="30" height="22" rx="4" fill="#FCE7F3" stroke="#F472B6" strokeWidth="1.8" />
            <path d="M1 2 L15 13 L29 2" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="12" r="3" fill="#E11D48" />
          </g>
        </svg>
      </div>

      {/* Cute Santa holding a Big Gift & Envelope (bottom-right, mirrored) */}
      <div
        className="animate-float-slow absolute right-2 bottom-4 z-10 hidden opacity-90 sm:right-6 sm:bottom-6 sm:block"
        style={{ animationDelay: '-2.2s' }}
      >
        <svg
          width="96"
          height="104"
          viewBox="0 0 118 128"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-20 drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
        >
          <rect x="41" y="106" width="14" height="10" rx="4" fill="#1F2937" />
          <rect x="61" y="106" width="14" height="10" rx="4" fill="#1F2937" />
          <rect x="34" y="62" width="48" height="46" rx="20" fill="#E11D48" />
          <rect x="33" y="99" width="50" height="8" rx="4" fill="#FFFFFF" />
          <rect x="34" y="83" width="48" height="6" fill="#1F2937" />
          <rect x="53" y="81.5" width="10" height="9" rx="2" stroke="#FBBF24" strokeWidth="2.2" fill="#374151" />
          <circle cx="58" cy="44" r="16" fill="#FDE2C4" />
          <circle cx="49" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.8" />
          <circle cx="67" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.8" />
          <circle cx="52" cy="41" r="2" fill="#1F2937" />
          <circle cx="64" cy="41" r="2" fill="#1F2937" />
          <path d="M41 47 C41 64 75 64 75 47 C70 52 46 52 41 47Z" fill="#FFFFFF" />
          <path d="M41 36 C43 16 68 12 77 28 L75 36 Z" fill="#E11D48" />
          <circle cx="79" cy="29" r="5" fill="#FFFFFF" />
          <rect x="39" y="33" width="38" height="7" rx="3.5" fill="#FFFFFF" />
          {/* Holding Pink Gift */}
          <circle cx="24" cy="76" r="6" fill="#FFFFFF" />
          <rect x="6" y="62" width="22" height="22" rx="4" fill="#EC4899" />
          <path d="M17 62 V84 M6 73 H28" stroke="#FDE68A" strokeWidth="2.4" />
          {/* Holding Letter */}
          <circle cx="92" cy="76" r="6" fill="#FFFFFF" />
          <g transform="translate(82, 54) rotate(8)">
            <rect x="0" y="0" width="30" height="22" rx="4" fill="#FFF1F2" stroke="#FB7185" strokeWidth="1.8" />
            <path d="M1 2 L15 13 L29 2" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="12" r="3" fill="#E11D48" />
          </g>
        </svg>
      </div>

      {/* Heavy Falling Snowflakes */}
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
            <svg viewBox="0 0 24 24" fill="none" className="h-full w-full text-white/95">
              <path
                d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <div className="h-full w-full rounded-full bg-white/90 blur-[0.4px] shadow-[0_0_8px_rgba(255,255,255,0.75)]" />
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
          fill="#170B16"
        />
      </svg>
    </div>
  );
}
