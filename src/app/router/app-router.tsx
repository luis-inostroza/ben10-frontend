import { createBrowserRouter } from "react-router";
import { HeroSection } from "../pages/main/HeroSection";
import { AliensSection } from "../pages/aliens/AliensSection";
import { HeroesSection } from "../pages/heroes/HeroesSection";
import { VillainsSection } from "../pages/villains/VillainsSection";
import { AppShell } from "@/components/Shell";
import { FavoritesSection } from "../pages/favorites/FavoritesSection";
import { CreditsSection } from "../pages/credits/CreditsSection";

export const AppRouter = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        path: "/",
        element: <HeroSection />,
      },
      {
        path: "/aliens",
        element: <AliensSection />,
      },
      {
        path: "/heroes",
        element: <HeroesSection />,
      },
      {
        path: "/villains",
        element: <VillainsSection />,
      },
      {
        path: "/favorites",
        element: <FavoritesSection />,
      },
      {
        path: "/credits",
        element: <CreditsSection/>
      }
    ],
  },
]);
