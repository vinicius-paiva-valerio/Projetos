import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section className="container section about">
      <Reveal>
        <div className="about-photo">
          <img src="/images/foto-minha.jpg" alt="Foto de Vinicius Paiva" />
        </div>
      </Reveal>

      <Reveal delay={150}>
        <div className="about-text">
          <span className="eyebrow">• Sobre mim</span>
          <h1>
            Prazer, eu sou o <span className="gradient-text">Vinicius</span>
          </h1>
          <p className="lead">
            Escreva aqui uma frase curta sobre quem você é como designer.
          </p>
          <p>
            Fale sobre sua formação, as ferramentas que usa (Figma, FigJam,
            Maze...), seu jeito de trabalhar e o tipo de problema que gosta de
            resolver.
          </p>
        </div>
      </Reveal>
    </section>
  );
}