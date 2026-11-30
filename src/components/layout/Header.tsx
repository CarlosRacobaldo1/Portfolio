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
    <header className="header">
      <a href="#inicio" className="brand" aria-label="Carlos Racobaldo, início">
        <img src="../../../public/logoV3.svg" alt="Logo do site" width="100" height="100" />
      </a>
      <button
        className="menu-toggle"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="navigation"
        className={open ? "nav open" : "nav"}
        aria-label="Navegação principal"
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="nav-contact"
          href="#contato"
          onClick={() => setOpen(false)}
        >
          Contatos<ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
