'use client';

import Image from 'next/image';
import { useState } from "react";
import {ArrowUpRight,ArrowRight,Github, Linkedin,Mail,Check,Copy,} from "lucide-react";
import { profile } from "../../data/profile";
import { SectionLabel } from "../ui/SectionLabel";

export function Footer() {
  const [copyState, setCopyState] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("E-mail copiado!");
    } catch {
      setCopyState("Não foi possível copiar. Selecione o e-mail acima.");
    }
  }
  return (
    <footer id="contato" className="page-width border-t border-[#394431] bg-[#192015] px-12 pt-[68px] max-[1051px]:px-[30px] max-[761px]:px-[22px] max-[761px]:pt-[45px]">
      <div className="flex items-center justify-between gap-[25px] max-[761px]:items-end max-[761px]:gap-2.5">
        <div>
          <SectionLabel number="05">VAMOS CONVERSAR</SectionLabel>
          <h2 className="text-[46px] max-[1051px]:text-[38px] max-[761px]:text-[30px]">
            Meus contatos.
          </h2>
        </div>
        <a
          className="grid size-[88px] place-items-center rounded-full bg-accent text-[#1c2c12] transition-[rotate] duration-200 hover:rotate-12 max-[761px]:size-[58px] max-[761px]:shrink-0"
          href={`mailto:${profile.email}`}
          aria-label="Enviar e-mail para Carlos"
        >
          <ArrowUpRight size={43} strokeWidth={1.4} className="max-[761px]:w-[30px]" />
        </a>
      </div>
      <div className="mt-10 mb-[50px] flex flex-wrap justify-between gap-7 max-[761px]:mt-[29px] max-[761px]:mb-10 max-[761px]:gap-8">
        <div className="relative flex items-center gap-3.5">
          <a className="border-b border-[#6c7d5d] pb-[5px] text-[17px] max-[761px]:text-[15px]" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button
            className="p-[7px] text-[#a9ba9a]"
            onClick={copyEmail}
            aria-label="Copiar e-mail"
          >
            {copyState === "E-mail copiado!" ? (
              <Check size={17} />
            ) : (
              <Copy size={17} />
            )}
          </button>
          <span role="status" className="absolute top-[37px] text-[10px] text-accent">{copyState}</span>
        </div>
        <div className="flex items-center gap-6 text-[11px] text-[#c1cdb7] max-[761px]:gap-[22px] [&>a]:flex [&>a]:items-center [&>a]:gap-2 [&>a:hover]:text-accent">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub <ArrowUpRight size={14} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} /> E-mail <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#35412c] py-7 max-[761px]:flex-wrap max-[761px]:gap-[15px]">
        <a href="#inicio" aria-label="Carlos Racobaldo, início">
          <Image src="/logoV3.svg" alt="" width={40} height={40} />
        </a>
        <a href="#inicio" className="flex items-center gap-3 text-[10px] text-[#acbca0]">
          Voltar ao topo <ArrowRight size={15} className="-rotate-90" />
        </a>
      </div>
    </footer>
  );
}
