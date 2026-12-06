import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Faq from "../components/Faq";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";

const servicos = [
  "Pesquisa com usuários",
  "Design de aplicativos",
  "Design de sites",
  "Design System",
  "Prototipação e testes",
];

export default function Home() {
  return (
    <>
      <section className="container hero">
        <span className="badge">● Disponível para projetos</span>
        <h1>
          UX <span className="gradient-text">Designer</span>
        </h1>
        <p className="lead">
          Olá, sou designer focado em criar experiências digitais claras,
          úteis e agradáveis de usar.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="btn">
            Vamos conversar
          </Link>
          <Link to="/projects" className="btn btn-outline">
            Explorar projetos
          </Link>
        </div>
      </section>

      <section className="container section">
        <div className="grid">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 120}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <p className="center">
          <Link to="/projects" className="link">
            Ver todos os projetos →
          </Link>
        </p>
      </section>

      <section className="container section two-col">
        <Reveal>
          <span className="eyebrow">• Meus serviços</span>
          <ul className="services">
            {servicos.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Link to="/about" className="link">
            Sobre mim →
          </Link>
        </Reveal>
        <Reveal delay={150}>
          <span className="eyebrow">• Perguntas frequentes</span>
          <h2>Está pensando em contratar um serviço? Veja como funciona.</h2>
          <Faq />
        </Reveal>
      </section>

      <section className="container section cta">
        <Reveal>
          <h2>
            Tem alguma <span className="gradient-text">ideia</span> em mente?
          </h2>
          <Link to="/contact" className="btn">
            Vamos conversar
          </Link>
        </Reveal>
      </section>
    </>
  );
}