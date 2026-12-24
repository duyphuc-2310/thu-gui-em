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
      <div className="relative overflow-hidden rounded-3xl border border-pink-200/80 bg-gradient-to-br from-[#FFF2F7] via-[#FFE6F0] to-[#FFD8E8] p-6 text-center shadow-[0_25px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
        {/* Festive corner glows */}
        <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-rose-300/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-pink-300/40 blur-2xl" />

        <div className="animate-float-slow mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-pink-50 shadow-lg shadow-rose-900/25">
          <Gift className="h-8 w-8 stroke-[1.6]" />
        </div>

        <p className="font-sans-ui mb-1.5 text-[11px] font-semibold tracking-[0.2em] text-rose-600 uppercase">
          Merry Christmas
        </p>
        <h1 className="mb-2 text-2xl font-medium tracking-tight text-[#3D1D2B]">
          Thiệp Giáng Sinh gửi em
        </h1>
        <p className="font-sans-ui mb-7 text-sm leading-relaxed text-[#7A4B5E]">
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
            className="font-sans-ui w-full rounded-2xl border border-pink-200 bg-white/90 px-4 py-3.5 text-center text-base text-[#3D1D2B] placeholder-pink-300 transition outline-none select-text focus:border-rose-400 focus:ring-4 focus:ring-pink-200/70"
            required
          />

          <button
            type="submit"
            disabled={isUnlocking}
            className="font-sans-ui inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 px-5 py-3.5 text-sm font-medium text-white shadow-lg shadow-rose-900/25 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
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
