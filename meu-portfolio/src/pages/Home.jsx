import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Faq from "../components/Faq";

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
        <h1>UX Designer</h1>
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
          {projects.slice(0, 3).map((p) => (
            <Link to={`/projects/${p.slug}`} key={p.slug} className="card">
              <div className="card-img" />
              <h3>{p.title}</h3>
              <p className="muted">
                {p.category} · {p.year}
              </p>
            </Link>
          ))}
        </div>
        <p className="center">
          <Link to="/projects" className="link">
            Ver todos os projetos →
          </Link>
        </p>
      </section>

      <section className="container section two-col">
        <div>
          <span className="eyebrow">• Meus serviços</span>
          <ul className="services">
            {servicos.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Link to="/about" className="link">
            Sobre mim →
          </Link>
        </div>
        <div>
          <span className="eyebrow">• Perguntas frequentes</span>
          <h2>Está pensando em contratar um serviço? Veja como funciona.</h2>
          <Faq />
        </div>
      </section>

      <section className="container section cta">
        <h2>Tem alguma ideia em mente?</h2>
        <Link to="/contact" className="btn">
          Vamos conversar
        </Link>
      </section>
    </>
  );
}