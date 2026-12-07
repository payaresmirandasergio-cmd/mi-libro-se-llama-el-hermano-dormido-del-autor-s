import { AMAZON_URL, BOOK } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function BookCover() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[300px] motion-safe:animate-fade-up sm:max-w-[340px]">
      <div className="rounded-[1.75rem] bg-gradient-primary p-3 shadow-book-cover sm:p-4">
        <div className="overflow-hidden rounded-[1.25rem] bg-card">
          {failed ? (
            <div
              data-ocid="portada.cover_placeholder"
              className="flex aspect-[2/3] flex-col items-center justify-center gap-4 bg-secondary p-6 text-center"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-primary">
                {BOOK.author}
              </span>
              <span className="font-display text-2xl font-semibold leading-tight text-foreground">
                {BOOK.title}
              </span>
              <span className="text-sm text-muted-foreground">
                Portada del libro
              </span>
            </div>
          ) : (
            <img
              src={BOOK.coverImage}
              alt={`Portada del libro «${BOOK.title}» de ${BOOK.author}`}
              width={800}
              height={1200}
              className="aspect-[2/3] w-full object-cover"
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function AmazonButton() {
  const hasLink = AMAZON_URL.trim().length > 0;

  if (!hasLink) {
    return (
      <div className="w-full space-y-3">
        <button
          type="button"
          disabled
          data-ocid="portada.amazon_button"
          aria-describedby="amazon-pronto"
          className={cn(
            "flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-primary px-6 text-lg font-bold uppercase tracking-wide text-primary-foreground opacity-60",
          )}
        >
          <ShoppingCart className="size-6" aria-hidden="true" />
          Comprar en Amazon
        </button>
        <p
          id="amazon-pronto"
          data-ocid="portada.amazon_notice"
          className="rounded-2xl border border-accent/50 bg-secondary px-4 py-3 text-center text-base font-medium text-secondary-foreground"
        >
          El enlace de compra estará disponible pronto.
        </p>
      </div>
    );
  }

  return (
    <a
      href={AMAZON_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="portada.amazon_button"
      className="focus-ring relative z-10 flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-primary px-6 text-lg font-bold uppercase tracking-wide text-primary-foreground shadow-subtle transition-smooth hover:bg-primary/90 hover:shadow-elevated"
    >
      <ShoppingCart className="pointer-events-none size-6" aria-hidden="true" />
      <span className="pointer-events-none">Comprar en Amazon</span>
    </a>
  );
}
