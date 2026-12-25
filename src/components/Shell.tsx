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
      <div className="relative min-h-screen overflow-hidden text-foreground">
        <video
          className="fixed inset-0 -z-20 h-full w-full object-cover"
          src={"/video/omnitrix-bg.webm"}
          autoPlay
          muted
          loop
          playsInline
        />
        <aside className="glass fixed left-4 right-4 top-4 z-10 flex h-20 items-center justify-between rounded-3xl px-3 py-2 md:bottom-4 md:right-auto md:h-auto md:w-60 md:flex-col md:items-stretch md:justify-start md:gap-3 md:px-4 md:py-6">
          <Link
            to="/"
            className="flex h-12 w-12 shrink-0 items-center gap-3 md:h-20 md:w-auto"
          >
            <img
              className="h-full aspect-square"
              src="/img/omnitrix-icon.png"
            />
            <span className="hidden md:flex font-display text-2xl font-bold tracking-widest text-primary text-glows">
              Ben 10
            </span>
          </Link>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-2xl transition hover:bg-sidebar-accent md:hidden"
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
            className={`${mobileMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full mt-2 flex-col gap-2 rounded-2xl border border-sidebar-border bg-slate-950/95 p-2 shadow-lg backdrop-blur-xl md:static md:mt-0 md:flex md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {
            items.map(({ to, label, icon: Icon }) =>(
            <>
            {to === '/admin/auth' && <div className="w-full h-0.5 bg-green-200/40"></div>} 
            <SidebarButton key={to} to={to} label={label} Icon={Icon} />
            </>
            ))}

          </nav>
          <Link to={'/credits'} className="mt-auto w-fit">
          <Button variant={"link"} className="hidden px-2 text-md text-muted-foreground md:block hover:cursor-pointer">
            Créditos
          </Button>
          </Link>
        </aside>
        <main className="px-4 pb-4 pt-24 md:py-8 md:pl-72 md:pr-8">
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
