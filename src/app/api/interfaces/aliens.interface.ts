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

// export interface Hero {
//   id:          number;
//   name:        string;
//   img:         string;
//   description: string;
//   species:     string;
// }
// export interface Villain {
//   id:          number;
//   name:        string;
//   img:         string;
//   description: string;
//   species:     string;
// }

