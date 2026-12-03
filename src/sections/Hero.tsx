import Image from "next/image";
import { ArrowUpRight, ArrowDown, Download, MapPin } from "lucide-react";
export function Hero() {
  return (
    <section
      className="relative grid min-h-178.75 grid-cols-[1.15fr_1fr] items-center gap-6.5 px-12 pt-19.25 pb-23.75mmin-[1500px]:min-h-192.5mamax-[1051px]:gap-3.75ax-[1051px]:px-[30px] max-[761px]:min-h-0 max-[761px]:grid-cols-1 max-[761px]:gap-10 max-[761px]:px-5.5 max-[761px]:pt-12 max-[761px]:pb-17"
      id="inicio"
    >
      <div>
        <div className="eyebrow">
          <span className="size-1.75 rounded-full bg-accent shadow-[0_0_0_4px_#c4ef790b]" />{" "}
          DESENVOLVEDOR FULL-STACK
          <span className="size-1.75 rounded-full bg-accent shadow-[0_0_0_4px_#c4ef790b]" />{" "}
          GAME DEVELOPER
        </div>
        <p className="max-w-105 text-[16px] leading-[1.8] text-muted max-[761px]:text-[15px]">
          Olá, sou{" "}
          <strong className="font-medium text-[#eff2e8]">
            Carlos Henrique Racobaldo Luz Montes.
          </strong>
          <br />
          Desenvolvedor Full-Stack e GameDev formado em engenharia de
          computação.
        </p>
        <div className="my-7.5 flex items-center gap-6.25 max-[1051px]:flex-col max-[1051px]:items-start max-[1051px]:gap-3.75 max-[761px]:flex-row max-[761px]:items-center max-[761px]:gap-4.5">
          <a
            className="action-button bg-accent text-[#18220e]"
            href="#projetos"
          >
            Explore meus projetos <ArrowUpRight size={19} />
          </a>
          <a
            className="text-link max-[761px]:gap-1.75 max-[761px]:text-[11px]"
            href="/curriculo-carlos-racobaldo.pdf"
            download
          >
            Baixar currículo <Download size={17} />
          </a>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#8c9788] max-[761px]:flex-wrap max-[761px]:text-[9px]">
          <MapPin size={14} /> Salvador, Bahia <span className="mx-0.5">·</span>{" "}
          Presencial, híbrido ou remoto
        </div>
      </div>
      <div className="relative h-112.5 justify-self-center overflow-hidden rounded-[160px_160px_12px_12px] border border-[#293024] bg-[radial-gradient(ellipse_at_50%_50%,#b5ed7418,transparent_65%)] min-[1500px]:h-120 max-[1051px]:h-103.75 max-[761px]:h-83.75 max-[761px]:w-full max-[761px]:max-w-120 max-[761px]:rounded-[100px_100px_8px_8px]">
        <Image
          src="/aboutImage.svg"
          alt="Ilustração abstrata de conexões entre frontend, backend e inteligência artificial"
          width={433}
          height={576}
          className="max-w-none"
        />
      </div>
      <a
        className="absolute bottom-6.75 left-12 flex items-center gap-2.5 text-[10px] text-[#86927f] max-[1051px]:left-7.5 max-[761px]:bottom-6 max-[761px]:left-5.5"
        href="#sobre"
      >
        <ArrowDown size={15} /> Um pouco sobre minha jornada
      </a>
    </section>
  );
}
