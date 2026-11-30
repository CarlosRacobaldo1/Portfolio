import { Download, GraduationCap } from "lucide-react";
import { experience, courses } from "../data/resume";
import { SectionLabel } from "../components/ui/SectionLabel";
export function Resume() {
  return (
    <section id="curriculo" className="section resume">
      <div className="resume-intro">
        <SectionLabel number="03">CURRÍCULO</SectionLabel>
        <h2>Minha trajetória</h2>
        <a
          className="button secondary"
          href="/curriculo-carlos-racobaldo.pdf"
          download
        >
          Currículo completo <Download size={17} />
        </a>
        <div className="education">
          <GraduationCap size={25} />
          <div>
            <h3>Engenharia da Computação</h3>
            <p>SENAI CIMATEC</p>
            <span>Bacharelado · 2021 — 2025</span>
          </div>
        </div>
      </div>
      <div>
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.company}>
              <span className="timeline-dot" />
              <div className="date">{job.date}</div>
              <h3>{job.role}</h3>
              <h4>{job.company}</h4>
              <p>{job.text}</p>
            </article>
          ))}
        </div>
        <details className="certifications">
          <summary>
            Cursos e qualificações{" "}
            <span>{String(courses.length).padStart(2, "0")}</span>
          </summary>
          <ul>
            {courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
