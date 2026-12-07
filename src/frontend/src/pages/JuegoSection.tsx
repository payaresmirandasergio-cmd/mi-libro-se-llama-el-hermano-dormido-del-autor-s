import { GameBoard } from "@/components/game/GameBoard";

export function JuegoSection() {
  return (
    <section
      id="juego"
      data-ocid="juego.section"
      className="scroll-mt-24 bg-gradient-warm px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-md space-y-6">
        <div className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-accent-foreground">
            Juego
          </span>
          <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            NO DESPIERTES AL HERMANO DORMIDO
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Recoge la Biblia, la ofrenda y el celular sin hacer ruido.
          </p>
        </div>

        <GameBoard />
      </div>
    </section>
  );
}
