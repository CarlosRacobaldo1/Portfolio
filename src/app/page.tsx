import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Skills } from "../sections/Skills";
import { Resume } from "../sections/Resume";
import { Projects } from "../sections/Projects";

export default function Home() {
  return (
    <>
      <a
        className="fixed -top-25 left-5 z-50 bg-accent p-3.75 text-canvas focus:top-2.5"
        href="#sobre"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main className="page-width">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
