// import { Link } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";
import { Atom, Shield, Skull, Sparkles } from "lucide-react";
import { SidebarButton } from "./ui/SidebarButton";
// import bg from "/omnitrix-bg.mp4";

const items = [
  { to: "/aliens", label: "Aliens", icon: Atom },
  { to: "/heroes", label: "Heroes", icon: Shield },
  { to: "/villains", label: "Villains", icon: Skull },
  { to: "/other", label: "Other", icon: Sparkles },
] as const;

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      <video className="fixed inset-0 -z-20 h-full w-full object-cover" src={'./video/omnitrix-bg.webm'} autoPlay muted loop playsInline />
      <div className="fixed inset-0 -z-10 bg-background/60" />
      <aside className="glass fixed left-4 top-4 bottom-4 z-10 flex w-20 flex-col items-center gap-3 rounded-3xl py-6 md:w-60 md:items-stretch md:px-4">
        <a href="/" className="flex items-center gap-3 h-20">
          <img className="h-full aspect-square" src="./img/omnitrix-icon.png"/>
          <span className="hidden md:flex font-display text-2xl font-bold tracking-widest text-primary text-glows">Ben 10</span>
        </a>
        <nav className="flex flex-col gap-2">
          {items.map(({ to, label, icon: Icon }) => (
            <SidebarButton key={to} to={to} label={label} Icon={Icon}/>
          ))}
        </nav>
        <p className="mt-auto hidden px-2 text-xs text-muted-foreground md:block">It's hero time!</p>
      </aside>
      <main className="pl-28 pr-4 py-4 md:pl-72 md:pr-8 md:py-8">
        {children}
      </main>
    </div>
  );
}