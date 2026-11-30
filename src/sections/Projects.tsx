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
    <section id="projetos" className="section projects">
      <SectionLabel number="04">MEUS PROJETOS</SectionLabel>
      <div className="section-heading">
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
      <div className="filters" role="group" aria-label="Filtrar projetos">
        {projectFilters.map((category) => (
          <button
            key={category}
            aria-pressed={filter === category}
            className={filter === category ? "selected" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
            {category === "Todos" && (
              <span>{String(projects.length).padStart(2, "0")}</span>
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filtered.length} projetos exibidos
      </p>
      <div className="project-grid">
        {filtered.map((project) => (
          <ProjectCard key={project.repo} project={project} />
        ))}
      </div>
    </section>
  );
}
