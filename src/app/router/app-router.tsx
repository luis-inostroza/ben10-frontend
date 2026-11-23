import { createBrowserRouter } from "react-router";
import { Hero } from "../pages/main/Hero";
import { AliensSection } from "../pages/aliens/AliensSection";
import { HeroesSection } from "../pages/heroes/HeroesSection";
import { VillainsSection } from "../pages/villains/VillainsSection";
import { AppShell } from "@/components/Shell";

export const AppRouter = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        path: "/",
        element: <Hero />,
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
    ],
  },
]);
