import { useState,Suspense } from "react";
import { Atom, Menu, Shield, Skull, Star, X,BadgeCheckIcon } from "lucide-react";
import { SidebarButton } from "./ui/SidebarButton";
import { Link, Outlet } from "react-router";
import { FavoriteContextProvider } from "@/app/context/FavoriteContext";
import { Button } from "./ui/button";

const items = [
  { to: "/aliens", label: "Aliens", icon: Atom },
  { to: "/heroes", label: "Heroes", icon: Shield },
  { to: "/villains", label: "Villains", icon: Skull },
  { to: "/favorites", label: "Favorites", icon: Star },
  { to: "/admin/auth", label: "Admin", icon: BadgeCheckIcon},
] as const;

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <FavoriteContextProvider>
      <div className="relative min-h-screen text-foreground flex p-4 flex-col md:flex-row">
        <video
          className="fixed inset-0 -z-20 w-full h-full object-cover"
          src={"/video/omnitrix-bg.webm"}
          autoPlay
          muted
          loop
          playsInline
        />
          <aside className="sticky top-5 h-fit md:min-h-[90vh] glass z-10 flex justify-between p-4 rounded-3xl md:flex-col md:items-center md:justify-start">
            <Link
              to="/"
              className="flex size-12 shrink-0 items-center justify-center md:h-20 w-auto"
              >
              <img
                className="h-full aspect-square object-contain p-1 md:p-4"
                src="/img/omnitrix-icon.png"
                />
              <span className="hidden md:flex font-display text-2xl font-bold tracking-widest text-primary text-glows pr-4">
                Ben 10
              </span>
            </Link>
            <button
              type="button"
              className="flex aspect-square w-12 items-center justify-center rounded-2xl transition hover:bg-sidebar-accent md:hidden"
              aria-label={
                mobileMenuOpen
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
                }
              aria-expanded={mobileMenuOpen}
              aria-controls="main-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
            <nav
              id="main-navigation"
              className={`${mobileMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full mt-2 md:h-full flex-col gap-2 rounded-2xl border border-sidebar-border bg-slate-950/95 p-2 shadow-lg backdrop-blur-xl md:static md:mt-0 md:flex md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {
              items.map(({ to, label, icon: Icon }) =>(
              <>
                {to === '/admin/auth' && <div className="min-w-11/12 h-0.5 bg-green-200/40"></div>} 
                <SidebarButton key={to} to={to} label={label} Icon={Icon} />
              </>
              ))}
              <Link to={'/credits'} className="mt-auto w-fit">
              <Button variant={"link"} className="px-2 text-md text-muted-foreground hover:cursor-pointer">
                Créditos
              </Button>
              </Link>
            </nav>
          </aside>
        <main className="p-4 pr-0 min-h-screen relative w-full overflow-hidden">
          <Suspense
            fallback={
              <p className="text-sm text-muted-foreground">
                Cargando sección...
              </p>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </FavoriteContextProvider>
  );
}
