import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Gentle "Silent Night" inspired music-box notes (Hz)
const MELODY_NOTES = [
  { freq: 392.0, dur: 0.9 }, // G4
  { freq: 440.0, dur: 0.45 }, // A4
  { freq: 392.0, dur: 0.7 }, // G4
  { freq: 329.63, dur: 1.4 }, // E4
  { freq: 392.0, dur: 0.9 }, // G4
  { freq: 440.0, dur: 0.45 }, // A4
  { freq: 392.0, dur: 0.7 }, // G4
  { freq: 329.63, dur: 1.4 }, // E4
  { freq: 587.33, dur: 1.0 }, // D5
  { freq: 587.33, dur: 0.6 }, // D5
  { freq: 493.88, dur: 1.4 }, // B4
  { freq: 523.25, dur: 1.0 }, // C5
  { freq: 523.25, dur: 0.6 }, // C5
  { freq: 392.0, dur: 1.4 }, // G4
];

export default function ChristmasAudio({ shouldAutoPlay }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const bellTimerRef = useRef(null);
  const noteIndexRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (bellTimerRef.current) {
      clearTimeout(bellTimerRef.current);
      bellTimerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
      masterGainRef.current = null;
    }
    setIsPlaying(false);
  };

  const startAudio = async () => {
    if (ctxRef.current) {
      if (ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume().catch(() => {});
      }
      setIsPlaying(true);
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 1.8);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // 1. Soft snowfall / gentle winter breeze (filtered brown-ish noise)
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.8;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const snowFilter = ctx.createBiquadFilter();
    snowFilter.type = 'lowpass';
    snowFilter.frequency.setValueAtTime(420, ctx.currentTime);

    const snowGain = ctx.createGain();
    snowGain.gain.setValueAtTime(0.14, ctx.currentTime);

    noiseSource.connect(snowFilter);
    snowFilter.connect(snowGain);
    snowGain.connect(masterGain);
    noiseSource.start();

    // 2. Gentle Christmas music-box chimes loop
    const playNextNote = () => {
      if (!ctxRef.current || ctxRef.current.state === 'closed') return;
      const now = ctx.currentTime;
      const note = MELODY_NOTES[noteIndexRef.current % MELODY_NOTES.length];
      noteIndexRef.current += 1;

      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(note.freq * 2, now);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.08, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.16, now + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + note.dur + 0.7);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + note.dur + 0.75);
      overtone.stop(now + note.dur + 0.75);

      timerRef.current = setTimeout(playNextNote, note.dur * 1000);
    };

    // 3. Soft Christmas sleigh-bell chimes (ting-ting)
    const playSleighBell = () => {
      if (!ctxRef.current || ctxRef.current.state === 'closed') return;
      const now = ctx.currentTime;
      const bellFreqs = [2637, 3136, 3520]; // E7, G7, A7 soft jingle harmonics

      bellFreqs.forEach((freq, idx) => {
        const bellOsc = ctx.createOscillator();
        const bellGain = ctx.createGain();
        const offset = idx * 0.055;

        bellOsc.type = 'sine';
        bellOsc.frequency.setValueAtTime(freq, now + offset);

        bellGain.gain.setValueAtTime(0.0001, now + offset);
        bellGain.gain.linearRampToValueAtTime(0.032, now + offset + 0.015);
        bellGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.45);

        bellOsc.connect(bellGain);
        bellGain.connect(masterGain);
        bellOsc.start(now + offset);
        bellOsc.stop(now + offset + 0.5);
      });

      const nextDelay = 2800 + Math.random() * 2200;
      bellTimerRef.current = setTimeout(playSleighBell, nextDelay);
    };

    playNextNote();
    bellTimerRef.current = setTimeout(playSleighBell, 900);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (shouldAutoPlay && !userMuted && !isPlaying) {
      startAudio();
    }
  }, [shouldAutoPlay, userMuted, isPlaying]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const handleToggle = () => {
    if (isPlaying) {
      setUserMuted(true);
      stopAudio();
    } else {
      setUserMuted(false);
      startAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? 'Tắt âm thanh Giáng sinh' : 'Bật âm thanh Giáng sinh'}
      className="font-sans-ui fixed top-4 right-4 z-40 inline-flex touch-manipulation items-center gap-1.5 rounded-full border border-white/85 bg-white/70 px-3.5 py-2 text-xs font-medium text-[#7A4B5E] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#4A2535]"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-rose-500" />
          <span>Nhạc Noel</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-rose-400" />
          <span>Bật âm thanh</span>
        </>
      )}
    </button>
  );
}
