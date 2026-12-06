import { Link } from "react-router-dom";

export default function ProjectCard({ project, index }) {
  const numero = index ? String(index).padStart(2, "0") : null;

  const acompanharMouse = (e) => {
    const caixa = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - caixa.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - caixa.top}px`);
  };

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="pcard"
      onMouseMove={acompanharMouse}
    >
      <div className="pcard-media">
        {project.cover ? (
          <img src={project.cover} alt={project.title} loading="lazy" />
        ) : (
          <div className="pcard-placeholder">
            <span>{numero || "→"}</span>
          </div>
        )}
        <span className="pcard-cat">{project.category}</span>
      </div>

      <div className="pcard-body">
        <div className="pcard-meta">
          <span>{project.year}</span>
          {project.role && <span>{project.role}</span>}
        </div>

        <h3>{project.title}</h3>
        <p className="pcard-summary">{project.summary}</p>

        <div className="pcard-foot">
          <ul className="pcard-tags">
            {project.tags &&
              project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <span className="pcard-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </Link>
  );
}