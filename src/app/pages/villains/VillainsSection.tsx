// import { VillainCard } from "@/components/ui/VillainCard";
import { villains_mock_data as villains_data } from "@/app/mocks/mock.data";
import { Ben10Card } from "@/components/ui/Ben10Card";

const VillainsSection = () => {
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
            villains_data.map((villain)=>{
              return <Ben10Card key={villain.id} character={villain}/>
            })
          }
        </section>
      </>
    )
};

export default VillainsSection;