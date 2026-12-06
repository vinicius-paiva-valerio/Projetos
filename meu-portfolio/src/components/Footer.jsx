import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-bar">
        <div className="footer-col">
          <span className="footer-label">Links</span>
          <nav className="footer-row">
            <Link to="/">Início</Link>
            <Link to="/projects">Projetos</Link>
            <Link to="/about">Sobre mim</Link>
            <Link to="/contact">Contato</Link>
          </nav>
        </div>

        <div className="footer-col">
          <span className="footer-label">Sociais</span>
          <div className="footer-row">
            <a
              href="https://www.linkedin.com/in/viniciuspaivavalerio/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://behance.net/seuusuario" target="_blank" rel="noreferrer">
              Medium
            </a>
            <a href="https://dribbble.com/seuusuario" target="_blank" rel="noreferrer">
              Dribbble
            </a>
          </div>
        </div>

        <div className="footer-col">
          <span className="footer-label">Version</span>
          <div className="footer-row">
            <span className="footer-version">2026 © Edition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}