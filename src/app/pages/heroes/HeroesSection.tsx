// import { HeroCard } from "@/components/ui/HeroCard"
import { heroes_mock_data as heroes_data } from "@/app/mocks/mock.data"
import { Ben10Card } from "@/components/ui/Ben10Card"

const HeroesSection = () => {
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
      <section className="grid gap-2.5 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
        {
          heroes_data.map((hero)=>{
            return <Ben10Card key={hero.id} character={hero}/>
          })
        }
      </section>
    </>
  )
}

export default HeroesSection;