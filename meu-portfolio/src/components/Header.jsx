import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark"
  );

  const fechar = () => setAberto(false);
  const alternarTema = () =>
    setTheme((atual) => (atual === "dark" ? "light" : "dark"));

  // Aplica e salva o tema
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* se o navegador bloquear, só não salva */
    }
  }, [theme]);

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

          <div className="nav-theme">
            <span>Tema</span>
            <ThemeToggle theme={theme} onToggle={alternarTema} />
          </div>
        </nav>

        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={alternarTema} />
        </div>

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