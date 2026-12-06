import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  // Trava a rolagem da página quando o menu está aberto
  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  // Fecha o menu com a tecla Esc
  useEffect(() => {
    const aoApertar = (e) => {
      if (e.key === "Escape") setAberto(false);
    };
    window.addEventListener("keydown", aoApertar);
    return () => window.removeEventListener("keydown", aoApertar);
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={fechar}>
          Vinicius Paiva
        </Link>

        <nav className={`nav ${aberto ? "open" : ""}`}>
          <NavLink to="/" end onClick={fechar}>
            Início
          </NavLink>
          <NavLink to="/projects" onClick={fechar}>
            Projetos
          </NavLink>
          <NavLink to="/about" onClick={fechar}>
            Sobre
          </NavLink>
          <NavLink to="/contact" onClick={fechar}>
            Contato
          </NavLink>
          <Link to="/contact" className="btn nav-cta" onClick={fechar}>
            Vamos conversar
          </Link>
        </nav>

        <Link to="/contact" className="btn btn-small header-cta">
          Vamos conversar
        </Link>

        <button
          className={`menu-btn ${aberto ? "open" : ""}`}
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}