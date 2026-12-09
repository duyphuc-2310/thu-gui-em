import { useState } from 'react';
import { Flower2, LockOpen } from 'lucide-react';

export default function EnvelopeLock({ hint, onUnlock, error, isUnlocking }) {
  const [passcode, setPasscode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passcode.trim() || isUnlocking) return;
    onUnlock(passcode);
  };

  return (
    <section className="animate-fade-slide relative z-20 w-full max-w-md px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-3xl border border-rose-100 bg-white/85 p-6 text-center shadow-[0_20px_50px_rgba(225,145,155,0.16)] backdrop-blur-md sm:p-10">
        {/* Decorative top corner blossom */}
        <div className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full bg-rose-100/60 blur-xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-amber-100/60 blur-xl" />

        <div className="animate-float-slow mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-amber-50 text-rose-400 shadow-inner">
          <Flower2 className="h-8 w-8 stroke-[1.6]" />
        </div>

        <h1 className="mb-2 text-2xl font-medium tracking-tight text-[#3B2F2F]">
          Gửi riêng em
        </h1>
        <p className="font-sans-ui mb-7 text-sm leading-relaxed text-[#7D6B6B]">
          {hint || 'Nhập mật mã nhỏ để mở bức thư này nhé'}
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
            className="font-sans-ui w-full rounded-2xl border border-rose-200/80 bg-[#FFFDFB] px-4 py-3.5 text-center text-base text-[#3B2F2F] placeholder-rose-300 transition outline-none select-text focus:border-rose-400 focus:ring-4 focus:ring-rose-100"
            required
          />

          <button
            type="submit"
            disabled={isUnlocking}
            className="font-sans-ui inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-400 to-[#E88D8D] px-5 py-3.5 text-sm font-medium text-white shadow-md shadow-rose-200/70 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
          >
            <LockOpen className="h-4 w-4" />
            <span>{isUnlocking ? 'Đang mở thư...' : 'Mở phong thư'}</span>
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="font-sans-ui mt-4 text-xs font-medium text-rose-500"
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
