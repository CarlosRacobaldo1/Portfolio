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
    <footer id="contato">
      <div className="contact-top">
        <div>
          <SectionLabel number="05">VAMOS CONVERSAR</SectionLabel>
          <h2>
            Meus contatos.
          </h2>
        </div>
        <a
          className="contact-circle"
          href={`mailto:${profile.email}`}
          aria-label="Enviar e-mail para Carlos"
        >
          <ArrowUpRight size={43} strokeWidth={1.4} />
        </a>
      </div>
      <div className="contact-links">
        <div className="email-group">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button
            className="copy-button"
            onClick={copyEmail}
            aria-label="Copiar e-mail"
          >
            {copyState === "E-mail copiado!" ? (
              <Check size={17} />
            ) : (
              <Copy size={17} />
            )}
          </button>
          <span role="status">{copyState}</span>
        </div>
        <div className="socials">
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
      <div className="footer-bottom">
        <a className="brand" href="#inicio">
          <img src="../../../public/logoV3.svg" alt="Logo do site" width="40" height="40" />
        </a>
        <a href="#inicio">
          Voltar ao topo <ArrowRight size={15} className="up-arrow" />
        </a>
      </div>
    </footer>
  );
}
