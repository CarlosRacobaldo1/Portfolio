import { Code2, Database, Layers, BrainCircuit } from "lucide-react";
import { skills } from "../data/skills";
import { SectionLabel } from "../components/ui/SectionLabel";
import { TagList } from "../components/ui/TagList";
export function Skills() {
  const icons = [Code2, Database, Layers, BrainCircuit];
  return (
    <section id="competencias" className="section">
      <SectionLabel number="02">COMPETÊNCIAS TÉCNICAS</SectionLabel>
      <div className="mt-10 grid grid-cols-4 overflow-hidden rounded-lg border border-line max-[1051px]:grid-cols-2 max-[761px]:mt-7">
        {skills.map((skill, i) => {
          const Icon = icons[i];
          return (
            <article
              className="border-r border-line bg-[#151a13] px-5.75 pt-6.75 pb-7.25 last:border-r-0 max-[1051px]:nth-2:border-r-0 max-[1051px]:nth-[-n+2]:border-b max-[761px]:px-4.25 max-[761px]:py-5.5"
              key={skill.title}
            >
              <Icon
                className="mb-8.25 inline-block text-accent max-[761px]:mb-6.25"
                size={26}
                strokeWidth={1.4}
              />
              <h3 className="text-[16px] font-semibold tracking-[-0.4px] max-[761px]:text-[14px]">
                {skill.title}
              </h3>
              <TagList items={skill.items} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
