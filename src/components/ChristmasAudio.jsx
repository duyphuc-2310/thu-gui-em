import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'YF8FHAouvc0';

export default function ChristmasAudio({ shouldAutoPlay }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [ytReady, setYtReady] = useState(false);

  const playerRef = useRef(null);
  const ctxRef = useRef(null);
  const bellTimerRef = useRef(null);

  // Load YouTube IFrame API once
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      initPlayer();
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      initPlayer();
    };

    function initPlayer() {
      if (playerRef.current) return;
      playerRef.current = new window.YT.Player('yt-christmas-player', {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => setYtReady(true),
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else if (
              e.data === window.YT.PlayerState.PAUSED ||
              e.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
        },
      });
    }
  }, []);

  // Subtle snowfall hush & sleigh bells layered gently
  const startAmbientSnowAndBells = () => {
    if (ctxRef.current) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 1.5);
    masterGain.connect(ctx.destination);

    // Soft snowfall breeze
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.5;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const snowFilter = ctx.createBiquadFilter();
    snowFilter.type = 'lowpass';
    snowFilter.frequency.setValueAtTime(380, ctx.currentTime);

    const snowGain = ctx.createGain();
    snowGain.gain.setValueAtTime(0.1, ctx.currentTime);

    noiseSource.connect(snowFilter);
    snowFilter.connect(snowGain);
    snowGain.connect(masterGain);
    noiseSource.start();

    // Gentle Christmas sleigh bells
    const playBell = () => {
      if (!ctxRef.current || ctxRef.current.state === 'closed') return;
      const now = ctx.currentTime;
      [2637, 3136, 3520].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const offset = idx * 0.055;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.linearRampToValueAtTime(0.022, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.4);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.45);
      });
      bellTimerRef.current = setTimeout(playBell, 3200 + Math.random() * 2500);
    };
    bellTimerRef.current = setTimeout(playBell, 1200);
  };

  const stopAmbientSnowAndBells = () => {
    if (bellTimerRef.current) {
      clearTimeout(bellTimerRef.current);
      bellTimerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  };

  const startAllAudio = () => {
    if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      playerRef.current.setVolume(75);
      playerRef.current.playVideo();
    }
    startAmbientSnowAndBells();
    setIsPlaying(true);
  };

  const stopAllAudio = () => {
    if (playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
      playerRef.current.pauseVideo();
    }
    stopAmbientSnowAndBells();
    setIsPlaying(false);
  };

  useEffect(() => {
    if (shouldAutoPlay && !userMuted && ytReady && !isPlaying) {
      startAllAudio();
    }
  }, [shouldAutoPlay, userMuted, ytReady, isPlaying]);

  useEffect(() => {
    return () => stopAmbientSnowAndBells();
  }, []);

  const handleToggle = () => {
    if (isPlaying) {
      setUserMuted(true);
      stopAllAudio();
    } else {
      setUserMuted(false);
      startAllAudio();
    }
  };

  return (
    <>
      {/* Hidden off-screen YouTube player (kept 200x200 so iOS Safari allows audio) */}
      <div
        className="pointer-events-none fixed -left-[9999px] h-[200px] w-[200px] opacity-0"
        aria-hidden="true"
      >
        <div id="yt-christmas-player" />
      </div>

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'Tắt nhạc Giáng sinh' : 'Bật nhạc Giáng sinh'}
        className="font-sans-ui fixed top-3 right-3 z-40 inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3 py-1.5 text-[11px] font-medium text-[#7A4B5E] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#4A2535] sm:top-4 sm:right-4 sm:px-3.5 sm:py-2 sm:text-xs"
      >
        {isPlaying ? (
          <>
            <Music className="h-3.5 w-3.5 animate-pulse text-rose-500" />
            <span>Đang phát nhạc</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-rose-400" />
            <span>Bật nhạc Noel</span>
          </>
        )}
      </button>
    </>
  );
}
