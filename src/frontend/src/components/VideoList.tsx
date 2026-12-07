import { VIDEOS, type VideoItem } from "@/lib/site-config";
import { Play } from "lucide-react";
import { useState } from "react";

function VideoCard({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-subtle transition-smooth hover:shadow-elevated">
      <div className="relative aspect-video w-full bg-foreground/90">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproducir el video: ${video.title}`}
            className="group absolute inset-0 flex items-center justify-center focus-ring"
          >
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute inset-0 bg-foreground/25 transition-smooth group-hover:bg-foreground/15" />
            <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated animate-soft-pulse">
              <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="space-y-1 p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
          {video.title}
        </h3>
        <p className="text-base text-muted-foreground">{video.description}</p>
      </div>
    </article>
  );
}

export function VideoList() {
  if (VIDEOS.length === 0) {
    return (
      <div
        data-ocid="videos.empty_state"
        className="mx-auto max-w-xl rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-subtle"
      >
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
          <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-foreground">
          Pronto habrá videos aquí
        </h3>
        <p className="mt-2 text-lg text-muted-foreground">
          Muy pronto podrás ver entrevistas y mensajes del autor sobre el libro.
        </p>
      </div>
    );
  }

  return (
    <div
      data-ocid="videos.list"
      className="grid grid-cols-1 gap-6 md:grid-cols-2"
    >
      {VIDEOS.map((video, index) => (
        <div key={video.youtubeId} data-ocid={`videos.item.${index + 1}`}>
          <VideoCard video={video} />
        </div>
      ))}
    </div>
  );
}
