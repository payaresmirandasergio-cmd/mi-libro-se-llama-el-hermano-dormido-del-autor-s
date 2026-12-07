import { useGameAudio } from "@/hooks/use-game-audio";
import { AMAZON_URL } from "@/lib/site-config";
import { useCallback, useEffect, useRef, useState } from "react";
import { GameHud } from "./GameHud";
import { GameOverlay } from "./GameOverlay";
import { GameScene } from "./GameScene";
import {
  type GameStatus,
  LEVEL_STORAGE_KEY,
  type ObjectId,
  TOTAL_OBJECTS,
  safeGapMs,
  swayPx,
  swaySeconds,
} from "./game-logic";

function readStoredLevel(): number {
  if (typeof window === "undefined") return 1;
  const raw = window.localStorage.getItem(LEVEL_STORAGE_KEY);
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export function GameBoard() {
  const [level, setLevel] = useState<number>(readStoredLevel);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [collected, setCollected] = useState<ObjectId[]>([]);
  const lastTapRef = useRef<number>(0);
  const audio = useGameAudio();
  const { startMusic, stopMusic, startSnore, stopSnore, stopAll } = audio;

  useEffect(() => {
    window.localStorage.setItem(LEVEL_STORAGE_KEY, String(level));
  }, [level]);

  useEffect(() => {
    if (status === "playing") {
      startMusic();
      startSnore();
    } else {
      stopMusic();
      stopSnore();
    }
  }, [status, startMusic, stopMusic, startSnore, stopSnore]);

  useEffect(() => {
    return () => stopAll();
  }, [stopAll]);

  const beginRound = useCallback(() => {
    setCollected([]);
    lastTapRef.current = 0;
    setStatus("playing");
  }, []);

  const handleCollect = useCallback(
    (id: ObjectId) => {
      if (status !== "playing") return;
      const now = Date.now();
      const gap = now - lastTapRef.current;
      if (lastTapRef.current !== 0 && gap < safeGapMs(level)) {
        audio.playLose();
        setStatus("lost");
        return;
      }
      lastTapRef.current = now;
      audio.playCollect();
      setCollected((current) => {
        if (current.includes(id)) return current;
        const next = [...current, id];
        if (next.length >= TOTAL_OBJECTS) {
          audio.playWin();
          setStatus("won");
        }
        return next;
      });
    },
    [status, level, audio],
  );

  const handleNoise = useCallback(() => {
    if (status !== "playing") return;
    audio.playLose();
    setStatus("lost");
  }, [status, audio]);

  const handleNextLevel = useCallback(() => {
    setLevel((current) => current + 1);
    beginRound();
  }, [beginRound]);

  const handleRestart = useCallback(() => {
    beginRound();
  }, [beginRound]);

  const handleTogglePause = useCallback(() => {
    setStatus((current) => {
      if (current === "playing") return "paused";
      if (current === "paused") return "playing";
      return current;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    audio.toggleMuted();
  }, [audio]);

  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      <GameHud
        level={level}
        collected={collected.length}
        total={TOTAL_OBJECTS}
        paused={status === "paused"}
        muted={audio.muted}
        onTogglePause={handleTogglePause}
        onRestart={handleRestart}
        onToggleMute={handleToggleMute}
      />

      <div className="relative">
        <GameScene
          collected={collected}
          awake={status === "lost"}
          swayPx={swayPx(level)}
          swaySeconds={swaySeconds(level)}
          onCollect={handleCollect}
          onNoise={handleNoise}
        />

        {status === "idle" && (
          <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[1.75rem] bg-foreground/40 p-6 backdrop-blur-[2px]">
            <button
              type="button"
              onClick={beginRound}
              data-ocid="juego.play_button"
              className="flex min-h-[72px] w-full max-w-[240px] items-center justify-center rounded-full bg-accent px-8 text-2xl font-bold text-accent-foreground shadow-tappable transition-smooth hover:-translate-y-0.5 focus-ring active:translate-y-0.5 active:shadow-none"
            >
              Jugar
            </button>
          </div>
        )}

        {(status === "won" || status === "lost" || status === "paused") && (
          <GameOverlay
            status={status}
            level={level}
            amazonUrl={AMAZON_URL}
            onNextLevel={handleNextLevel}
            onRetry={handleRestart}
            onResume={handleTogglePause}
          />
        )}
      </div>

      <p className="text-center text-base leading-relaxed text-muted-foreground">
        Toca la Biblia, la ofrenda y el celular con calma. Si tocas muy rápido o
        fuera de los objetos, ¡el hermano se despierta!
      </p>
    </div>
  );
}
