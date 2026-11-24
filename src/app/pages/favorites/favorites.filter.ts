import type { Alien, Hero, Villain } from "@/app/api/interfaces/aliens.interface"
import { aliens_mock_data,heroes_mock_data,villains_mock_data } from "@/app/mocks/mock.data";

export type FilterReturnedTypes = ('alien'|'hero'|'villain'|'not-found');
export type favTypes = Alien|Hero|Villain;

//finds what type of character is, so is rendered the right card with right colors and design

export const filterFavType = (favoriteCharacter:favTypes):FilterReturnedTypes=>{

  const charName = favoriteCharacter.name;

  const alienType = aliens_mock_data.some(char=> char.name === charName);  
  const heroType = heroes_mock_data.some(char=> char.name === charName);  
  const villainType = villains_mock_data.some(char=> char.name === charName);  

  switch(true) {
    case alienType:
      return 'alien';
    case heroType:
      return 'hero';
    case villainType:
      return 'villain';
    default: return 'not-found';
  }
}