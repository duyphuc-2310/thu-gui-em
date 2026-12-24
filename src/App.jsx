import { useCallback, useEffect, useState } from 'react';
import { TreePine } from 'lucide-react';
import ChristmasEffects from './components/ChristmasEffects';
import ChristmasAudio from './components/ChristmasAudio';
import EnvelopeLock from './components/EnvelopeLock';
import LetterReader from './components/LetterReader';
import AdminPage from './components/AdminPage';

export default function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin');

  const [screen, setScreen] = useState('lock'); // 'lock' | 'reader' | 'ending'
  const [segments, setSegments] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);

  // Gentle copy/context/visibility protections for the card view
  useEffect(() => {
    if (isAdminRoute) return;

    const preventDefault = (e) => e.preventDefault();
    const preventKeys = (e) => {
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'p', 's', 'u'].includes(key)) {
        e.preventDefault();
      }
    };
    const handleVisibility = () => setIsBlurred(document.hidden);
    const handleBlur = () => setIsBlurred(true);
    const handleFocus = () => {
      if (!document.hidden) setIsBlurred(false);
    };

    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('copy', preventDefault);
    document.addEventListener('cut', preventDefault);
    document.addEventListener('keydown', preventKeys);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      document.removeEventListener('contextmenu', preventDefault);
      document.removeEventListener('copy', preventDefault);
      document.removeEventListener('cut', preventDefault);
      document.removeEventListener('keydown', preventKeys);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, [isAdminRoute]);

  const handleUnlock = async (passcode) => {
    setError('');
    setIsUnlocking(true);
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: passcode.trim() }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Hình như chưa đúng mật mã rồi, em thử lại nhé.');
        return;
      }

      if (!Array.isArray(data.segments) || data.segments.length === 0) {
        setError('Không tải được nội dung tấm thiệp.');
        return;
      }

      setSegments(data.segments);
      setCurrentIndex(0);
      setScreen('reader');
    } catch {
      setError('Không kết nối được máy chủ. Em thử lại sau một chút nhé.');
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleNext = useCallback(() => {
    if (currentIndex < segments.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setScreen('ending');
    }
  }, [currentIndex, segments.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleExitToLock = () => {
    setSegments([]);
    setCurrentIndex(0);
    setError('');
    setScreen('lock');
  };

  if (isAdminRoute) {
    return <AdminPage />;
  }

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_#FFF9FB_0%,_#FFE0EC_40%,_#FBC2D9_78%,_#F5A9C8_100%)]">
      {/* Richer pastel Christmas & aurora bokeh orbs */}
      <div
        className="animate-orb-slow pointer-events-none fixed -top-24 -left-24 z-0 h-96 w-96 rounded-full bg-white/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-orb-slow pointer-events-none fixed top-1/4 -right-24 z-0 h-96 w-96 rounded-full bg-rose-300/45 blur-3xl"
        style={{ animationDelay: '-5s' }}
        aria-hidden="true"
      />
      <div
        className="animate-orb-slow pointer-events-none fixed -bottom-24 left-1/4 z-0 h-96 w-96 rounded-full bg-amber-200/45 blur-3xl"
        style={{ animationDelay: '-9s' }}
        aria-hidden="true"
      />
      <div
        className="animate-orb-slow pointer-events-none fixed top-1/2 left-1/3 z-0 h-72 w-72 rounded-full bg-fuchsia-200/35 blur-3xl"
        style={{ animationDelay: '-3s' }}
        aria-hidden="true"
      />

      <ChristmasEffects snowCount={105} />
      <ChristmasAudio shouldAutoPlay={screen === 'reader'} />

      {/* Privacy veil when tab loses focus */}
      {isBlurred && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFF5F8]/80 px-6 backdrop-blur-md">
          <p className="font-sans-ui text-center text-sm text-[#7A4B5E]">
            Tấm thiệp đang tạm khép lại để giữ sự riêng tư...
          </p>
        </div>
      )}

      <main
        className={`relative z-20 flex min-h-dvh w-full items-center justify-center px-1 pt-12 pb-[max(4.5rem,env(safe-area-inset-bottom))] transition duration-300 sm:py-10 ${
          isBlurred ? 'blur-md' : ''
        }`}
      >
        {screen === 'lock' && (
          <EnvelopeLock
            hint="Nhập mật mã anh gửi để mở thiệp Giáng sinh nhé"
            onUnlock={handleUnlock}
            error={error}
            isUnlocking={isUnlocking}
          />
        )}

        {screen === 'reader' && (
          <LetterReader
            segments={segments}
            currentIndex={currentIndex}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}

        {screen === 'ending' && (
          <section className="animate-fade-slide relative z-20 w-full max-w-md px-3 sm:px-4">
            <div className="rounded-[2rem] border border-white/85 bg-gradient-to-br from-white/75 via-[#FFF0F6]/72 to-[#FFE1EE]/78 p-7 text-center shadow-[0_24px_65px_rgba(214,98,136,0.2)] ring-1 ring-pink-200/60 backdrop-blur-2xl sm:p-9">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100/80 text-rose-500">
                <TreePine className="h-6 w-6 stroke-[1.6]" />
              </div>
              <p className="mb-3 text-xl leading-relaxed text-[#4A2535]">
                Giáng sinh an lành và thật ấm áp nhé, người thương của anh.
              </p>
              <p className="font-sans-ui mb-7 text-sm leading-relaxed text-[#85586A]">
                Còn món quà nhỏ sẽ sớm theo sau đến tay em nha.
              </p>
              <div className="mx-auto flex w-full max-w-[270px] flex-col gap-2.5 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex(0);
                    setScreen('reader');
                  }}
                  className="font-sans-ui inline-flex w-full touch-manipulation items-center justify-center rounded-full border border-pink-200 bg-white/80 px-5 py-3 text-xs font-medium text-[#7A4B5E] transition hover:bg-white hover:text-[#4A2535] sm:w-auto sm:py-2.5"
                >
                  Đọc lại từ đầu
                </button>
                <button
                  type="button"
                  onClick={handleExitToLock}
                  className="font-sans-ui inline-flex w-full touch-manipulation items-center justify-center rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-6 py-3 text-xs font-medium text-white shadow-lg shadow-rose-300/55 transition hover:brightness-105 sm:w-auto sm:py-2.5"
                >
                  Khép lại tấm thiệp
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
