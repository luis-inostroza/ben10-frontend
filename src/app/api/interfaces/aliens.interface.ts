export interface Ben10CharacterContract {
  id:          number;
  name:        Name;
  img:         string;
  description: string;
  species:     string;
  category: Category;
}
export type Category ='alien'|'hero'|'villain'

export interface Name {
  originalName:     string;
  latinSpanishName?: string;
}

export interface CardClassStylesProps {
    card: string;
    imagePanel: string;
    badge: string;
    image: string;
    title: string;
    originalName: string;
    descriptionPanel: string;
    description: string;
}
