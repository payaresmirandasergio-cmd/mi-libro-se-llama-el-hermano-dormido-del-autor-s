import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/site-config";
import { Check, MessageCircle, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

export function WhatsAppButton() {
  const hasNumber = WHATSAPP_NUMBER.trim().length > 0;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  if (!hasNumber) {
    return (
      <div className="w-full space-y-3">
        <button
          type="button"
          disabled
          data-ocid="contacto.whatsapp_button"
          aria-describedby="whatsapp-pronto"
          className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-success px-6 text-lg font-bold text-success-foreground opacity-60"
        >
          <MessageCircle className="size-6" aria-hidden="true" />
          Escríbeme por WhatsApp
        </button>
        <p
          id="whatsapp-pronto"
          data-ocid="contacto.whatsapp_notice"
          className="rounded-2xl border border-accent/50 bg-secondary px-4 py-3 text-center text-base font-medium text-secondary-foreground"
        >
          El número de WhatsApp estará disponible pronto.
        </p>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="contacto.whatsapp_button"
      className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-success px-6 text-lg font-bold text-success-foreground shadow-subtle transition-smooth hover:-translate-y-0.5 hover:bg-success/90 hover:shadow-elevated focus-ring active:translate-y-0"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      Escríbeme por WhatsApp
    </a>
  );
}

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 4000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: "¿Qué le digo a un muchacho dormido en la calle?",
      text: "Te comparto la página del libro de Sergio Payares Miranda.",
      url,
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copia este enlace para compartir la página:", url);
    }
  };

  return (
    <div className="w-full space-y-3">
      <button
        type="button"
        onClick={handleShare}
        data-ocid="contacto.share_button"
        className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full border-2 border-primary bg-card px-6 text-lg font-bold text-primary transition-smooth hover:-translate-y-0.5 hover:bg-secondary hover:shadow-elevated focus-ring active:translate-y-0"
      >
        <Share2 className="size-6" aria-hidden="true" />
        Compartir esta página
      </button>
      {copied && (
        <output
          data-ocid="contacto.share_success_state"
          className="flex items-center justify-center gap-2 rounded-2xl bg-success/15 px-4 py-3 text-center text-base font-semibold text-success"
        >
          <Check className="size-5" aria-hidden="true" />
          Enlace copiado. ¡Ya puedes pegarlo donde quieras!
        </output>
      )}
    </div>
  );
}
