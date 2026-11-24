import { HeroCard } from "@/components/ui/HeroCard"

const heroes_mock_data = [
  {
    id:1,
    name:'Ben Tennyson',
    img:'/img/BenTennyson.webp',
    description: 'Un joven aventurero que usa el Omnitrix para transformarse en distintas especies alienígenas y proteger a otros.',
    species: 'human'
  },
  {
    id:2,
    name:'Gwen Tennyson',
    img:'/img/GwenTennyson.webp',
    description: 'Prima de Ben, inteligente y decidida; aprende a usar la magia y suele acompañar a su familia en sus aventuras.',
    species: 'human'
  },
  {
    id:3,
    name:'Max Tennyson',
    img:'/img/MaxTennyson.webp',
    description: 'Abuelo de Ben y Gwen, antiguo Plomero con experiencia que los guía y ayuda durante sus viajes.',
    species: 'human'
  },
]



export const HeroesSection = () => {
  return (
    <>
      <header className="mb-8 space-y-3">
        <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-primary/75">
          Aliados del Omnitrix
        </p>
        <h1 className="font-display text-4xl font-black uppercase tracking-wider text-primary text-glow md:text-5xl">
          Héroes
        </h1>
        <div
          aria-hidden="true"
          className="h-1 w-24 rounded-full bg-linear-to-r from-primary to-transparent shadow-[0_0_16px_var(--primary)]"
        />
      </header>
      <section className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
        {
          heroes_mock_data.map((hero)=>{
            return <HeroCard key={hero.id} hero={hero}/>
          })
        }
      </section>
    </>
  )
}
