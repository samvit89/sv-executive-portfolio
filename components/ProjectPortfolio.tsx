"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/Card";
import type { SiteContent } from "@/data/content";
import type { Language } from "@/data/translations";
import { germanTranslations } from "@/data/translations";

type Project = SiteContent["projects"]["items"][number];

type ProjectPortfolioProps = {
  projects: Project[];
  filters: string[];
  language: Language;
};

export function ProjectPortfolio({ projects, filters, language }: ProjectPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState(filters[0] ?? "All");
  const [activeIndex, setActiveIndex] = useState(0);
  const label = (text: string) => (language === "de" ? germanTranslations[text] ?? text : text);
  const allFilter = filters[0] ?? "All";

  const visibleProjects = useMemo(() => {
    if (activeFilter === allFilter) {
      return projects;
    }

    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter, allFilter, projects]);

  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    setActiveFilter(allFilter);
  }, [allFilter]);

  function showPreviousProject() {
    setActiveIndex((current) => (current === 0 ? visibleProjects.length - 1 : current - 1));
  }

  function showNextProject() {
    setActiveIndex((current) => (current + 1) % visibleProjects.length);
  }

  if (!activeProject) {
    return null;
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap gap-2" aria-label="Project category filters">
        {filters.map((filter) => {
          const isActive = filter === activeFilter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={
                isActive
                  ? "rounded-full border border-executiveBlue bg-executiveBlue px-4 py-2 text-sm font-semibold text-white transition"
                  : "rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slateText transition hover:border-executiveBlue hover:text-executiveBlue"
              }
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slateText">
          {label("Project")} {activeIndex + 1} {label("of")} {visibleProjects.length}
          {activeFilter !== allFilter ? ` ${label("in")} ${activeFilter}` : ` ${label("selected from")} ${projects.length}`}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={showPreviousProject}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-white text-lg font-semibold text-executiveBlue transition hover:border-executiveBlue"
            aria-label="Show previous project"
          >
            {"<"}
          </button>
          <button
            type="button"
            onClick={showNextProject}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-executiveBlue bg-executiveBlue text-lg font-semibold text-white transition hover:bg-alpineBlue"
            aria-label="Show next project"
          >
            {">"}
          </button>
        </div>
      </div>

      <Card title={activeProject.title}>
        <dl className="grid gap-5 lg:grid-cols-2">
          <ProjectField label={label("Problem")} value={activeProject.problem} />
          <ProjectField label={label("My Role")} value={activeProject.role} />
          <ProjectField label={label("What I Structured")} value={activeProject.structured} />
          <ProjectField label={label("Value Created")} value={activeProject.value} />
        </dl>

        <div className="mt-6 grid gap-4 border-t border-line pt-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-alpineBlue">{label("Skills Shown")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeProject.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-line bg-mist/60 px-3 py-1 text-xs font-medium text-ink">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-alpineBlue">{label("Category Tags")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeProject.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-executiveBlue/20 bg-executiveBlue/5 px-3 py-1 text-xs font-semibold text-executiveBlue"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Project quick selection">
        {visibleProjects.map((project, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={project.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={
                isActive
                  ? "min-w-[14rem] rounded-lg border border-executiveBlue bg-executiveBlue px-4 py-3 text-left text-sm font-semibold leading-5 text-white"
                  : "min-w-[14rem] rounded-lg border border-line bg-white px-4 py-3 text-left text-sm font-medium leading-5 text-slateText transition hover:border-executiveBlue hover:text-executiveBlue"
              }
            >
              {project.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProjectField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.14em] text-alpineBlue">{label}</dt>
      <dd className="mt-2 text-sm leading-6 text-slateText">{value}</dd>
    </div>
  );
}
