'use client';

import Image from 'next/image';
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigationLinks as links } from "../../data/navigation";
import { useActiveSection } from "../../hooks/useActiveSection";

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links);
  
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="page-width sticky top-0 z-20 flex h-24 items-center justify-between border-b border-line bg-[#101310f2] px-12 backdrop-blur-[16px] max-[1051px]:px-[30px] max-[761px]:h-[76px] max-[761px]:px-[22px]">
      <a href="#inicio" aria-label="Carlos Racobaldo, início">
        <Image src="/logoV3.svg" alt="" width={100} height={100} />
      </a>
      <button
        className="hidden place-items-center rounded-[5px] border border-[#3c4634] p-2 text-[#e4ecdf] max-[761px]:grid"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="navigation"
        className={`flex items-center gap-[31px] text-[13px] max-[1051px]:gap-5 max-[761px]:absolute max-[761px]:inset-x-0 max-[761px]:top-[76px] max-[761px]:flex-col max-[761px]:items-stretch max-[761px]:gap-1.5 max-[761px]:border-b max-[761px]:border-line max-[761px]:bg-[#192015] max-[761px]:p-6 ${open ? "" : "max-[761px]:hidden"}`}
        aria-label="Navegação principal"
      >
        {links.map((link) => (
          <a
            className="text-[#bac1b6] transition-colors duration-200 hover:text-accent aria-[current=location]:text-accent max-[761px]:px-[5px] max-[761px]:py-3.5"
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="ml-2.5 flex items-center gap-5 rounded-md border border-[#515a49] px-[17px] py-3 text-[#edf2e8] max-[1051px]:ml-0 max-[761px]:mt-2 max-[761px]:justify-between max-[761px]:px-[5px] max-[761px]:py-3.5"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          Contatos<ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
