
// import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/Shell";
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

export function Hero() {
  return (
    <AppShell>
      <section className="flex min-h-[calc(100vh-4rem)] justify-center items-center">
        <div className="glass max-w-3xl rounded-4xl p-10 md:p-14">
          {/* <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1 font-display text-xs tracking-widest text-primary"> */}
            {/* <img src="./img/omnitrix-icon.png" className="h-3 w-3"/> OMNITRIX ONLINE */}
          {/* </span> */}
          <h1 className="mt-6 font-display text-5xl font-black uppercase leading-tight tracking-wider md:text-7xl">Es Hora de ser <span className="text-primary text-glow">Héroe</span></h1>
          {/* <p className="mt-6 text-lg text-muted-foreground">Dial in the DNA of over a million alien species. Meet the heroes, face the villains and discover the secrets of the Ben 10 universe.</p> */}
          <p className="mt-6 text-lg text-muted-foreground">Accede al ADN de los primeros alienígenas del universo de Ben 10, conoce a los héroes de esta aventura, a los malvados villanos y más.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/aliens" className="rounded-full">
              <Button className="glow flex px-4 py-2 h-fit w-fit">
                <img src="./img/omnitrix-icon.png" className="h-12 aspect-square"/>
                <span className="tracking-wider font-display text-xl">Explora los Aliens</span>
              </Button>
            </a>
            <a href="/villains" className="rounded-full">
              <Button variant={"outline"} className="glass flex px-4 py-2 h-fit w-fit">
                <img src="./img/omnitrix-icon.png" className="h-12 aspect-square"/>
                <span className="tracking-wider font-display text-xl">Conoce a los villanos</span>
              </Button>
            </a>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
