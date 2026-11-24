import { VillainCard } from "@/components/ui/VillainCard";

const villains_mock_data = [
  {
    id:1,
    name:'Charmcaster',
    img:'/img/CharmCaster.webp',
    description: 'Hechicera hábil que utiliza conjuros y artefactos mágicos para enfrentarse a Ben y sus aliados.',
    species: 'Humana'
  },
  {
    id:2,
    name:'Doctor Animo',
    img:'/img/Doctor_Animo.webp',
    description: 'Científico obsesionado con alterar animales mediante experimentos y tecnología.',
    species: 'Humano'
  },
  {
    id:3,
    name:'Enoch',
    img:'/img/Enoch.webp',
    description: 'Agente de alto rango de los Caballeros Eternos, una organización que persigue tecnología y seres extraterrestres.',
    species: 'Humano'
  },
  {
    id:4,
    name:'Hex',
    img:'/img/Hex.webp',
    description: 'Hechicero poderoso que emplea libros y objetos mágicos para lanzar conjuros.',
    species: 'Humano'
  },
  {
    id:5,
    name:'Kevin Levin',
    img:'/img/Kevin_Levin.webp',
    description: 'Joven con la capacidad de absorber energía y materia, lo que puede alterar su cuerpo y otorgarle nuevas habilidades.',
    species: 'Humano mutante'
  },
  {
    id:6,
    name:'Kraab',
    img:'/img/Kraab.webp',
    description: 'Cazarrecompensas extraterrestre con armadura y mejoras cibernéticas que aumentan su capacidad de combate.',
    species: 'Extraterrestre cibernético (especie no identificada)'
  },
  {
    id:7,
    name:'SixSix',
    img:'/img/SixSix.webp',
    description: 'Cazarrecompensas extraterrestre equipado con armadura, armas y herramientas para rastrear objetivos.',
    species: 'Sotoraggian'
  },
  {
    id:8,
    name:'Vilgax',
    img:'/img/Vilgax.webp',
    description: 'Conquistador extraterrestre de gran fuerza que busca apoderarse del Omnitrix.',
    species: 'Chimera Sui Generis'
  },
  {
    id:9,
    name:'Zombozo',
    img:'/img/zombozo.webp',
    description: 'Payaso criminal que usa trucos y tecnología para asustar a las personas y enfrentarse a Ben.',
    species: 'Humano'
  },
];
export const VillainsSection = () => {
    return (
      <>
        <header className="mb-8 space-y-3">
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-primary/75">
            Enemigos del Omnitrix
          </p>
          <h1 className="font-display text-4xl font-black uppercase tracking-wider text-primary text-glow md:text-5xl">
            Villanos
          </h1>
          <div
            aria-hidden="true"
            className="h-1 w-24 rounded-full bg-linear-to-r from-primary to-transparent shadow-[0_0_16px_var(--primary)]"
          />
        </header>
        <section className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {
            villains_mock_data.map((villain)=>{
              return <VillainCard key={villain.id} villain={villain}/>
            })
          }
        </section>
      </>
    )
}
