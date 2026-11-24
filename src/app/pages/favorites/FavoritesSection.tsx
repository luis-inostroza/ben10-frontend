import type { Alien, Hero, Villain } from "@/app/api/interfaces/aliens.interface";
import { useEffect, useState } from "react"
import { filterFavType, type favTypes } from "./favorites.filter";
import { AlienCard } from "@/components/ui/AlienCard";
import { HeroCard } from "@/components/ui/HeroCard";
import { VillainCard } from "@/components/ui/VillainCard";

export const FavoritesSection = () => {

  const [favorites,setFavorites] = useState<(Alien|Hero|Villain)[]|[]>([]);

  useEffect(()=>{

    const favorites = localStorage.getItem('favorites');
    if(favorites){
      const newFavorites = JSON.parse(favorites);
      setFavorites(newFavorites);
    }

    },[favorites]);


  return (
    <>
          <header className="mb-8 space-y-3">
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-primary/75">
              tu colección
            </p>
            <h1 className="font-display text-4xl font-black uppercase tracking-wider text-primary text-glow md:text-5xl">
              Favoritos
            </h1>
            <div
              aria-hidden="true"
              className="h-1 w-24 rounded-full bg-linear-to-r from-primary to-transparent shadow-[0_0_16px_var(--primary)]"
            />
          </header>
          <section className="grid gap-2.5 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
            {
              favorites.length > 0 ?
              favorites.map((favoriteChar:favTypes) =>{
                const favoriteType = filterFavType(favoriteChar)

                if(favoriteType === 'alien'){
                  return <AlienCard alien={favoriteChar as Alien} key={favoriteChar.id}/>
                }
                if(favoriteType === 'hero'){
                  return <HeroCard hero={favoriteChar as Hero} key={favoriteChar.id}/>
                }
                if(favoriteType === 'villain'){
                  return <VillainCard villain={favoriteChar as Villain} key={favoriteChar.id}/>
                }
                if(favoriteType === 'not-found'){
                  return;
                }
              })
              : <div>no hay favoritos</div>
            }
            {
              //TODO agregar favoritos desde localStorage 
            }
          </section>
    </>
  )
}
