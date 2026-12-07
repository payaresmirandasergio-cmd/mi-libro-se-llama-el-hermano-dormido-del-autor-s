import { AmazonButton, BookCover } from "@/components/BookCover";
import { BOOK } from "@/lib/site-config";

export function PortadaSection() {
  return (
    <section
      id="portada"
      data-ocid="portada.section"
      className="scroll-mt-24 bg-background px-6 py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center space-y-8 text-center">
        <BookCover />

        <div className="space-y-4">
          <h1 className="text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {BOOK.title}
          </h1>
          <p className="text-lg font-bold uppercase tracking-widest text-primary sm:text-xl">
            {BOOK.author}
          </p>
          <p className="text-base font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {BOOK.country}
          </p>
        </div>

        <div className="w-full max-w-md pt-2">
          <AmazonButton />
        </div>
      </div>
    </section>
  );
}
