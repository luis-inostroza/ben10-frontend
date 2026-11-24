import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export type Hero = {
    id:number;
    name:string;
    img:string;
    description: string;
    species: string;
  };

export function HeroCard({ hero }: { hero: Hero }) {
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
      aria-controls={`hero-description-${hero.id}`}
      aria-label={hero.name}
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
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-sky-400/20 blur-3xl"
      />
      <div className="atropos-scale">
        <div className="atropos-rotate">
          <div className="atropos-inner">
            <Card className="group/card relative isolate gap-0 overflow-hidden rounded-3xl border border-sky-300/25 bg-slate-950/90 py-0 text-slate-100 shadow-[0_0_40px_rgba(56,189,248,0.18),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl w-full aspect-2/3">
              <div className="flex h-full flex-col justify-start p-4">
                <div className="relative flex h-[70%] min-h-0 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sky-400/10">
                  <span
                    className="absolute left-4 top-4 z-10 rounded-full border border-sky-300/40 bg-slate-950/70 px-3 py-1 text-sm text-cyan-200"
                    data-atropos-offset="7"
                  >
                    #{String(hero.id).padStart(3, "0")}
                  </span>
                  <img
                    src={hero.img}
                    alt={hero.name}
                    className="h-full w-full object-contain p-8 drop-shadow-[0_0_25px_rgba(56,189,248,0.55)]"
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
                    <h2 className="wrap-break-word font-display text-[clamp(1.25rem,2vw,1.875rem)] font-extrabold leading-tight text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.65)]">
                      {hero.name}
                    </h2>
                  </div>
                </CardContent>
              </div>
              <div
                id={`hero-description-${hero.id}`}
                className={`absolute inset-x-0 bottom-0 z-20 flex h-1/2 items-center justify-center overflow-y-auto rounded-none border-x-0 border-b-0 border-t border-sky-300/25 bg-slate-950/90 px-5 py-4 text-center text-sky-100 shadow-[0_-8px_32px_rgba(56,189,248,0.12)] backdrop-blur-xl transition-transform duration-300 ease-out group-hover/card:translate-y-0 motion-reduce:transition-none ${
                  descriptionOpen ? "translate-y-0" : "translate-y-full"
                }`}
              >
                <p className="text-sm leading-relaxed text-sky-100">
                  {hero.description}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
