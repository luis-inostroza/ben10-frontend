// import { getAliens } from "@/app/api/actions/getAliens";
// import { useEffect } from "react"

import { AlienCard } from "@/components/ui/AlienCard";

const mock_aliens_data = [
  {
    id: 1,
    name: {
      originalName: "Upgrade",
      latinSpanishName: "Ultra-T",
    },
    img: "/img/Ultra-t.webp",
    description:
      "Se integra con máquinas y modifica su tecnología para controlarlas o mejorar su funcionamiento.",
    species: "Galvanic Mechamorph",
  },
  {
    id: 2,
    name: {
      originalName: "UpChuck",
      latinSpanishName: "UpChuck",
    },
    img: "/img/Upchuck.webp",
    description:
      "Puede ingerir objetos grandes y luego expulsar ráfagas de energía como proyectiles.",
    species: "Gourmand",
  },
  {
    id: 3,
    name: {
      originalName: "Ripjaws",
      latinSpanishName: "Acuático",
    },
    img: "/img/Acuatico.webp",
    description:
      "Está adaptado para nadar y respirar bajo el agua; fuera de ella necesita mantenerse húmedo.",
    species: "Piscciss Volann",
  },
  {
    id: 4,
    name: {
      originalName: "Wildmutt",
      latinSpanishName: "Bestia",
    },
    img: "/img/Bestia.webp",
    description:
      "Se orienta sin vista gracias a su olfato y oído, y se desplaza como un animal cuadrúpedo.",
    species: "Vulpimancer",
  },
  {
    id: 5,
    name: {
      originalName: "Cannonbolt",
      latinSpanishName: "Cannonbolt",
    },
    img: "/img/Cannonbolt.webp",
    description:
      "Puede enrollarse dentro de su armadura y rodar para desplazarse o embestir.",
    species: "Arburian Pelarota",
  },
  {
    id: 6,
    name: {
      originalName: "Four Arms",
      latinSpanishName: "Cuatrobrazos",
    },
    img: "/img/Cuatrobrazos.webp",
    description:
      "Su gran fuerza y sus cuatro brazos le permiten levantar objetos pesados y dar golpes potentes.",
    species: "Tetramand",
  },
  {
    id: 7,
    name: {
      originalName: "Diamondhead",
      latinSpanishName: "Diamante",
    },
    img: "/img/Diamante.webp",
    description:
      "Su cuerpo cristalino resiste impactos y puede formar fragmentos para lanzarlos o defenderse.",
    species: "Petrosapien",
  },
  {
    id: 8,
    name: {
      originalName: "Ditto",
      latinSpanishName: "Ditto",
    },
    img: "/img/Ditto.webp",
    description:
      "Puede separarse en varias copias que se mueven de forma independiente.",
    species: "Splixson",
  },
];

export const AliensSection = () => {
  return (
    <>
      <header className="mb-8 space-y-3">
        <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-primary/75">
          Base de datos Omnitrix
        </p>
        <h1 className="font-display text-4xl font-black uppercase tracking-wider text-primary text-glow md:text-5xl">
          Aliens
        </h1>
        <div
          aria-hidden="true"
          className="h-1 w-24 rounded-full bg-linear-to-r from-primary to-transparent shadow-[0_0_16px_var(--primary)]"
        />
      </header>
      <section className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
        {mock_aliens_data.map((alien) => {
          return <AlienCard key={alien.id} alien={alien} />;
        })}
      </section>
    </>
  );
};
