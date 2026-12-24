import { useState } from 'react';
import { Gift, LockOpen } from 'lucide-react';

export default function EnvelopeLock({ hint, onUnlock, error, isUnlocking }) {
  const [passcode, setPasscode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passcode.trim() || isUnlocking) return;
    onUnlock(passcode);
  };

  return (
    <section className="animate-fade-slide relative z-20 w-full max-w-md px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-3xl border border-amber-200/40 bg-[#FFFDF8]/92 p-6 text-center shadow-[0_25px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
        {/* Festive corner glows */}
        <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-red-200/45 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-amber-200/45 blur-2xl" />

        <div className="animate-float-slow mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-amber-100 shadow-lg shadow-red-900/25">
          <Gift className="h-8 w-8 stroke-[1.6]" />
        </div>

        <p className="font-sans-ui mb-1.5 text-[11px] font-semibold tracking-[0.2em] text-red-600 uppercase">
          Merry Christmas
        </p>
        <h1 className="mb-2 text-2xl font-medium tracking-tight text-[#2C201E]">
          Thiệp Giáng Sinh gửi em
        </h1>
        <p className="font-sans-ui mb-7 text-sm leading-relaxed text-[#6E5C58]">
          {hint || 'Nhập mật mã anh gửi để mở thiệp nhé'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5" autoComplete="off">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Nhập mật mã..."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            className="font-sans-ui w-full rounded-2xl border border-amber-200/90 bg-white px-4 py-3.5 text-center text-base text-[#2C201E] placeholder-stone-400 transition outline-none select-text focus:border-red-400 focus:ring-4 focus:ring-red-100"
            required
          />

          <button
            type="submit"
            disabled={isUnlocking}
            className="font-sans-ui inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#C82333] via-[#D9383A] to-[#B91C1C] px-5 py-3.5 text-sm font-medium text-amber-50 shadow-lg shadow-red-900/25 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
          >
            <LockOpen className="h-4 w-4" />
            <span>{isUnlocking ? 'Đang mở thiệp...' : 'Mở thiệp Giáng sinh'}</span>
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="font-sans-ui mt-4 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
