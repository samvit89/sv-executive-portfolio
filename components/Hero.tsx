import type { SiteContent } from "@/data/content";

export function Hero({ hero }: { hero: SiteContent["hero"] }) {
  return (
    <section id="top" className="bg-white/95">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:px-10 lg:pb-20 lg:pt-16">
        <div className="subtle-entry max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-alpineBlue">Executive Portfolio</p>
          <h1 className="font-serif text-4xl font-bold leading-[1.05] text-ink sm:text-6xl lg:text-7xl">{hero.name}</h1>
          <p className="mt-5 text-xl font-semibold text-executiveBlue sm:text-2xl lg:text-3xl">{hero.subtitle}</p>
          <div className="mt-7 space-y-5 text-base leading-8 text-slateText sm:text-lg">
            {hero.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {hero.actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={
                  action.primary
                    ? "rounded-md bg-executiveBlue px-5 py-3 text-sm font-semibold text-white transition hover:bg-alpineBlue"
                    : "rounded-md border border-line bg-white px-5 py-3 text-sm font-semibold text-executiveBlue transition hover:border-executiveBlue"
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
        <aside className="subtle-entry rounded-lg border border-line bg-mist/70 p-4 shadow-soft sm:p-5 lg:self-end">
          <div className="overflow-hidden rounded-md border border-executiveBlue/15 bg-white">
            <img
              src="/samuel-vitale-profile.png"
              alt="Samuel Vitale"
              className="aspect-[4/5] h-full w-full object-cover object-[50%_18%]"
            />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-ink">Location</p>
              <p className="mt-1 text-slateText">Switzerland</p>
            </div>
            <div>
              <p className="font-semibold text-ink">Focus</p>
              <p className="mt-1 text-slateText">Governance & Transformation</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
