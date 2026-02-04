import Link from "next/link";

import designs from "@/data/designs.json";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// export default function Page() {
//   return (
//     <div className="bg-red-600 text-white p-10 text-3xl">
//       TAILWIND FIXED
//     </div>
//   );
// }


export default function Home() {
  const featured = designs.slice(0, 6);
  const totalDesigns = designs.length;
  const topRating = Math.max(...designs.map((item) => item.rating));

  return (
    <div className="relative bg-white text-zinc-950">
      <main className="pt-14">
       <section className="relative flex h-[95svh] pb-45 items-center justify-center overflow-hidden bg-white dark:bg-zinc-950 px-6 pt-8">

  
  {/* Grid Background */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.15] dark:opacity-[0.25]"
    style={{
      backgroundImage: `
        linear-gradient(to right, rgba(0,0,0,0.5) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(0,0,0,0.5) 1px, transparent 1px)
      `,
      backgroundSize: "60px 60px",
    }}
  />

  {/* Dark mode grid */}
  <div
    className="pointer-events-none absolute inset-0 hidden dark:block opacity-30"
    style={{
      backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)
      `,
      backgroundSize: "60px 60px",
    }}
  />

  {/* Content */}
  <div className="relative z-10 text-center">
    <p className="text-xs uppercase tracking-[0.6em] text-zinc-500 dark:text-zinc-400">
      Design Inspiration Platform
    </p>

    <h1 className="mt-3 animate-lumina text-[clamp(3.5rem,16vw,12rem)] font-black leading-none tracking-[0.08em] text-black dark:text-white  ">
      LUMINA
    </h1>

    <p className="mt-4 text-sm font-medium text-zinc-600 dark:text-zinc-300 sm:text-base">
      Great design feels effortless, yet nothing is accidental.
    </p>
  </div>
</section>


        <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-16 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="border-zinc-200/80 text-zinc-600">
              Curated 2026
            </Badge>
            <Badge>Design Inspiration</Badge>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Discover exquisite interfaces that set the bar for modern web
                design.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                Lumina Gallery curates standout portfolios, landing pages, and
                digital experiences. Explore carefully crafted layouts, motion
                details, and typography-driven systems.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" asChild>
                  <Link href="/gallery">Explore gallery</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#featured">View featured picks</a>
                </Button>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div>
                  <p className="text-2xl font-semibold">{totalDesigns}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Curated sites
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">{topRating.toFixed(1)}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Top rating
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">14</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    New weekly
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">Global</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Talent
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-[32px] border border-zinc-200/60 bg-white/60 shadow-xl backdrop-blur" />
              <div className="relative grid gap-5 rounded-[28px] border border-zinc-200/60 bg-white/90 p-6 shadow-lg">
                {featured.slice(0, 3).map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.sitename}</p>
                      <p className="text-xs text-zinc-500">{item.designer}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {item.tags[0]}
                    </Badge>
                  </div>
                ))}
                <div className="rounded-2xl border border-dashed border-zinc-200/80 p-4 text-xs text-zinc-500">
                  New submissions reviewed every Tuesday and Friday.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="featured"
          className="mx-auto w-full max-w-6xl px-6 pb-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Featured picks
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Crafted for clarity and delight.
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/gallery">Browse all</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <Link
                key={item.slug}
                href={`/gallery/${item.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800/70 dark:bg-zinc-900/50"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.sitename}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{item.sitename}</h3>
                      <p className="text-sm text-zinc-500">
                        {item.designer}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-zinc-400">
                      {item.year}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <div className="rounded-3xl border border-zinc-200/70 bg-gradient-to-br from-zinc-50 via-white to-zinc-100 p-10 shadow-sm dark:border-zinc-800/70 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-2xl font-semibold">
                  Share your next standout project with Lumina.
                </h3>
                <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
                  We spotlight teams and creators who craft exceptional digital
                  experiences. Submit your latest work or bookmark inspirations
                  to revisit.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/gallery">Start browsing</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="mailto:hello@lumina.gallery">Contact curation</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
