import type { Ben10CharacterContract } from "../api/interfaces/aliens.interface";

export const villains_mock_data:Ben10CharacterContract[] = [
  {
    id:1,
    name:{originalName:'Charmcaster'},
    img:'/img/CharmCaster.webp',
    description: 'Hechicera hábil que utiliza conjuros y artefactos mágicos para enfrentarse a Ben y sus aliados.',
    species: 'Humana',
    category: 'villain',
  },
  {
    id:2,
    name:{originalName:'Doctor Animo'},
    img:'/img/Doctor_Animo.webp',
    description: 'Científico obsesionado con alterar animales mediante experimentos y tecnología.',
    species: 'Humano',
    category: 'villain',
  },
  {
    id:3,
    name:{originalName:'Enoch'},
    img:'/img/Enoch.webp',
    description: 'Agente de alto rango de los Caballeros Eternos, una organización que persigue tecnología y seres extraterrestres.',
    species: 'Humano',
    category: 'villain',
  },
  {
    id:4,
    name:{originalName:'Hex'},
    img:'/img/Hex.webp',
    description: 'Hechicero poderoso que emplea libros y objetos mágicos para lanzar conjuros.',
    species: 'Humano',
    category: 'villain',
  },
  {
    id:5,
    name:{originalName:'Kevin Levin'},
    img:'/img/Kevin_Levin.webp',
    description: 'Joven con la capacidad de absorber energía y materia, lo que puede alterar su cuerpo y otorgarle nuevas habilidades.',
    species: 'Humano mutante',
    category: 'villain',
  },
  {
    id:6,
    name:{originalName:'Kraab'},
    img:'/img/Kraab.webp',
    description: 'Cazarrecompensas extraterrestre con armadura y mejoras cibernéticas que aumentan su capacidad de combate.',
    species: 'Extraterrestre cibernético (especie no identificada)',
    category: 'villain',
  },
  {
    id:7,
    name:{originalName:'SixSix'},
    img:'/img/SixSix.webp',
    description: 'Cazarrecompensas extraterrestre equipado con armadura, armas y herramientas para rastrear objetivos.',
    species: 'Sotoraggian',
    category: 'villain',
  },
  {
    id:8,
    name:{originalName:'Vilgax'},
    img:'/img/Vilgax.webp',
    description: 'Conquistador extraterrestre de gran fuerza que busca apoderarse del Omnitrix.',
    species: 'Chimera Sui Generis',
    category: 'villain',
  },
  {
    id:9,
    name:{originalName:'Zombozo'},
    img:'/img/zombozo.webp',
    description: 'Payaso criminal que usa trucos y tecnología para asustar a las personas y enfrentarse a Ben.',
    species: 'Humano',
    category: 'villain',
  },
];
export const heroes_mock_data:Ben10CharacterContract[] = [
  {
    id:1,
    name:{originalName:'Ben Tennyson'},
    img:'/img/BenTennyson.webp',
    description: 'Un joven aventurero que usa el Omnitrix para transformarse en distintas especies alienígenas y proteger a otros.',
    species: 'human',
    category: 'hero',
  },
  {
    id:2,
    name:{originalName:'Gwen Tennyson'},
    img:'/img/GwenTennyson.webp',
    description: 'Prima de Ben, inteligente y decidida; aprende a usar la magia y suele acompañar a su familia en sus aventuras.',
    species: 'human',
    category: 'hero',
  },
  {
    id:3,
    name:{originalName:'Max Tennyson'},
    img:'/img/MaxTennyson.webp',
    description: 'Abuelo de Ben y Gwen, antiguo Plomero con experiencia que los guía y ayuda durante sus viajes.',
    species: 'human',
    category: 'hero',
  },
];

export const aliens_mock_data:Ben10CharacterContract[] = [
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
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
    category: "alien",
  },
];