"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/Card";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
import { Section } from "@/components/Section";
import { TagList } from "@/components/TagList";
import { TextBlock } from "@/components/TextBlock";
import { siteContent } from "@/data/content";
import type { Language } from "@/data/translations";
import { germanTranslations, translateValue } from "@/data/translations";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const content = useMemo(() => translateValue(siteContent, language) as typeof siteContent, [language]);
  const label = (text: string) => (language === "de" ? germanTranslations[text] ?? text : text);

  return (
    <main>
      <Header content={content} language={language} onLanguageChange={setLanguage} />
      <Hero hero={content.hero} />

      <Section id="profile" eyebrow="Positioning" title={content.profile.heading} icon="profile">
        <div className="space-y-8">
          <TextBlock paragraphs={content.profile.paragraphs} />
          <div className="grid gap-4 sm:grid-cols-2">
            {content.profile.highlights.map((highlight) => (
              <Card key={highlight} compact>
                <p className="text-base font-semibold leading-7 text-ink">{highlight}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section title={content.positioning.heading} muted icon="structure">
        <div className="space-y-8">
          <TextBlock paragraphs={content.positioning.paragraphs} />
          <div className="grid gap-4 sm:grid-cols-2">
            {content.positioning.cards.map((card) => (
              <Card key={card.title} title={card.title} compact>
                <p className="text-sm leading-7 text-slateText">{card.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section title={content.biography.heading} muted icon="journey">
        <TextBlock paragraphs={content.biography.paragraphs} />
      </Section>

      <Section title={content.signatureStrengths.heading} icon="strengths">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.signatureStrengths.intro}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.signatureStrengths.cards.map((card) => (
              <Card key={card.title} title={card.title} compact>
                <p className="text-sm leading-7 text-slateText">{card.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section id="capabilities" eyebrow="Map" title={content.capabilities.heading} icon="map">
        <div className="grid gap-5 md:grid-cols-2">
          {content.capabilities.groups.map((group) => (
            <Card key={group.title} title={group.title}>
              <ul className="space-y-2 text-sm leading-6 text-slateText">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-alpineBlue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="portfolio" eyebrow="Proof of Work" title={content.projects.heading} muted icon="portfolio">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.projects.intro}</p>
          <ProjectPortfolio projects={content.projects.items} filters={content.projects.filters} language={language} />
        </div>
      </Section>

      <Section id="principles" eyebrow="Leadership" title={content.leadership.heading} icon="leadership">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.leadership.intro}</p>
          <TagList items={content.leadership.principles} />
        </div>
      </Section>

      <Section title={content.teaching.heading} muted icon="teaching">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.teaching.text}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.teaching.cards.map((card) => (
              <Card key={card} compact>
                <p className="font-semibold leading-7 text-ink">{card}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section title={content.lab.heading} icon="lab">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.lab.text}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.lab.cards.map((card) => (
              <Card key={card} compact>
                <p className="leading-7 text-slateText">{card}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section title={content.personality.heading} muted icon="person">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.personality.text}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {content.personality.traits.map((principle) => (
              <div key={principle} className="rounded-lg border border-line bg-white px-5 py-4 text-sm font-medium leading-6 text-ink">
                {principle}
              </div>
            ))}
          </div>
          <p className="border-l-4 border-signal bg-white px-5 py-4 text-sm leading-7 text-slateText">{content.personality.note}</p>
        </div>
      </Section>

      <Section title={content.personalDimension.heading} icon="profile">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.personalDimension.intro}</p>
          <div className="grid gap-5 lg:grid-cols-2">
            {content.personalDimension.sides.map((side, index) => (
              <Card key={side.title} title={side.title}>
                <div className="space-y-5">
                  <p className="text-sm leading-7 text-slateText">{side.text}</p>
                  <TagList items={side.traits} tone={index === 1 ? "green" : "blue"} />
                </div>
              </Card>
            ))}
          </div>
          <div className="rounded-lg border border-line bg-white/90 p-6 shadow-soft">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-alpineBlue">{label("Soft Skills in Practice")}</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {content.personalDimension.softSkills.map((skill) => (
                <li key={skill} className="flex gap-3 text-sm leading-6 text-slateText">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title={content.value.heading} icon="value">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.value.text}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.value.problems.map((problem) => (
              <Card key={problem} compact>
                <p className="font-semibold leading-7 text-ink">{problem}</p>
              </Card>
            ))}
          </div>
          <div className="rounded-lg border border-executiveBlue/20 bg-executiveBlue px-6 py-7 text-white">
            <p className="text-xl font-semibold leading-8">{content.value.cta}</p>
            <a
              href="#contact"
              className="mt-5 inline-flex rounded-md bg-white px-5 py-3 text-sm font-semibold text-executiveBlue transition hover:bg-mist"
            >
              {label("Contact Me")}
            </a>
          </div>
        </div>
      </Section>

      <Section title={content.feedback.heading} muted icon="feedback">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slateText">{content.feedback.intro}</p>
          <div className="grid gap-5 md:grid-cols-2">
            {content.feedback.items.map((item) => (
              <Card key={item.quote} compact>
                <blockquote className="text-base leading-8 text-ink">"{item.quote}"</blockquote>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-executiveBlue">{item.source}</p>
                  <p className="mt-1 text-sm text-slateText">{item.context}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title={content.contact.heading} muted icon="contact">
        <div className="grid gap-5 md:grid-cols-2">
          <Card title={content.contact.name}>
            <dl className="space-y-4 text-sm leading-6 text-slateText">
              <div>
                <dt className="font-semibold text-ink">{label("Location")}</dt>
                <dd>{content.contact.location}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{label("Email")}</dt>
                <dd>{content.contact.email}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{label("LinkedIn")}</dt>
                <dd>{content.contact.linkedin}</dd>
              </div>
            </dl>
          </Card>
          <Card title={label("CV Download")}>
            <p className="text-sm leading-7 text-slateText">{content.contact.cv}</p>
            <a
              href="#contact"
              aria-disabled="true"
              className="mt-5 inline-flex cursor-not-allowed rounded-md border border-line px-5 py-3 text-sm font-semibold text-slateText"
            >
              {label("CV placeholder")}
            </a>
          </Card>
        </div>
      </Section>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slateText sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>Samuel Vitale</p>
          <p>Technology. Governance. Transformation.</p>
        </div>
      </footer>
    </main>
  );
}
