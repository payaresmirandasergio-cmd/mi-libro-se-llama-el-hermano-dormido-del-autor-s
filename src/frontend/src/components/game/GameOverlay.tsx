import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";

interface GameOverlayProps {
  status: "won" | "lost" | "paused";
  level: number;
  amazonUrl: string;
  onNextLevel: () => void;
  onRetry: () => void;
  onResume: () => void;
}

function OverlayShell({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "win" | "lose" | "pause";
}) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-[2px]">
      <div
        className={cn(
          "w-full max-w-sm rounded-[1.75rem] border-4 p-6 text-center shadow-elevated",
          tone === "win" && "border-success/60 bg-card",
          tone === "lose" && "border-destructive/50 bg-card",
          tone === "pause" && "border-accent/60 bg-card",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function GameOverlay({
  status,
  level,
  amazonUrl,
  onNextLevel,
  onRetry,
  onResume,
}: GameOverlayProps) {
  if (status === "paused") {
    return (
      <OverlayShell tone="pause">
        <p className="font-display text-3xl font-semibold text-foreground">
          Juego en pausa
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          Tómate tu tiempo. El hermano sigue dormido.
        </p>
        <button
          type="button"
          onClick={onResume}
          data-ocid="juego.resume_button"
          className="mt-6 flex min-h-[60px] w-full items-center justify-center rounded-full bg-primary px-6 text-xl font-bold text-primary-foreground shadow-tappable transition-smooth hover:-translate-y-0.5 focus-ring active:translate-y-0.5 active:shadow-none"
        >
          Continuar
        </button>
      </OverlayShell>
    );
  }

  if (status === "lost") {
    return (
      <OverlayShell tone="lose">
        <p
          data-ocid="juego.lose_state"
          className="font-display text-4xl font-semibold text-destructive"
        >
          ¡Lo despertaste!
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          El hermano abrió los ojos. Inténtalo otra vez, con calma.
        </p>
        <button
          type="button"
          onClick={onRetry}
          data-ocid="juego.retry_button"
          className="mt-6 flex min-h-[60px] w-full items-center justify-center rounded-full bg-primary px-6 text-xl font-bold text-primary-foreground shadow-tappable transition-smooth hover:-translate-y-0.5 focus-ring active:translate-y-0.5 active:shadow-none"
        >
          Intentar de nuevo
        </button>
      </OverlayShell>
    );
  }

  const hasLink = amazonUrl.trim().length > 0;

  return (
    <OverlayShell tone="win">
      <p
        data-ocid="juego.win_state"
        className="font-display text-4xl font-semibold text-success"
      >
        ¡Ganaste!
      </p>
      <p className="mt-2 text-lg text-muted-foreground">
        Recogiste todo sin despertarlo. ¡Nivel {level} superado!
      </p>

      <button
        type="button"
        onClick={onNextLevel}
        data-ocid="juego.next_level_button"
        className="mt-6 flex min-h-[60px] w-full items-center justify-center rounded-full bg-accent px-6 text-xl font-bold text-accent-foreground shadow-tappable transition-smooth hover:-translate-y-0.5 focus-ring active:translate-y-0.5 active:shadow-none"
      >
        Siguiente nivel
      </button>

      {hasLink ? (
        <a
          href={amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="juego.amazon_button"
          className="relative z-10 mt-3 flex min-h-[60px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground shadow-subtle transition-colors hover:bg-primary/90 focus-ring"
        >
          <ShoppingCart
            className="pointer-events-none size-5 shrink-0"
            aria-hidden="true"
          />
          Compra mi libro EL HERMANO DORMIDO en Amazon
        </a>
      ) : (
        <div className="mt-3 space-y-2">
          <button
            type="button"
            disabled
            data-ocid="juego.amazon_button"
            aria-describedby="juego-amazon-pronto"
            className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground opacity-60"
          >
            <ShoppingCart className="size-5 shrink-0" aria-hidden="true" />
            Compra mi libro EL HERMANO DORMIDO en Amazon
          </button>
          <p
            id="juego-amazon-pronto"
            data-ocid="juego.amazon_notice"
            className="rounded-2xl border border-accent/50 bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
          >
            El enlace de compra estará disponible pronto.
          </p>
        </div>
      )}
    </OverlayShell>
  );
}
