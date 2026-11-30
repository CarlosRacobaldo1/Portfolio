import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Resume } from './sections/Resume';
import { Projects } from './sections/Projects';
export default function App() {
  return (<>
      <a className="skip-link" href="#sobre">Pular para o conteúdo</a>
    <Header />
      <main>
      <Hero />
      <About />
      <Skills />
      <Resume />
      <Projects />
    </main>
    <Footer />
  </>);
}
