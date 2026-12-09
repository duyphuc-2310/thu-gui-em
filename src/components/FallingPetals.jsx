import { useMemo } from 'react';

const PETAL_COLORS = [
  '#FBB6CE', // soft sakura pink
  '#FDE2E4', // blush cream
  '#FAD2E1', // rose petal
  '#FDE4CF', // warm peach
  '#F9BEC7', // coral blossom
];

export default function FallingPetals({ count = 22 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const left = ((i * 37 + 11) % 98) + 1;
      const size = 12 + ((i * 7) % 12);
      const duration = 9 + ((i * 3) % 7);
      const delay = -((i * 1.7) % 12);
      const swayX = ((i % 2 === 0 ? 1 : -1) * (20 + ((i * 9) % 35)));
      const color = PETAL_COLORS[i % PETAL_COLORS.length];
      return { id: i, left, size, duration, delay, swayX, color };
    });
  }, [count]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="animate-petal absolute -top-8"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.15}px`,
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
            '--sway-x': `${p.swayX}px`,
          }}
        >
          <svg
            viewBox="0 0 24 28"
            fill="none"
            className="h-full w-full drop-shadow-sm"
          >
            <path
              d="M12 1C17.5 5 22 11.5 21 18.5C20 24 15.5 27 12 27C8.5 27 4 24 3 18.5C2 11.5 6.5 5 12 1Z"
              fill={p.color}
              fillOpacity="0.82"
            />
            <path
              d="M12 4C12.5 10 12.2 17 12 24"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
