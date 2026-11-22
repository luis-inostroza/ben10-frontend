// import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Hourglass, Atom, Shield, Skull, Sparkles } from "lucide-react";
// import bg from "/omnitrix-bg.mp4";

const items = [
  { to: "/aliens", label: "Aliens", icon: Atom },
  { to: "/heroes", label: "Heroes", icon: Shield },
  { to: "/villains", label: "Villains", icon: Skull },
  { to: "/other", label: "Other", icon: Sparkles },
] as const;

export function Hero({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
      <video className="fixed inset-0 -z-20 h-full w-full object-cover" src={'./video/omnitrix-bg.mp4'} autoPlay muted loop playsInline />
      <div className="fixed inset-0 -z-10 bg-background/60" />
      <aside className="glass fixed left-4 top-4 bottom-4 z-10 flex w-20 flex-col items-center gap-3 rounded-3xl py-6 md:w-60 md:items-stretch md:px-4">
        <a href="/" className="mb-6 flex items-center gap-3 md:px-2">
          <span className="animate-omni grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <Hourglass className="h-6 w-6" strokeWidth={2.5} />
          </span>
          <span className="hidden font-display text-lg font-bold tracking-widest text-primary text-glow md:block">OMNIVERSE</span>
        </a>
        <nav className="flex flex-col gap-2">
          {items.map(({ to, label, icon: Icon }) => (
            <a key={to} href={to}
              className="flex items-center gap-3 rounded-2xl px-3 py-3 font-display text-sm tracking-wider text-sidebar-foreground transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              // activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground glow" }}
              >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="hidden md:inline">{label}</span>
            </a>
          ))}
        </nav>
        <p className="mt-auto hidden px-2 text-xs text-muted-foreground md:block">It's hero time!</p>
      </aside>
      <main className="pl-28 pr-4 py-4 md:pl-72 md:pr-8 md:py-8">{children}</main>
    </div>
  );
}

export function Cards({ data }: { data: { name: string; desc: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((d) => (
        <div key={d.name} className="glass rounded-3xl p-6 transition hover:-translate-y-1 hover:glow">
          <div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-primary/20 text-primary"><Hourglass className="h-5 w-5" /></div>
          <h3 className="font-display text-xl font-bold text-primary">{d.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
        </div>
      ))}
    </div>
  );
}

export function PageHead({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="glass mb-8 rounded-3xl p-8">
      <h1 className="font-display text-4xl font-black uppercase tracking-widest text-primary text-glow md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>
    </header>
  );
}