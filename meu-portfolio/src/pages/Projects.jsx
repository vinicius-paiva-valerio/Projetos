import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="container section">
      <h1>Projetos</h1>
      <p className="lead">Uma seleção dos meus trabalhos e estudos de caso.</p>
      <div className="grid">
        {projects.map((p) => (
          <Link to={`/projects/${p.slug}`} key={p.slug} className="card">
            <div className="card-img" />
            <h3>{p.title}</h3>
            <p className="muted">
              {p.category} · {p.year}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}