import { cn } from "@/lib/utils";
import { GAME_OBJECTS, type GameObject, type ObjectId } from "./game-logic";

interface GameSceneProps {
  collected: ObjectId[];
  awake: boolean;
  swayPx: number;
  swaySeconds: number;
  onCollect: (id: ObjectId) => void;
  onNoise: () => void;
}

function ObjectCard({
  object,
  collected,
  onCollect,
}: {
  object: GameObject;
  collected: boolean;
  onCollect: (id: ObjectId) => void;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onCollect(object.id);
      }}
      disabled={collected}
      aria-label={
        collected ? `${object.label} ya recogido` : `Recoger ${object.label}`
      }
      data-ocid={`juego.object.${object.id}`}
      style={{ left: `${object.left}%`, top: `${object.top}%` }}
      className={cn(
        "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition-smooth",
        collected
          ? "pointer-events-none scale-90 opacity-0"
          : "animate-collect-pop motion-reduce:animate-none",
      )}
    >
      <span
        className={cn(
          "flex size-[74px] items-center justify-center rounded-2xl border-2 border-accent/70 bg-card text-4xl shadow-tappable transition-smooth hover:-translate-y-1 hover:brightness-105 focus-ring sm:size-[86px] sm:text-5xl",
          !collected && "object-halo",
        )}
      >
        <span aria-hidden="true">{object.emoji}</span>
      </span>
      <span className="rounded-full bg-card/95 px-3 py-0.5 text-base font-bold text-foreground shadow-subtle sm:text-lg">
        {object.label}
      </span>
    </button>
  );
}

export function GameScene({
  collected,
  awake,
  swayPx,
  swaySeconds,
  onCollect,
  onNoise,
}: GameSceneProps) {
  return (
    <div
      data-ocid="juego.scene"
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border-4 border-accent/50 bg-secondary shadow-elevated"
    >
      <button
        type="button"
        onClick={onNoise}
        aria-label="Tocar la pantalla fuera de los objetos hace ruido"
        className="absolute inset-0 z-0 size-full cursor-default focus-ring"
      />
      <img
        src="/assets/images/hermano-dormido.jpg"
        alt="El hermano dormido en una banca de la iglesia, con la Biblia, la ofrenda y el celular sobre la banca"
        className={cn(
          "pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500",
          awake && "animate-shake-wake motion-reduce:animate-none",
        )}
        style={
          awake
            ? undefined
            : {
                animation: `sway ${swaySeconds}s ease-in-out infinite`,
                ["--sway" as string]: `${swayPx}px`,
              }
        }
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent"
      />

      {!awake && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] top-[16%] flex flex-col items-center gap-1 text-sleep-foreground"
        >
          <span className="animate-float-sleep font-display text-4xl font-bold motion-reduce:animate-none">
            Z
          </span>
          <span className="animate-float-sleep font-display text-3xl font-bold [animation-delay:0.6s] motion-reduce:animate-none">
            z
          </span>
          <span className="animate-float-sleep font-display text-2xl font-bold [animation-delay:1.2s] motion-reduce:animate-none">
            z
          </span>
        </div>
      )}

      {GAME_OBJECTS.map((object) => (
        <ObjectCard
          key={object.id}
          object={object}
          collected={collected.includes(object.id)}
          onCollect={onCollect}
        />
      ))}
    </div>
  );
}
