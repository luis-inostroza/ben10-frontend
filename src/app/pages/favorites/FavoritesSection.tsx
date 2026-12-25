// import type { Ben10CharacterContract } from "@/app/api/interfaces/aliens.interface";
import { use } from "react";
// import { filterFavType, type favTypes } from "./favorites.filter";
import { Ben10Card } from "@/components/ui/Ben10Card";

import { FavoriteContext, type FavoriteContextContract } from "@/app/context/FavoriteContext";
import type { Ben10CharacterContract } from "@/app/api/interfaces/aliens.interface";

const FavoritesSection = () => {

  const {favorites} = use<FavoriteContextContract>(FavoriteContext);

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
      <section className="grid gap-2.5 grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
        {favorites.length > 0 ? (
          favorites.map((favoriteChar: Ben10CharacterContract) => {
            return (
              <Ben10Card
                character={favoriteChar}
                key={`${favoriteChar.category}-${favoriteChar.id}`}
              />
            );
          })
        ) : (

        <div>no hay favoritos</div>
        )}

      </section>
    </>
  );
};
export default FavoritesSection;
