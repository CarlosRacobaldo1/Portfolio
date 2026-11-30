import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import type { Project } from "../../types/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { TagList } from "../ui/TagList";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { name, repo, itch, visual, subtitle, description, tags } = project;

  const link = itch
    ? { href: `${profile.itch}/${itch}`, platform: "itch.io" }
    : repo
      ? { href: `${profile.github}/${repo}`, platform: "GitHub" }
      : null;

  return (
    <article className="project">
      {link ? (
        <a
          className="project-image-link"
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ver ${name} no ${link.platform}`}
        >
          <ProjectVisual type={visual} />
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRight size={24} />
          </span>
        </a>
      ) : (
        <div className="project-image-link">
          <ProjectVisual type={visual} />
        </div>
      )}

      <div className="project-subtitle">{subtitle}</div>
      <h3>
        {link ? (
          <a href={link.href} target="_blank" rel="noreferrer">
            {name}
          </a>
        ) : (
          name
        )}
      </h3>
      <p>{description}</p>
      <TagList items={tags} />
    </article>
  );
}
