import type { SiteContent } from "@/data/content";
import type { Language } from "@/data/translations";
import { languageLabels } from "@/data/translations";

type HeaderProps = {
  content: SiteContent;
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Header({ content, language, onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/92 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-10" aria-label="Primary navigation">
        <a href="#top" className="text-sm font-bold uppercase tracking-[0.18em] text-executiveBlue">
          SV
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slateText transition hover:text-executiveBlue">
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-md border border-line bg-white p-1" aria-label="Language switch">
            {(["en", "de"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onLanguageChange(item)}
                className={
                  language === item
                    ? "rounded px-2.5 py-1 text-xs font-bold text-white bg-executiveBlue"
                    : "rounded px-2.5 py-1 text-xs font-bold text-slateText transition hover:text-executiveBlue"
                }
              >
                {languageLabels[item]}
              </button>
            ))}
          </div>
          <a href="#contact" className="hidden rounded-md bg-executiveBlue px-4 py-2 text-sm font-semibold text-white transition hover:bg-alpineBlue sm:inline-flex">
            {content.navigation.find((item) => item.href === "#contact")?.label ?? "Contact"}
          </a>
        </div>
      </nav>
    </header>
  );
}
