import { cn } from "@/lib/utils";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";

interface GameHudProps {
  level: number;
  collected: number;
  total: number;
  paused: boolean;
  muted: boolean;
  onTogglePause: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
}

function HudButton({
  label,
  onClick,
  children,
  tone,
  ocid,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  tone: "primary" | "accent";
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-ocid={ocid}
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-tappable transition-smooth hover:-translate-y-0.5 hover:brightness-105 focus-ring active:translate-y-0.5 active:shadow-none sm:size-16",
        tone === "primary" ? "bg-primary" : "bg-accent text-accent-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function GameHud({
  level,
  collected,
  total,
  paused,
  muted,
  onTogglePause,
  onRestart,
  onToggleMute,
}: GameHudProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <HudButton
          label={paused ? "Continuar el juego" : "Pausar el juego"}
          onClick={onTogglePause}
          tone="primary"
          ocid="juego.pause_button"
        >
          {paused ? (
            <Play className="size-7" aria-hidden="true" />
          ) : (
            <Pause className="size-7" aria-hidden="true" />
          )}
        </HudButton>

        <div
          data-ocid="juego.level_badge"
          className="flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-accent px-6 text-xl font-bold text-accent-foreground shadow-subtle sm:text-2xl"
        >
          Nivel {level}
        </div>

        <HudButton
          label={muted ? "Activar el sonido" : "Silenciar el sonido"}
          onClick={onToggleMute}
          tone="accent"
          ocid="juego.mute_button"
        >
          {muted ? (
            <VolumeX className="size-7" aria-hidden="true" />
          ) : (
            <Volume2 className="size-7" aria-hidden="true" />
          )}
        </HudButton>
      </div>

      <div
        data-ocid="juego.progress"
        className="flex items-center justify-between gap-3 rounded-full border border-success/40 bg-success/15 px-5 py-3"
      >
        <p className="text-lg font-bold text-foreground sm:text-xl">
          Objetos recogidos: {collected} de {total}
        </p>
        <div className="flex items-center gap-2" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => `dot-${index}`).map(
            (dotId, index) => (
              <span
                key={dotId}
                className={cn(
                  "size-4 rounded-full border-2 transition-smooth sm:size-5",
                  index < collected
                    ? "border-success bg-success"
                    : "border-success/50 bg-card",
                )}
              />
            ),
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        data-ocid="juego.restart_button"
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-primary/30 bg-card px-6 text-lg font-bold text-primary transition-smooth hover:border-primary/60 hover:bg-secondary focus-ring"
      >
        <RotateCcw className="size-5" aria-hidden="true" />
        Reiniciar
      </button>
    </div>
  );
}
