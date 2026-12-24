import { useMemo } from 'react';

export default function ChristmasEffects({ snowCount = 64 }) {
  const snowflakes = useMemo(() => {
    return Array.from({ length: snowCount }, (_, i) => {
      const left = ((i * 29 + 3) % 98) + 1;
      const size = 5 + ((i * 5) % 12);
      const duration = 7 + ((i * 3) % 8);
      const delay = -((i * 1.1) % 12);
      const swayX = (i % 2 === 0 ? 1 : -1) * (16 + ((i * 7) % 30));
      const opacity = 0.55 + ((i % 5) * 0.09);
      const isCrisp = i % 3 === 0;
      const isForeground = i % 5 === 0; // soft blurred bokeh snow in front of card
      return { id: i, left, size, duration, delay, swayX, opacity, isCrisp, isForeground };
    });
  }, [snowCount]);

  const fairyLights = useMemo(() => {
    const colors = ['#FDE68A', '#FDA4AF', '#A7F3D0', '#FCD34D', '#FBCFE8'];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 4 + i * 7.1,
      top: 6 + Math.sin(i * 0.9) * 8,
      color: colors[i % colors.length],
      dur: 2 + (i % 3) * 0.7,
      delay: (i * 0.35) % 2.5,
    }));
  }, []);

  return (
    <>
      {/* Background layer */}
      <div
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
        aria-hidden="true"
      >
        {/* Top Christmas Fairy Lights Garland */}
        <svg
          viewBox="0 0 1200 48"
          preserveAspectRatio="none"
          className="absolute top-0 right-0 left-0 h-10 w-full opacity-50"
        >
          <path
            d="M0 10 Q150 32 300 12 T600 12 T900 12 T1200 10"
            fill="none"
            stroke="#D4889E"
            strokeWidth="1.5"
          />
        </svg>
        {fairyLights.map((b) => (
          <div
            key={`bulb-${b.id}`}
            className="animate-twinkle absolute h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
            style={{
              left: `${b.left}%`,
              top: `${b.top}px`,
              backgroundColor: b.color,
              boxShadow: `0 0 12px 3px ${b.color}`,
              '--twinkle-dur': `${b.dur}s`,
              '--twinkle-delay': `${b.delay}s`,
            }}
          />
        ))}

        {/* Gliding Santa Claus & Reindeer Sleigh */}
        <div className="animate-santa absolute top-10 left-0 sm:top-12">
          <svg
            width="200"
            height="60"
            viewBox="0 0 200 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-36 opacity-90 drop-shadow-[0_4px_12px_rgba(244,114,182,0.35)] sm:w-48"
          >
            <path
              d="M4 40 Q32 35 58 42"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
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
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="52" y="21" width="10" height="9" rx="1.5" fill="#16A34A" />
            <path d="M57 21 V30 M52 25.5 H62" stroke="#FDE047" strokeWidth="1.4" />
            <rect x="61" y="23" width="9" height="7" rx="1.5" fill="#F472B6" />
            <circle cx="77" cy="24" r="6.5" fill="#E11D48" />
            <circle cx="78" cy="15" r="4.2" fill="#FDE2C4" />
            <path d="M75 17 Q78 22 82 17 Z" fill="#FFFFFF" />
            <path d="M73 13 L78 5 L83 13 Z" fill="#E11D48" />
            <circle cx="78" cy="5" r="1.8" fill="#FFFFFF" />
            <rect x="73" y="12.5" width="10" height="2" rx="1" fill="#FFFFFF" />
            <path d="M86 27 Q110 30 128 25" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.2" />
            <ellipse cx="138" cy="28" rx="10" ry="5.5" fill="#A16207" />
            <circle cx="149" cy="21" r="3.5" fill="#A16207" />
            <circle cx="153" cy="21" r="1.6" fill="#EF4444" />
            <path d="M148 17 L146 11 M146 14 L143 12 M150 17 L153 11" stroke="#D97706" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M132 32 L128 40 M136 33 L135 40 M142 32 L145 39 M145 31 L150 37" stroke="#854D0E" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Background Snowflakes */}
        {snowflakes
          .filter((f) => !f.isForeground)
          .map((f) => (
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
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full text-white drop-shadow-sm">
                  <path
                    d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <div className="h-full w-full rounded-full bg-white/95 blur-[0.5px] shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
              )}
            </div>
          ))}

        {/* Cute Santa holding Gift & Pink Letter */}
        <div className="animate-float-slow absolute bottom-3 left-2 z-10 opacity-95 sm:bottom-6 sm:left-6">
          <svg
            width="118"
            height="128"
            viewBox="0 0 118 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 drop-shadow-[0_8px_16px_rgba(190,75,115,0.22)] sm:w-28"
          >
            <rect x="41" y="106" width="14" height="10" rx="4" fill="#374151" />
            <rect x="61" y="106" width="14" height="10" rx="4" fill="#374151" />
            <rect x="34" y="62" width="48" height="46" rx="20" fill="#E11D48" />
            <rect x="33" y="99" width="50" height="8" rx="4" fill="#FFFFFF" />
            <rect x="34" y="83" width="48" height="6" fill="#374151" />
            <rect x="53" y="81.5" width="10" height="9" rx="2" stroke="#FBBF24" strokeWidth="2.2" fill="#4B5563" />
            <circle cx="58" cy="44" r="16" fill="#FDE2C4" />
            <circle cx="49" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.85" />
            <circle cx="67" cy="47" r="3" fill="#FDA4AF" fillOpacity="0.85" />
            <circle cx="52" cy="41" r="2" fill="#1F2937" />
            <circle cx="64" cy="41" r="2" fill="#1F2937" />
            <path d="M41 47 C41 64 75 64 75 47 C70 52 46 52 41 47Z" fill="#FFFFFF" />
            <path d="M41 36 C43 16 68 12 77 28 L75 36 Z" fill="#E11D48" />
            <circle cx="79" cy="29" r="5" fill="#FFFFFF" />
            <rect x="39" y="33" width="38" height="7" rx="3.5" fill="#FFFFFF" />
            {/* Gift Box */}
            <circle cx="24" cy="76" r="6" fill="#FFFFFF" />
            <rect x="6" y="64" width="22" height="20" rx="4" fill="#16A34A" />
            <rect x="4" y="61" width="26" height="6" rx="2" fill="#22C55E" />
            <path d="M17 61 V84 M6 73 H28" stroke="#FDE047" strokeWidth="2.4" />
            <circle cx="17" cy="60" r="3" fill="#FDE047" />
            {/* Pink Love Letter */}
            <circle cx="92" cy="76" r="6" fill="#FFFFFF" />
            <g transform="translate(82, 54) rotate(8)">
              <rect x="0" y="0" width="30" height="22" rx="4" fill="#FFF1F2" stroke="#F472B6" strokeWidth="1.8" />
              <path d="M1 2 L15 13 L29 2" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="15" cy="12" r="3" fill="#E11D48" />
            </g>
          </svg>
        </div>

        {/* Soft frosted snowy mist along the bottom */}
        <div className="absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-white/75 via-white/30 to-transparent blur-sm" />
      </div>

      {/* Soft blurred foreground bokeh snow drifting gently in front */}
      <div
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        aria-hidden="true"
      >
        {snowflakes
          .filter((f) => f.isForeground)
          .map((f) => (
            <div
              key={`fg-${f.id}`}
              className="animate-snow absolute -top-8 rounded-full bg-white/65 blur-[2.5px]"
              style={{
                left: `${f.left}%`,
                width: `${f.size + 6}px`,
                height: `${f.size + 6}px`,
                '--duration': `${f.duration + 2}s`,
                '--delay': `${f.delay}s`,
                '--sway-x': `${f.swayX}px`,
                '--snow-opacity': 0.55,
              }}
            />
          ))}
      </div>
    </>
  );
}
