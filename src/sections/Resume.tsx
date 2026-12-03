import { Download, GraduationCap } from "lucide-react";
import { experience, courses } from "../data/resume";
import { SectionLabel } from "../components/ui/SectionLabel";
export function Resume() {
  return (
    <section
      id="curriculo"
      className="section grid grid-cols-[1fr_1.2fr] gap-20 max-[1051px]:gap-10 max-[761px]:grid-cols-1 max-[761px]:gap-7.5"
    >
      <div>
        <SectionLabel number="03">CURRÍCULO</SectionLabel>
        <h2>Minha trajetória</h2>
        <a
          className="action-button border border-[#56604c] text-[#eff2e8]"
          href="/curriculo-carlos-racobaldo.pdf"
          download
        >
          Currículo completo <Download size={17} />
        </a>
        <div className="mt-12.75 flex gap-3.75 border-t border-line pt-7 text-accent max-[761px]:mt-7">
          <GraduationCap size={25} />
          <div>
            <h3 className="text-[14px] font-medium text-[#e4eadd]">
              Engenharia da Computação
            </h3>
            <p className="my-1.75 text-[12px] text-[#a7b19f]">SENAI CIMATEC</p>
            <span className="text-[11px] text-[#7f8d76]">
              Bacharelado · 2021 — 2025
            </span>
          </div>
        </div>
      </div>
      <div>
        <div className="ml-1.25 border-l border-[#3a452f] max-[761px]:mt-2.5">
          {experience.map((job) => (
            <article key={job.id} className="relative pb-8.5 pl-7 last:pb-2">
              <span
                className="absolute top-0.75 -left-1 size-1.75 rounded-full bg-accent shadow-[0_0_0_6px_var(--color-canvas)]"
                aria-hidden="true"
              />
              <div className="mb-3 text-[9px] tracking-[1.6px] text-[#a7be8e]">
                {job.date}
              </div>
              <h3 className="text-[20px] font-medium tracking-[-0.5px]">
                {job.role}
              </h3>
              <h4 className="mt-1.75 mb-3.25 text-[12px] text-[#c5cdbf]">
                {job.company}
              </h4>
              <p className="text-[12px] leading-[1.9] text-[#8f9c87]">
                {job.text}
              </p>
            </article>
          ))}
        </div>
        <details className="mt-7.5 border-y border-line py-5 text-[13px]">
          <summary>
            Cursos e qualificações{" "}
            <span className="float-right text-[11px] text-accent">
              {String(courses.length).padStart(2, "0")}
            </span>
          </summary>
          <ul className="mt-3.25 list-disc pl-5 text-[12px] leading-[1.7] text-muted">
            {courses.map((course) => (
              <li key={course} className="mb-3">
                {course}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
