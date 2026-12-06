import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>E-mail</h4>
          <a href="mailto:seuemail@gmail.com">seuemail@gmail.com</a>
        </div>
        <div>
          <h4>Links</h4>
          <Link to="/">Início</Link>
          <Link to="/projects">Projetos</Link>
          <Link to="/about">Sobre</Link>
          <Link to="/contact">Contato</Link>
        </div>
        <div>
          <h4>Sociais</h4>
          <a href="https://linkedin.com/in/seuusuario" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://behance.net/seuusuario" target="_blank" rel="noreferrer">Behance</a>
          <a href="https://dribbble.com/seuusuario" target="_blank" rel="noreferrer">Dribbble</a>
        </div>
      </div>
      <p className="container copy">© 2026 Seu Nome. Todos os direitos reservados.</p>
    </footer>
  );
}