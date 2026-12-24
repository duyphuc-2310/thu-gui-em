import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Snowflake, TreePine } from 'lucide-react';

const INNER_SNOW = [
  { left: '10%', size: 5, dur: '8.5s', delay: '-2s' },
  { left: '26%', size: 4, dur: '10.5s', delay: '-5s' },
  { left: '48%', size: 6, dur: '9s', delay: '-1s' },
  { left: '70%', size: 4, dur: '11s', delay: '-7s' },
  { left: '86%', size: 5, dur: '8s', delay: '-3.5s' },
];

export default function LetterReader({
  segments,
  currentIndex,
  onNext,
  onPrev,
}) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onNext, onPrev]);

  const total = segments.length;
  const isLast = currentIndex === total - 1;
  const progressPct = Math.round(((currentIndex + 1) / total) * 100);

  return (
    <section className="relative z-20 flex w-full max-w-xl flex-col items-center px-3 sm:px-4">
      {/* Progress bar & counter */}
      <div className="mb-3.5 flex w-full max-w-[240px] flex-col items-center gap-1.5 sm:mb-6 sm:max-w-sm sm:gap-2">
        <div className="font-sans-ui flex items-center gap-1.5 text-[11px] font-medium tracking-widest text-rose-500 sm:text-xs">
          <Snowflake className="h-3.5 w-3.5" />
          <span>
            {currentIndex + 1} / {total}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/65 ring-1 ring-pink-200/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main frosted pink Christmas letter card with inner snow */}
      <article
        onClick={onNext}
        className="relative flex min-h-[190px] w-full cursor-pointer touch-manipulation flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/85 bg-gradient-to-br from-white/75 via-[#FFF0F6]/72 to-[#FFE1EE]/78 px-5 py-7 shadow-[0_24px_65px_rgba(214,98,136,0.2)] ring-1 ring-pink-200/60 backdrop-blur-2xl transition duration-300 active:scale-[0.995] sm:min-h-[260px] sm:rounded-[2rem] sm:px-12 sm:py-14"
      >
        {/* Inner snow & soft frosted glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {INNER_SNOW.map((s, idx) => (
            <div
              key={idx}
              className="animate-snow absolute -top-4 rounded-full bg-white/90 blur-[0.4px] shadow-[0_0_6px_rgba(255,255,255,0.9)]"
              style={{
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--duration': s.dur,
                '--delay': s.delay,
                '--sway-x': '14px',
                '--snow-opacity': 0.75,
              }}
            />
          ))}
          <div className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-rose-200/40 blur-2xl" />
          <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-amber-100/45 blur-2xl" />
        </div>

        <div className="relative z-10 mb-4 flex justify-center text-rose-400 sm:mb-5">
          <TreePine className="h-5 w-5 stroke-[1.6]" />
        </div>

        <p
          key={currentIndex}
          className="animate-text-bloom relative z-10 text-center text-[1.02rem] leading-[1.82] font-normal tracking-[0.01em] break-words whitespace-pre-line text-[#4A2535] sm:text-[1.26rem] sm:leading-[2]"
        >
          {segments[currentIndex]}
        </p>

        <div className="relative z-10 mt-4 flex justify-center sm:mt-6">
          <span className="h-px w-14 bg-gradient-to-r from-transparent via-rose-300/80 to-transparent" />
        </div>
      </article>

      {/* Navigation controls */}
      <div className="mt-5 flex w-full max-w-[290px] items-center justify-center gap-3 sm:mt-7 sm:max-w-none">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="font-sans-ui inline-flex flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/85 bg-white/70 px-4 py-3 text-xs font-medium text-[#7A4B5E] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#4A2535] disabled:pointer-events-none disabled:opacity-35 sm:flex-none sm:py-2.5"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Quay lại</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="font-sans-ui inline-flex flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-6 py-3 text-xs font-medium text-white shadow-lg shadow-rose-300/55 transition hover:brightness-105 active:scale-[0.98] sm:flex-none sm:py-2.5"
        >
          <span>{isLast ? 'Đọc xong' : 'Đọc tiếp'}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="font-sans-ui mt-4 text-center text-[11px] text-[#8A5A6D] sm:text-xs">
        Chạm nhẹ vào tấm thiệp để đọc tiếp từng lời chúc
      </p>
    </section>
  );
}
