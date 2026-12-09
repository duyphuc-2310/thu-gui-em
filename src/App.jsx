import { useCallback, useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react';
import FallingPetals from './components/FallingPetals';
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

  // Gentle copy/context/visibility protections for the letter view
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
        setError('Không tải được nội dung bức thư.');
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
      // Finished reading: clear segments so it cannot be re-read
      setSegments([]);
      setCurrentIndex(0);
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
    <div className="relative min-h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#FFFDF9_0%,_#FFEFE9_42%,_#FCE2DF_100%)]">
      {/* Ambient drifting light orbs */}
      <div
        className="animate-orb-slow pointer-events-none fixed -top-24 -left-24 z-0 h-96 w-96 rounded-full bg-rose-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-orb-slow pointer-events-none fixed top-1/3 -right-24 z-0 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl"
        style={{ animationDelay: '-5s' }}
        aria-hidden="true"
      />
      <div
        className="animate-orb-slow pointer-events-none fixed -bottom-24 left-1/4 z-0 h-96 w-96 rounded-full bg-pink-200/30 blur-3xl"
        style={{ animationDelay: '-9s' }}
        aria-hidden="true"
      />

      <FallingPetals count={26} />

      {/* Privacy veil when tab loses focus */}
      {isBlurred && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFF9F5]/75 px-6 backdrop-blur-md">
          <p className="font-sans-ui text-center text-sm text-[#7D6B6B]">
            Bức thư đang tạm khép lại để giữ sự riêng tư...
          </p>
        </div>
      )}

      <main
        className={`relative z-20 flex min-h-dvh w-full items-center justify-center px-1 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] transition duration-300 sm:py-10 ${
          isBlurred ? 'blur-md' : ''
        }`}
      >
        {screen === 'lock' && (
          <EnvelopeLock
            hint="Gửi riêng em — nhập mật mã anh gửi để mở thư nhé"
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
          <section className="animate-fade-slide relative z-20 w-full max-w-md px-4">
            <div className="rounded-3xl border border-rose-100 bg-white/85 p-9 text-center shadow-[0_20px_50px_rgba(225,145,155,0.16)] backdrop-blur-md">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-400">
                <Flower2 className="h-6 w-6 stroke-[1.6]" />
              </div>
              <p className="mb-3 text-xl leading-relaxed text-[#3B2F2F]">
                Cảm ơn em đã đọc hết những dòng này.
              </p>
              <p className="font-sans-ui mb-7 text-sm leading-relaxed text-[#7D6B6B]">
                Nếu em có muốn gọi anh thì hãy gọi nhé, hay cần một khoảng lặng riêng anh đều tôn trọng.
              </p>
              <button
                type="button"
                onClick={handleExitToLock}
                className="font-sans-ui inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-400 to-[#E88D8D] px-6 py-2.5 text-xs font-medium text-white shadow-md shadow-rose-200/70 transition hover:brightness-105"
              >
                Khép lại bức thư
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
