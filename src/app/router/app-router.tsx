import { createBrowserRouter } from "react-router";
import { HeroSection } from "../pages/main/HeroSection";
import { AppShell } from "@/components/Shell";
// import { AdminSection } from "../admin/pages/AdminSection";
import { lazy } from "react";
import { UploadingForm } from "../admin/pages/UploadingForm";
import { AdminLogin } from "../admin/pages/auth/AdminLogin";

const HeroesSection = lazy(()=>import("../pages/heroes/HeroesSection"));
const AliensSection = lazy(()=>import("../pages/aliens/AliensSection"));
const VillainsSection = lazy(()=>import("../pages/villains/VillainsSection"));
const FavoritesSection = lazy(()=>import("../pages/favorites/FavoritesSection"));
const CreditsSection = lazy(()=>import("../pages/credits/CreditsSection"));
const AdminSection = lazy(()=>import("../admin/pages/AdminSection"));

export const AppRouter = createBrowserRouter([
  {
    element: <AppShell/>,
    children: [
      {
        path: "/",
        element: <HeroSection/>,
      },
      {
        path: "/aliens",
        element: <AliensSection/>,
      },
      {
        path: "/heroes",
        element: <HeroesSection/>,
      },
      {
        path: "/villains",
        element: <VillainsSection/>,
      },
      {
        path: "/favorites",
        element: <FavoritesSection/>,
      },
      {
        path: "/credits",
        element: <CreditsSection/>
      },
      {
        path:"/admin/auth",
        element: <AdminSection/>
      },
    ],
  },
]);
