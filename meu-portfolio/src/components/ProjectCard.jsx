import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <div className="card-img">
        {project.cover && (
          <img src={project.cover} alt={project.title} loading="lazy" />
        )}
      </div>
      <h3>{project.title}</h3>
      <p className="muted">
        {project.category} · {project.year}
      </p>
    </Link>
  );
}