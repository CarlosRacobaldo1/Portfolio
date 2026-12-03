import { SectionLabel } from "../components/ui/SectionLabel";
export function About() {
  return (
    <section
      id="sobre"
      className="section grid grid-cols-2 gap-17.5 max-[1051px]:gap-8.75 max-[761px]:grid-cols-1 max-[761px]:gap-7.5"
    >
      <div>
        <SectionLabel number="01">SOBRE MIM</SectionLabel>
      </div>
      <div className="text-[14px] leading-[1.9] text-[#aab4a4] max-[761px]:text-[13px] [&>p]:mb-4.25 [&_strong]:font-medium [&_strong]:text-[#e5ecdf]">
        <p>
          Sou Carlos Henrique Racobaldo Luz Montes, desenvolvedor Full-Stack e
          GameDev formado em Engenharia da Computação pela{" "}
          <strong>Universidade SENAI CIMATEC</strong> experiência em
          desenvolvimento web, desde o design de componentes no frontend até a
          integração de serviços no backend.
        </p>
        <p>
          No frontend, trabalho com React, TypeScript e Tailwind CSS, além de
          ter uma base sólida em Angular e JavaScript. No backend, tenho
          experiência no desenvolvimento de APIs REST, utilizando Python, Java e
          C# para soluções complementares.
        </p>
        <p>
          Utilizo Git e GitHub para controle de versão e Docker para
          containerização. Além disso, tenho familiaridade com bancos de dados
          relacionais (PostgreSQL, MySQL) e não relacionais (MongoDB),
          ferramentas de gestão de tarefas como Jira e Trello, vibe coding e
          Spec-Driven Development.
        </p>
        <div className="mt-7 flex gap-12.5 border-t border-line pt-6 text-[11px] leading-normal text-[#8d9a86] max-[761px]:gap-9 [&>span]:grid [&>span]:gap-1.75 [&_strong]:text-[13px]">
          <span>
            <strong>Salvador, BA</strong>Base no Brasil
          </span>
          <span>
            <strong>Inglês avançado</strong>Português nativo
          </span>
        </div>
      </div>
    </section>
  );
}
