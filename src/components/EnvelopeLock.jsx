import { useState } from 'react';
import { Gift, LockOpen } from 'lucide-react';

const INNER_SNOW = [
  { left: '12%', size: 5, dur: '8s', delay: '-1s' },
  { left: '28%', size: 4, dur: '10s', delay: '-4s' },
  { left: '52%', size: 6, dur: '9s', delay: '-2s' },
  { left: '74%', size: 4, dur: '11s', delay: '-6s' },
  { left: '88%', size: 5, dur: '8.5s', delay: '-3s' },
];

export default function EnvelopeLock({ hint, onUnlock, error, isUnlocking }) {
  const [passcode, setPasscode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passcode.trim() || isUnlocking) return;
    onUnlock(passcode);
  };

  return (
    <section className="animate-fade-slide relative z-20 w-full max-w-md px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/85 bg-gradient-to-br from-white/75 via-[#FFF0F6]/72 to-[#FFE1EE]/78 p-6 text-center shadow-[0_24px_65px_rgba(214,98,136,0.2)] ring-1 ring-pink-200/60 backdrop-blur-2xl sm:p-10">
        {/* Soft frosted mist & inner snowflakes inside card */}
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
                '--sway-x': '12px',
                '--snow-opacity': 0.75,
              }}
            />
          ))}
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-rose-200/45 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-100/50 blur-2xl" />
        </div>

        <div className="animate-float-slow relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-lg shadow-rose-300/60">
          <Gift className="h-8 w-8 stroke-[1.6]" />
        </div>

        <p className="font-sans-ui relative z-10 mb-1.5 text-[11px] font-semibold tracking-[0.22em] text-rose-500 uppercase">
          Merry Christmas
        </p>
        <h1 className="relative z-10 mb-2 text-2xl font-medium tracking-tight text-[#4A2535]">
          Thiệp Giáng Sinh gửi em
        </h1>
        <p className="font-sans-ui relative z-10 mb-7 text-sm leading-relaxed text-[#85586A]">
          {hint || 'Nhập mật mã anh gửi để mở thiệp nhé'}
        </p>

        <form onSubmit={handleSubmit} className="relative z-10 space-y-3.5" autoComplete="off">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Nhập mật mã..."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            className="font-sans-ui w-full rounded-2xl border border-white/90 bg-white/85 px-4 py-3.5 text-center text-base text-[#4A2535] placeholder-pink-300 shadow-inner transition outline-none select-text focus:border-rose-300 focus:bg-white focus:ring-4 focus:ring-pink-200/60"
            required
          />

          <button
            type="submit"
            disabled={isUnlocking}
            className="font-sans-ui inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-5 py-3.5 text-sm font-medium text-white shadow-lg shadow-rose-300/55 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
          >
            <LockOpen className="h-4 w-4" />
            <span>{isUnlocking ? 'Đang mở thiệp...' : 'Mở thiệp Giáng sinh'}</span>
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="font-sans-ui relative z-10 mt-4 text-xs font-medium text-rose-600"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
