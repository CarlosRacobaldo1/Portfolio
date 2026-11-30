import { Code2, Database, Layers, BrainCircuit } from 'lucide-react';
import { skills } from '../data/skills';
import { SectionLabel } from '../components/ui/SectionLabel';
import { TagList } from '../components/ui/TagList';
export function Skills() {
  const icons = [Code2, Database, Layers, BrainCircuit];
  return <section id="competencias" className="section">
      <SectionLabel number="02">COMPETÊNCIAS TÉCNICAS</SectionLabel>
      <div className="section-heading">
    </div>
      <div className="skills-grid">{skills.map((skill, i) => {
      const Icon = icons[i];
      return <article className="skill" key={skill.title}>
        <Icon className="skill-icon" size={26} strokeWidth={1.4}/>
          <h3>{skill.title}</h3>
        <TagList items={skill.items}/>
      </article>;
    })}</div>
  </section>;
}
