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
    <article>
      {link ? (
        <a
          className="group relative block overflow-hidden rounded-lg"
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ver ${name} no ${link.platform}`}
        >
          <ProjectVisual type={visual} />
          <span
            className="absolute top-4.25 right-4.25 grid size-9 place-items-center rounded-full border border-[#ffffff30] bg-[#1013108a]"
            aria-hidden="true"
          >
            <ArrowUpRight size={24} />
          </span>
        </a>
      ) : (
        <div className="relative block overflow-hidden rounded-lg">
          <ProjectVisual type={visual} />
        </div>
      )}

      <div className="mt-5.75 mb-2.5 text-[8px] tracking-[1.8px] text-[#98aa88]">
        {subtitle}
      </div>
      <h3 className="text-[24px] font-medium tracking-[-0.6px]">
        {link ? (
          <a
            className="hover:text-accent"
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            {name}
          </a>
        ) : (
          name
        )}
      </h3>
      <p className="mt-3.25 mb-4.5 max-w-107.5 text-[12px] leading-[1.8] text-[#9ba893] max-[761px]:max-w-none">
        {description}
      </p>
      <TagList items={tags} />
    </article>
  );
}
