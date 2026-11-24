import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export type Alien = {
  id: number;
  name: { originalName: string; latinSpanishName: string };
  img: string;
  description: string;
  species: string;
};

export function AlienCard({ alien }: { alien: Alien }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [descriptionOpen, setDescriptionOpen] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let instance: { destroy: () => void } | null = null;
    let cancelled = false;

    import("atropos")
      .then(({ default: Atropos }) => {
        if (cancelled) return;
        instance = Atropos({
          el,
          rotateXMax: 10,
          rotateYMax: 12,
          shadowOffset: 100,
          shadowScale: 0.92,
          duration: 200,
          rotateTouch: "scroll-y",
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          console.error(
            "No se pudo cargar la animación Atropos de la tarjeta.",
            error,
          );
        }
      });

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="atropos atropos-highlight"
      tabIndex={0}
      role="button"
      aria-expanded={descriptionOpen}
      aria-controls={`alien-description-${alien.id}`}
      aria-label={`${alien.name.latinSpanishName} (${alien.name.originalName})`}
      onClick={() => setDescriptionOpen((open) => !open)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setDescriptionOpen((open) => !open);
        }
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-glow/20 blur-3xl"
      />
      <div className="atropos-scale">
        <div className="atropos-rotate">
          <div className="atropos-inner">
            <Card className="glass group/card relative isolate gap-0 overflow-hidden rounded-3xl py-0 text-foreground w-full aspect-2/3">
              <div className="flex flex-col h-full justify-between p-4">
                <div className="relative flex h-[70%] min-h-0 w-full shrink-0 items-center justify-center overflow-hidden bg-glow/10">
                  <span
                    className="absolute left-4 top-4 z-10 rounded-full border px-3 py-1 text-sm text-glow"
                    data-atropos-offset="7"
                  >
                    #{String(alien.id).padStart(3, "0")}
                  </span>
                  <img
                    src={alien.img}
                    alt={alien.name.originalName}
                    className="h-full w-full object-contain p-8 drop-shadow-[0_0_25px_var(--glow)]"
                    data-atropos-offset="5"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <CardContent
                  className="flex flex-col justify-center gap-2 px-4 py-3"
                  data-atropos-offset="2"
                >
                  <div className="min-w-0">
                    <h2 className="wrap-break-word font-display text-[clamp(1.25rem,2vw,1.875rem)] font-extrabold leading-tight text-glow">
                      {alien.name.latinSpanishName}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {alien.name.originalName}
                    </p>
                  </div>
                </CardContent>
              </div>
              <div
                id={`alien-description-${alien.id}`}
                className={`glass absolute inset-x-0 bottom-0 z-20 flex h-1/2 items-center justify-center overflow-y-auto rounded-none border-x-0 border-b-0 px-5 py-4 text-center transition-transform duration-300 ease-out group-hover/card:translate-y-0 motion-reduce:transition-none ${
                  descriptionOpen ? "translate-y-0" : "translate-y-full"
                }`}
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--background) 92%, transparent)",
                }}
              >
                <p className="text-sm leading-relaxed text-foreground/90">
                  {alien.description}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
