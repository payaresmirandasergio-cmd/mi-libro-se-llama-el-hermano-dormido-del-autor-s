import { NAV_SECTIONS, type NavSectionId } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function NavBar() {
  const [active, setActive] = useState<NavSectionId>("portada");

  useEffect(() => {
    const sections = NAV_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActive(visible.target.id as NavSectionId);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: NavSectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    setActive(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <nav
        aria-label="Secciones de la página"
        className="mx-auto flex max-w-3xl items-center justify-center gap-2 px-4 py-3 sm:gap-3"
      >
        {NAV_SECTIONS.map((section) => {
          const isActive = active === section.id;
          return (
            <button
              key={section.id}
              type="button"
              data-ocid={`nav.${section.id}_button`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => handleClick(section.id)}
              className={cn(
                "min-h-[52px] flex-1 rounded-full border px-2 text-base font-semibold transition-smooth focus-ring sm:flex-none sm:px-7 sm:text-lg",
                isActive
                  ? "border-accent bg-accent text-accent-foreground shadow-subtle"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary",
              )}
            >
              {section.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
