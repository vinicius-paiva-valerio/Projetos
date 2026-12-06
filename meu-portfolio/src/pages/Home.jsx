import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Reveal from "../components/Reveal";
import BentoGrid from "../components/BentoGrid";
import Companies from "../components/Companies";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <>
      <section className="container hero">
        <span className="badge">● Disponível para novas oportunidades</span>
        <h1>
          UX <span className="gradient-text">Designer</span>
        </h1>
        <p className="lead">
          Olá, sou designer focado em criar experiências digitais claras,
          úteis e agradáveis de usar.
        </p>
        <div className="hero-actions">
          <Link to="/projects" className="btn">
            Explorar projetos
          </Link>
        </div>
      </section>

      <section className="container section">
        <Reveal>
          <span className="eyebrow">• Projetos em destaque</span>
          <h2 className="section-title">
            Alguns dos meus <span className="gradient-text">trabalhos</span>
          </h2>
        </Reveal>

        <BentoGrid projects={projects} />

        <p className="center">
          <Link to="/projects" className="link">
            Ver todos os projetos →
          </Link>
        </p>
      </section>

      <Companies />
      <Skills />
    </>
  );
}