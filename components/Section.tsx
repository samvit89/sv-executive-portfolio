import { SectionIcon } from "@/components/SectionIcon";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  muted?: boolean;
  icon?: React.ComponentProps<typeof SectionIcon>["name"];
};

export function Section({ id, eyebrow, title, children, muted = false, icon }: SectionProps) {
  return (
    <section id={id} className={`section-anchor border-t border-line ${muted ? "bg-mist/80" : "bg-white/95"}`}>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:gap-10 lg:grid-cols-[0.78fr_1.62fr] lg:px-10 lg:py-24">
        <div className="w-full min-w-0 max-w-sm">
          {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-alpineBlue">{eyebrow}</p> : null}
          <h2 className="break-words font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl lg:text-4xl">{title}</h2>
          {icon ? <div className="mt-5"><SectionIcon name={icon} /></div> : null}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
