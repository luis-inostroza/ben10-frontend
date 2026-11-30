import type { Ben10CharacterContract } from "@/app/api/interfaces/aliens.interface";
import { useEffect, useState } from "react";
// import { filterFavType, type favTypes } from "./favorites.filter";
import { Ben10Card } from "@/components/ui/Ben10Card";

export const FavoritesSection = () => {
  const [favorites, setFavorites] = useState<Ben10CharacterContract[] | []>([]);

  useEffect(() => {
    const favorites = localStorage.getItem("favorites");
    if (favorites) {
      const newFavorites = JSON.parse(favorites);
      setFavorites(newFavorites);
    }
  }, [favorites]);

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
        {favorites.length > 0 ? (
          favorites.map((favoriteChar: Ben10CharacterContract) => {
            return <Ben10Card character={favoriteChar} key={favoriteChar.id} />;
          })
        ) : (
          <div>no hay favoritos</div>
        )}
        {
          //TODO agregar favoritos desde localStorage
        }
      </section>
    </>
  );
};
