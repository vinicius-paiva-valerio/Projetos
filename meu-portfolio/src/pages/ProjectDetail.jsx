import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((item) => item.slug === slug);

  if (!p) {
    return (
      <section className="container section">
        <h1>Projeto não encontrado</h1>
        <Link to="/projects" className="link">
          ← Voltar aos projetos
        </Link>
      </section>
    );
  }

  return (
    <article className="container section narrow">
      <Link to="/projects" className="link">
        ← Voltar
      </Link>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>

      <div className="meta">
        <div>
          <h4>Função</h4>
          <p>{p.role}</p>
        </div>
        <div>
          <h4>Duração</h4>
          <p>{p.duration}</p>
        </div>
        <div>
          <h4>Ano</h4>
          <p>{p.year}</p>
        </div>
        <div>
          <h4>Categoria</h4>
          <p>{p.category}</p>
        </div>
      </div>

      <div className="cover">
        {p.cover && <img src={p.cover} alt={p.title} />}
      </div>
      <h2>O problema</h2>
      <p>{p.problem}</p>
      <h2>O processo</h2>
      <p>{p.process}</p>
      <h2>O resultado</h2>
      <p>{p.result}</p>
    </article>
  );
}