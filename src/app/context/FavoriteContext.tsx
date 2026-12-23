import { createContext, useState, type PropsWithChildren, type Dispatch } from "react";
import type { Ben10CharacterContract } from "../api/interfaces/aliens.interface";
// import { getFavorites } from './FavoriteContext';

export interface FavoriteContextContract {
  favorites: Ben10CharacterContract[];
  setFavorites: Dispatch<React.SetStateAction<Ben10CharacterContract[]>>;
  getFavorites: ()=>Ben10CharacterContract[];
  favoritesLength: number;
}

export const FavoriteContext = createContext({} as FavoriteContextContract);

const getFavorites = (): Ben10CharacterContract[] => {
  try {
    const favorites = localStorage.getItem("favorites");
    return favorites ? JSON.parse(favorites) : [];
  } catch {
    return [];
  }
};

export const FavoriteContextProvider = ({children}: PropsWithChildren) => {

  const [favorites,setFavorites] = useState(()=> getFavorites());
  return <FavoriteContext value={{
    favorites,
    favoritesLength: favorites.length ? favorites.length :0,
    setFavorites,
    getFavorites,
  }}>{children}</FavoriteContext>;
};
