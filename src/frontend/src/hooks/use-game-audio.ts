import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Sonidos del juego generados con la Web Audio API.
 * No usa archivos externos: todo se sintetiza en el navegador.
 * Si el navegador bloquea el audio, el juego sigue funcionando en silencio.
 */

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as Window & {
    webkitAudioContext?: AudioContextCtor;
  };
  return window.AudioContext ?? w.webkitAudioContext ?? null;
}

export function useGameAudio() {
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const snoreTimerRef = useRef<number | null>(null);
  const mutedRef = useRef(false);

  useEffect(() => {
    mutedRef.current = muted;
    const master = masterRef.current;
    if (master && ctxRef.current) {
      master.gain.setTargetAtTime(
        muted ? 0 : 0.9,
        ctxRef.current.currentTime,
        0.05,
      );
    }
  }, [muted]);

  const ensureContext = useCallback((): AudioContext | null => {
    if (ctxRef.current) {
      if (ctxRef.current.state === "suspended") {
        void ctxRef.current.resume();
      }
      return ctxRef.current;
    }
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = mutedRef.current ? 0 : 0.9;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
      return ctx;
    } catch {
      return null;
    }
  }, []);

  const tone = useCallback(
    (
      ctx: AudioContext,
      freq: number,
      start: number,
      duration: number,
      type: OscillatorType,
      peak: number,
    ) => {
      const master = masterRef.current;
      if (!master) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(master);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    },
    [],
  );

  const playCollect = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    tone(ctx, 660, now, 0.16, "sine", 0.22);
    tone(ctx, 990, now + 0.09, 0.2, "sine", 0.18);
  }, [ensureContext, tone]);

  const playLose = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    tone(ctx, 320, now, 0.22, "triangle", 0.24);
    tone(ctx, 240, now + 0.16, 0.28, "triangle", 0.22);
    tone(ctx, 160, now + 0.34, 0.4, "sawtooth", 0.16);
  }, [ensureContext, tone]);

  const playWin = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, index) => {
      tone(ctx, freq, now + index * 0.12, 0.3, "sine", 0.2);
    });
  }, [ensureContext, tone]);

  const playTap = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    tone(ctx, 440, ctx.currentTime, 0.08, "square", 0.08);
  }, [ensureContext, tone]);

  const stopMusic = useCallback(() => {
    if (musicTimerRef.current !== null) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
  }, []);

  const startMusic = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    stopMusic();
    const melody = [392, 440, 523.25, 440, 392, 349.23, 392, 523.25];
    let step = 0;
    const playStep = () => {
      const master = masterRef.current;
      if (!master) return;
      const now = ctx.currentTime;
      const freq = melody[step % melody.length];
      tone(ctx, freq, now, 0.9, "sine", 0.05);
      tone(ctx, freq / 2, now, 1.1, "triangle", 0.03);
      step += 1;
    };
    playStep();
    musicTimerRef.current = window.setInterval(playStep, 900);
  }, [ensureContext, stopMusic, tone]);

  const stopSnore = useCallback(() => {
    if (snoreTimerRef.current !== null) {
      window.clearInterval(snoreTimerRef.current);
      snoreTimerRef.current = null;
    }
  }, []);

  const startSnore = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    stopSnore();
    const snore = () => {
      const master = masterRef.current;
      if (!master) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(95, now);
      osc.frequency.linearRampToValueAtTime(70, now + 0.7);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 1.2);
    };
    snore();
    snoreTimerRef.current = window.setInterval(snore, 2600);
  }, [ensureContext, stopSnore]);

  const stopAll = useCallback(() => {
    stopMusic();
    stopSnore();
  }, [stopMusic, stopSnore]);

  useEffect(() => {
    return () => {
      stopMusic();
      stopSnore();
      const ctx = ctxRef.current;
      if (ctx) {
        void ctx.close();
      }
      ctxRef.current = null;
      masterRef.current = null;
    };
  }, [stopMusic, stopSnore]);

  return {
    muted,
    toggleMuted: () => setMuted((value) => !value),
    playCollect,
    playLose,
    playWin,
    playTap,
    startMusic,
    stopMusic,
    startSnore,
    stopSnore,
    stopAll,
  };
}
