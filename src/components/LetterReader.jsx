import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Flower2, Sparkles } from 'lucide-react';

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
      <div className="mb-4 flex w-full max-w-xs flex-col items-center gap-2 sm:mb-6 sm:max-w-sm">
        <div className="font-sans-ui flex items-center gap-1.5 text-xs font-medium tracking-widest text-rose-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {currentIndex + 1} / {total}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/70 ring-1 ring-rose-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-300 via-pink-300 to-amber-300 transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main letter card */}
      <article
        onClick={onNext}
        className="relative flex min-h-[210px] w-full cursor-pointer touch-manipulation flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/78 px-5 py-9 shadow-[0_25px_70px_rgba(225,135,145,0.18)] ring-1 ring-rose-100/80 backdrop-blur-xl transition duration-300 active:scale-[0.995] sm:min-h-[250px] sm:rounded-[2rem] sm:px-12 sm:py-15"
      >
        {/* Subtle inner corner glow */}
        <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-rose-100/50 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-amber-100/50 blur-2xl" />

        <div className="mb-4 flex justify-center text-rose-300/80 sm:mb-5">
          <Flower2 className="h-5 w-5 stroke-[1.5]" />
        </div>

        <p
          key={currentIndex}
          className="animate-text-bloom relative z-10 text-center text-[1.06rem] leading-[1.88] font-normal tracking-[0.01em] break-words whitespace-pre-line text-[#3A2828] sm:text-[1.26rem] sm:leading-[2]"
        >
          {segments[currentIndex]}
        </p>

        <div className="mt-5 flex justify-center sm:mt-6">
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
        </div>
      </article>

      {/* Navigation controls */}
      <div className="mt-6 flex w-full max-w-xs items-center justify-center gap-3 sm:mt-7 sm:max-w-none">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="font-sans-ui inline-flex flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-4 py-3 text-xs font-medium text-[#7D6B6B] shadow-sm backdrop-blur-sm transition hover:border-rose-200 hover:bg-white hover:text-[#3B2F2F] disabled:pointer-events-none disabled:opacity-35 sm:flex-none sm:py-2.5"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Quay lại</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="font-sans-ui inline-flex flex-1 touch-manipulation items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-400 via-[#EB8A90] to-[#F09D8C] px-6 py-3 text-xs font-medium text-white shadow-md shadow-rose-200/80 transition hover:brightness-105 active:scale-[0.98] sm:flex-none sm:py-2.5"
        >
          <span>{isLast ? 'Đọc xong' : 'Đọc tiếp'}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="font-sans-ui mt-4 text-center text-[11px] text-[#9C8686] sm:text-xs">
        Chạm nhẹ vào trang thư để đọc tiếp từng đoạn
      </p>
    </section>
  );
}
