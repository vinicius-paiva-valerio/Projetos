import Reveal from "./Reveal";

const ferramentas = [
  "Figma",
  "FigJam",
  "Miro",
  "Maze",
  "Notion",
  "Jira",
  "Photoshop",
  "Illustrator",
  "Hotjar",
  "Google Analytics",
];

const habilidades = [
  "Pesquisa com usuários",
  "Wireframes",
  "Prototipação",
  "Design System",
  "Testes de usabilidade",
  "Design para SaaS",
  "E-commerce",
  "Mobile first",
  "Liderança de equipe",
  "UX Writing",
];

function Faixa({ itens, reverso = false }) {
  const lista = [...itens, ...itens];

  return (
    <div className="marquee">
      <ul className={`marquee-track ${reverso ? "reverse" : ""}`}>
        {lista.map((item, i) => (
          <li
            key={item + i}
            className="chip"
            aria-hidden={i >= itens.length ? "true" : undefined}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="container section skills">
      <Reveal>
        <span className="eyebrow">• Habilidades & Ferramentas</span>
        <h2 className="skills-title">
          O que eu uso para <span className="gradient-text">dar vida</span> às ideias
        </h2>
      </Reveal>

      <Reveal delay={150}>
        <Faixa itens={ferramentas} />
        <Faixa itens={habilidades} reverso />
      </Reveal>
    </section>
  );
}