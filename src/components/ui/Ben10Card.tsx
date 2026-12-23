import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import type {
  Ben10CharacterContract,
  CardClassStylesProps,
  Category,
} from "@/app/api/interfaces/aliens.interface";
import { Star, StarOff } from "lucide-react";

const getFavorites = (): Ben10CharacterContract[] => {
  try {
    const favorites = localStorage.getItem("favorites");
    return favorites ? JSON.parse(favorites) : [];
  } catch {
    return [];
  }
};
const toggleFavorite = (
  char: Ben10CharacterContract,
  isFavorite: boolean,
): Ben10CharacterContract[] => {
  const favorites = getFavorites();

  if (isFavorite) {
    return favorites.filter((item) => item.id !== char.id);
  }

  return [...favorites, char];
};

const CHARACTER_STYLES: Record<Category, CardClassStylesProps> = {
  alien: {
    card: "border-green-300/25 bg-linear-to-br from-green-950 via-slate-950 to-emerald-950 text-slate-100 shadow-[0_0_40px_rgba(74,222,128,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl",
    imagePanel: "bg-green-400/10",
    badge: "border-green-300/40 bg-slate-950/70 text-lime-200",
    image: "drop-shadow-[0_0_25px_rgba(74,222,128,0.55)]",
    title: "text-lime-200 drop-shadow-[0_0_12px_rgba(163,230,53,0.65)]",
    originalName: "text-green-100/70",
    descriptionPanel:
      "border-green-300/25 bg-slate-950/90 text-green-100 shadow-[0_-8px_32px_rgba(74,222,128,0.12)]",
    description: "text-green-100",
  },
  hero: {
    card: "border-sky-300/25 bg-linear-to-br from-sky-950 via-slate-950 to-blue-950 text-slate-100 shadow-[0_0_40px_rgba(56,189,248,0.18),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl",
    imagePanel: "bg-sky-400/10",
    badge: "border-sky-300/40 bg-slate-950/70 text-cyan-200",
    image: "drop-shadow-[0_0_25px_rgba(56,189,248,0.55)]",
    title: "text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.65)]",
    originalName: "text-sky-100/70",
    descriptionPanel:
      "border-sky-300/25 bg-slate-950/90 text-sky-100 shadow-[0_-8px_32px_rgba(56,189,248,0.12)]",
    description: "text-sky-100",
  },
  villain: {
    card: "border-red-300/25 bg-linear-to-br from-red-950 via-slate-950 to-rose-950 text-slate-100 shadow-[0_0_40px_rgba(248,113,113,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl",
    imagePanel: "bg-red-400/10",
    badge: "border-red-300/40 bg-slate-950/70 text-rose-200",
    image: "drop-shadow-[0_0_25px_rgba(248,113,113,0.55)]",
    title: "text-rose-200 drop-shadow-[0_0_12px_rgba(251,113,133,0.65)]",
    originalName: "text-red-100/70",
    descriptionPanel:
      "border-red-300/25 bg-slate-950/90 text-rose-100 shadow-[0_-8px_32px_rgba(248,113,113,0.12)]",
    description: "text-rose-100",
  },
};
interface Props {
  character: Ben10CharacterContract;
}
export function Ben10Card({ character }: Props) {
  const originalName = character.name.originalName;
  const latinSpanishName = character.name.latinSpanishName;
  const styles = CHARACTER_STYLES[character.category];
  const descriptionId = `${character.category}-description-${character.id}`;
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [isFavorite, setIsFavorite] = useState(() =>
    getFavorites().some((item) => item.id === character.id),
  );
  const handleStarClick = () => {
    const nextValue = !isFavorite;
    
    localStorage.setItem(
      "favorites",
      JSON.stringify(toggleFavorite(character, isFavorite)),
    );
    
    return setIsFavorite(nextValue);
  };

  // useEffect(()=>{
  //   //* HECHO
  //   localStorage.setItem('favorites', JSON.stringify(toggleFavoritesFromLocalStorage(isFavorite,character)));
  // },[isFavorite]);
  //TODO acá debe ir a buscar siempre el character al local Storage para saber si está en favorites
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
      aria-controls={descriptionId}
      aria-label={
        latinSpanishName
          ? `${latinSpanishName} (${originalName})`
          : originalName
      }
      onClick={() =>
        navigator.maxTouchPoints > 0
          ? setDescriptionOpen((open) => !open)
          : setDescriptionOpen(false)
      }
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
            <Card
              className={`group/card relative isolate gap-0 overflow-hidden rounded-3xl border w-full aspect-2/3 py-0 ${styles.card}`}
            >
              <div className="flex flex-col h-full justify-between p-4">
                <div
                  className={`relative flex h-[70%] min-h-0 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl ${styles.imagePanel}`}
                >
                  <span
                    className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-sm border ${styles.badge}`}
                    data-atropos-offset="7"
                  >
                    #{String(character.id).padStart(3, "0")}
                  </span>
                  <img
                    src={character.img}
                    alt={originalName}
                    className={`h-full w-full object-contain p-8 ${styles.image}`}
                    data-atropos-offset="5"
                    loading="lazy"
                    decoding="async"
                  />
                  <span
                    className={`absolute right-4 top-4 z-10 rounded-full`}
                    data-atropos-offset="7"
                    onClick={handleStarClick}
                  >
                    <button
                      className="p-2 -mt-2 rounded-full"
                      type="button"
                      aria-label={
                        isFavorite
                          ? `Quitar ${originalName} de favoritos`
                          : `Agregar ${originalName} a favoritos`
                      }
                      aria-pressed={isFavorite}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleStarClick();
                      }}
                    >
                      {isFavorite ? <StarOff /> : <Star />}
                    </button>
                  </span>
                </div>
                <CardContent
                  className="flex flex-col justify-center gap-2 px-4 py-3"
                  data-atropos-offset="2"
                >
                  <div className="min-w-0">
                    <h2
                      className={`wrap-break-word font-display text-[clamp(1.25rem,2vw,1.875rem)] font-extrabold leading-tight ${styles.title}`}
                    >
                      {latinSpanishName || originalName}
                    </h2>
                    {latinSpanishName && (
                      <p className={`text-sm ${styles.originalName}`}>
                        {originalName}
                      </p>
                    )}
                  </div>
                </CardContent>
              </div>
              <div
                id={descriptionId}
                className={`absolute inset-x-0 bottom-0 z-20 flex h-1/2 items-center justify-center overflow-y-auto rounded-none border-x-0 border-b-0 border-t px-5 py-4 text-center transition-transform duration-300 ease-out group-hover/card:translate-y-0 motion-reduce:transition-none backdrop-blur-xl ${styles.descriptionPanel} ${
                  descriptionOpen ? "translate-y-0" : "translate-y-full"
                }`}
              >
                <p className={`text-sm leading-relaxed ${styles.description}`}>
                  {character.description}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
