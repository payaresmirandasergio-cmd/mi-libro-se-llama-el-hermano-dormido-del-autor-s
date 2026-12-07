import { ShareButton, WhatsAppButton } from "@/components/ContactActions";

export function ContactoSection() {
  return (
    <section
      id="contacto"
      data-ocid="contacto.section"
      className="scroll-mt-24 bg-background px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-secondary-foreground">
            Contacto
          </span>
          <h2 className="text-balance font-display text-3xl font-semibold text-foreground md:text-4xl">
            Hablemos
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            ¿Quieres saber más del libro o invitar al autor a un encuentro?
            Escríbenos con gusto te responderemos.
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col gap-4">
          <WhatsAppButton />
          <ShareButton />
        </div>
      </div>
    </section>
  );
}
