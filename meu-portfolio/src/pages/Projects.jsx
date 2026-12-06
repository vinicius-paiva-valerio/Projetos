import { projects } from "../data/projects";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <section className="container section">
      <h1>
        <span className="gradient-text">Projetos</span>
      </h1>
      <p className="lead">Uma seleção dos meus trabalhos e estudos de caso.</p>

      <div className="project-grid">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 120}>
            <ProjectCard project={p} index={i + 1} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}