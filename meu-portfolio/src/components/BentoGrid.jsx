import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Tile({ project, n }) {
  const numero = String(n).padStart(2, "0");
  const temCapa = Boolean(project.cover);

  const acompanharMouse = (e) => {
    const caixa = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - caixa.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - caixa.top}px`);
  };

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`btile i-${n} ${temCapa ? "has-cover" : ""}`}
      style={{ "--d": `${(n - 1) * 120}ms` }}
      onMouseMove={acompanharMouse}
    >
      {temCapa ? (
        <>
          <img
            className="btile-media"
            src={project.cover}
            alt={project.title}
            loading="lazy"
          />
          <img
            className="btile-full"
            src={project.cover}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </>
      ) : (
        <div className="btile-placeholder">
          <span>{numero}</span>
        </div>
      )}

      <div className="btile-top">
        <span className="btile-cat">{project.category}</span>
        <span className="btile-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <div className="btile-bottom">
        <div className="btile-meta">
          <span>{project.year}</span>
          {project.role && <span>{project.role}</span>}
        </div>

        <h3>{project.title}</h3>
        <p className="btile-summary">{project.summary}</p>

        {project.tags && (
          <ul className="btile-tags">
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}

export default function BentoGrid({ projects }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);
  const lista = (projects || []).slice(0, 5);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Garantia: se o aviso de rolagem não vier, mostra mesmo assim
    const garantia = setTimeout(() => setVisivel(true), 1000);

    if (!("IntersectionObserver" in window)) {
      setVisivel(true);
      return () => clearTimeout(garantia);
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observador.observe(el);

    return () => {
      clearTimeout(garantia);
      observador.disconnect();
    };
  }, []);

  if (lista.length === 0) {
    return <p className="muted">Em breve, novos projetos por aqui.</p>;
  }

  return (
    <div
      ref={ref}
      className={`bento ${visivel ? "in" : ""}`}
      data-count={lista.length}
    >
      {lista.map((p, i) => (
        <Tile key={p.slug} project={p} n={i + 1} />
      ))}
    </div>
  );
}