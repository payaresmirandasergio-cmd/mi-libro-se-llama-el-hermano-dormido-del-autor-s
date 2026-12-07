import { VideoList } from "@/components/VideoList";

export function VideosSection() {
  return (
    <section
      id="videos"
      data-ocid="videos.section"
      className="scroll-mt-24 border-y border-border bg-muted/50 px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-secondary-foreground">
            Videos
          </span>
          <h2 className="text-balance font-display text-3xl font-semibold text-foreground md:text-4xl">
            Videos y entrevistas
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            Conversaciones sobre el libro y mensajes de motivación del autor.
          </p>
        </div>

        <VideoList />
      </div>
    </section>
  );
}
