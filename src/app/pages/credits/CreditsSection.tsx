
import { Link } from "react-router";
import { ArrowUpRight, Film, Heart, Images, Wrench } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface CreditLink {
  label: string;
  url: string;
  description?: string;
}

export interface CreditsProps {
  videoUrl?: string;
  wikiUrl?: string;
  toolsUrl?: string;
}

const technologies: readonly CreditLink[] = [
  { label: "Vite", url: "https://vite.dev/" },
  { label: "TypeScript", url: "https://www.typescriptlang.org/" },
  { label: "React", url: "https://es.react.dev/" },
  { label: "React Router", url: "https://reactrouter.com/" },
  { label: "shadcn/ui", url: "https://ui.shadcn.com/" },
  { label: "Tailwind CSS", url: "https://tailwindcss.com/" },
];

function ResourceLink({ label, url, description }: CreditLink) {
  return (
    <Link
      to={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-md py-2 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span className="inline-flex items-center gap-2">
        <span className="leading-relaxed">{label}</span>
        <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-primary/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
      {description && <span className="mt-1 block max-w-64 text-xs leading-relaxed text-muted-foreground/80">{description}</span>}
    </Link>
  );
}

export function CreditsSection({ videoUrl, wikiUrl, toolsUrl }: CreditsProps) {
  const sources: readonly CreditLink[] = [
    {
      label: "Video de fondo",
      description: "El video fue recortado para capturar la animación del omnitrix",
      url: videoUrl ?? "https://www.youtube.com/watch?v=NYIfJ_lCzoE",
    },
    {
      label: "Imágenes sacadas de la wiki",
      description: "De aquí vienen todos los personajes gracias a la comunidad.",
      url: wikiUrl ?? "https://ben10.fandom.com/es/wiki/Ben_10",
    },
  ];

  return (
    <section aria-label="Créditos del proyecto" className="relative w-full">
      <Card className="w-full shadow-none rounded-md flex flex-col justify-between">
        <CardContent className="mx-auto grid w-full px-10 grid-cols-[1fr_1fr] gap-12 py-14">
          <div className="min-w-0 col-[1/3] border-b-2 border-green-700/50 flex items-baseline flex-col">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Créditos<span className="text-primary">.</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Acá están las fuentes de todo lo utilizado en este proyecto</p>
          </div>
          <nav aria-labelledby="credits-sources-title" className="min-w-0 row-[2/3] col-[1/2]">
            <h3 id="credits-sources-title" className="mb-4 flex items-center gap-2.5 text-sm font-medium text-foreground">
              <Film aria-hidden="true" className="size-4 text-primary" strokeWidth={1.5} /> Fuentes & recursos
            </h3>
            <ul className="space-y-3">
              {sources.map((source) => <li key={source.label}><ResourceLink {...source} /></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="credits-tools-title" className="min-w-0 row-[2/3] col-[2/3]">
            <h3 id="credits-tools-title" className="mb-4 flex items-center gap-2.5 text-sm font-medium text-foreground">
              <Wrench aria-hidden="true" className="size-4 text-primary" strokeWidth={1.5} /> Tecnologías utilizadas
            </h3>
            <p className="mb-3 max-w-64 text-xs leading-relaxed text-muted-foreground/80">Las herramientas que hicieron posible este proyecto</p>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-1">
              {technologies.map((technology) => <li key={technology.label}><ResourceLink {...technology} /></li>)}
            </ul>
            {toolsUrl && <ResourceLink label="Herramientas utilizadas" url={toolsUrl} />}
          </nav>
        </CardContent>
        <div className="bg-background/20">
          <CardFooter className="mx-auto grid w-full sm:flex sm:justify-between sm:px-10">
            <p className="flex items-center gap-2 text-xs text-muted-foreground"><Heart aria-hidden="true" className="size-3.5 shrink-0 text-primary/80" strokeWidth={1.5} /> Gracias por hacerlo posible.</p>
            <span className="flex items-center gap-2.5 text-[9px] tracking-[0.14em] text-muted-foreground"><span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" /> HECHO CON ANSIAS DE APRENDIZAJE</span>
          </CardFooter>
        </div>
      </Card>
    </section>
  );
}

export const Credits = CreditsSection;
