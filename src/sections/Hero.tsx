import { ArrowUpRight, ArrowDown, Download, MapPin } from "lucide-react";
export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> DESENVOLVEDOR FULL-STACK
          <span className="status-dot" /> GAME DEVELOPER
        </div>
        <p className="hero-intro">
          Olá, sou <strong>Carlos Henrique Racobaldo Luz Montes.</strong>
          <br />
          Desenvolvedor Full-Stack e GameDev formado em engenharia de
          computação.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#projetos">
            Explore meus projetos <ArrowUpRight size={19} />
          </a>
          <a
            className="text-link"
            href="/curriculo-carlos-racobaldo.pdf"
            download
          >
            Baixar currículo <Download size={17} />
          </a>
        </div>
        <div className="location">
          <MapPin size={14} /> Salvador, Bahia <span>·</span> Presencial,
          híbrido ou remoto
        </div>
      </div>
      <div
        className="hero-art"
        baria-label="Ilustração abstrata de conexões entre frontend, backend e inteligência artificial"
        role="img"
      >
        <img
          className="art-visual"
          src="../../public/aboutImage.svg"
          alt="aboutImage"
        />
      </div>
      <a className="scroll-note" href="#sobre">
        <ArrowDown size={15} /> Um pouco sobre minha jornada
      </a>
    </section>
  );
}
