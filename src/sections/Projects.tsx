"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import { projects, projectFilters } from "../data/projects";
import type { ProjectFilter } from "../types/portfolio";
import { SectionLabel } from "../components/ui/SectionLabel";
import { ProjectCard } from "../components/projects/ProjectCard";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("Todos");
  const filtered = projects.filter(
    (project) => filter === "Todos" || project.category === filter,
  );

  return (
    <section id="projetos" className="section min-[1051px]:pb-25">
      <SectionLabel number="04">MEUS PROJETOS</SectionLabel>
      <div className="mb-10 flex items-end justify-between gap-7.5 max-[761px]:mb-7 max-[761px]:flex-col max-[761px]:items-start max-[761px]:gap-5">
        <h2> Cheque outros repositórios no GitHub </h2>
        <a
          className="text-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          Todos no GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div
        className="mb-7 flex gap-2"
        role="group"
        aria-label="Filtrar projetos"
      >
        {projectFilters.map((category) => (
          <button
            key={category}
            aria-pressed={filter === category}
            className="rounded-[5px] border border-line px-3.75 py-2.5 text-[11px] text-[#a0ad96] aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-[#1b2811] max-[761px]:px-3.25"
            onClick={() => setFilter(category)}
          >
            {category}
            {category === "Todos" && (
              <span className="ml-3 text-[9px] opacity-65">
                {String(projects.length).padStart(2, "0")}
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filtered.length} projetos exibidos
      </p>
      <div className="grid grid-cols-2 gap-x-7 gap-y-11.25 max-[761px]:grid-cols-1 max-[761px]:gap-8.75">
        {filtered.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
