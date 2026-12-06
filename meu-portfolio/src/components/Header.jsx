import { NavLink, Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">Seu Nome</Link>
        <nav className="nav">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/projects">Projetos</NavLink>
          <NavLink to="/about">Sobre</NavLink>
          <NavLink to="/contact">Contato</NavLink>
        </nav>
        <Link to="/contact" className="btn btn-small">Vamos conversar</Link>
      </div>
    </header>
  );
}