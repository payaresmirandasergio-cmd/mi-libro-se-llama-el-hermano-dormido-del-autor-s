import { NavBar } from "@/components/NavBar";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const year = new Date().getFullYear();
  const host = typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#portada"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-6 focus:py-3 focus:text-primary-foreground"
      >
        Ir al contenido
      </a>

      <NavBar />

      <main id="contenido" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-muted/60">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-2 px-6 py-10 text-center">
          <p className="font-display text-lg font-semibold text-foreground">
            Sergio Payares Miranda
          </p>
          <p className="text-base text-muted-foreground">
            © {year} Sergio Payares Miranda. Todos los derechos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Hecho con cariño usando{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(host)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline focus-ring rounded"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
