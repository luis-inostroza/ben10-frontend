
// import { createFileRoute, Link } from "@tanstack/react-router";
import { Hourglass} from "lucide-react";
import { AppShell } from "@/components/Hero";
import { Button } from "@/components/ui/button";

// export const Route = createFileRoute("/")({
//   head: () => ({ meta: [
//     { title: "Omniverse — Ben 10 Fan Universe" },
//     { name: "description", content: "Explore aliens, heroes and villains of the Ben 10 universe." },
//     { property: "og:title", content: "Omniverse — Ben 10 Fan Universe" },
//     { property: "og:description", content: "Explore aliens, heroes and villains of the Ben 10 universe." },
//   ] }),
//   component: App,
// });

export function App() {
  return (
    <AppShell>
      <section className="flex min-h-[calc(100vh-4rem)] items-center">
        <div className="glass max-w-3xl rounded-4xl p-10 md:p-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1 font-display text-xs tracking-widest text-primary">
            <img src="./img/omnitrix-icon.png" className="h-3 w-3"/> OMNITRIX ONLINE</span>
          <h1 className="mt-6 font-display text-5xl font-black uppercase leading-tight tracking-wider md:text-7xl">It's <span className="text-primary text-glow">Hero</span> Time</h1>
          <p className="mt-6 text-lg text-muted-foreground">Dial in the DNA of over a million alien species. Meet the heroes, face the villains and discover the secrets of the Ben 10 universe.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="glow rounded-full font-display tracking-wider"><a href="/aliens"><Hourglass /> Explore aliens</a></Button>
            <Button size="lg" variant="outline" className="glass rounded-full font-display tracking-wider"><a href="/villains">Meet the villains</a></Button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
