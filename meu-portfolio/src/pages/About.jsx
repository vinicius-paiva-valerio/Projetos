import Reveal from "../components/Reveal";
import Skills from "../components/Skills";
import Hobbies from "../components/Hobbies";

const experiencias = [
  {
    periodo: "2024 - Presente",
    cargo: "Analista UX/UI Pleno",
    empresa: "Domo Inovação - Banco Mercantil",
    logo: "/images/logo-domo.svg",
    descricao:
      "Liderança de projetos de design para produtos SaaS, coordenando equipe de 3 designers.",
  },
  {
    periodo: "2022 - 2024",
    cargo: "Analista UX/UI Pleno",
    empresa: "Moovefy",
    logo: "/images/logo-moovefy.svg",
    descricao:
      "Design de interfaces para plataforma de e-commerce, resultando em aumento de 40% nas conversões.",
  },
  {
    periodo: "2021 - 2022",
    cargo: "Analista UX/UI Júnior",
    empresa: "Moovefy",
    logo: "/images/logo-moovefy.svg",
    descricao:
      "Desenvolvimento de wireframes e protótipos para diversos clientes, focando em experiências mobile.",
  },
  {
    periodo: "2020 - 2021",
    cargo: "Estagiário UX/UI",
    empresa: "Moovefy",
    logo: "/images/logo-moovefy.svg",
    descricao:
      "Desenvolvimento de wireframes e protótipos para diversos clientes, focando em experiências mobile.",
  },
];

const formacao = [
  {
    periodo: "2023",
    cargo: "Pós-graduação em UX Design",
    empresa: "PUC - Pontifícia Universidade Católica de Campinas",
    logo: "/images/logo-puc.svg",
  },
  {
    periodo: "2021",
    cargo: "Bacharelado em Design",
    empresa: "FIB - Faculdades Integradas de Bauru",
    logo: "/images/logo-fib.svg",
  },
];

function Linha({ item }) {
  return (
    <li className="timeline-item">
      <span className="timeline-period">{item.periodo}</span>
      <h3>{item.cargo}</h3>
      <div className="timeline-company-row">
        {item.logo && (
          <div className="exp-logo">
            <img src={item.logo} alt={`Logo ${item.empresa}`} />
          </div>
        )}
        <p className="timeline-company">{item.empresa}</p>
      </div>
      {item.descricao && <p className="timeline-desc">{item.descricao}</p>}
    </li>
  );
}

export default function About() {
  return (
    <>
      <section className="container section about">
        <Reveal>
          <div className="about-photos">
            <div className="photo-main">
              <img src="/images/foto-minha.jpg" alt="Foto de Vinicius Paiva" />
            </div>
            <figure className="photo-dive">
              <img src="/images/foto-mergulhando.jpg" alt="Vinicius mergulhando" />
              <figcaption>🤿 Fora d'água</figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="about-text">
            <span className="eyebrow">• Sobre mim</span>
            <h1>
              Prazer, eu sou o <span className="gradient-text">Vinicius</span>
            </h1>
            <p className="lead">
              Apaixonado por criar experiências digitais que fazem diferença na vida das pessoas.
            </p>
            <p>
              Chegando a quase 5 anos de carreira atualmente trabalhando no Domo Digital o Hub de tecnologia do Banco Mercantil, essas vivência me permitiram vivenciar diferentes estágios de produto, desafios de negócio e dinâmicas de time. Mergulhar sempre me lembrou muito o processo de design.
            </p>
            <p>
              Antes de entrar na água, é preciso observar o ambiente, entender as condições e ter clareza do objetivo. Só então começa a exploração. No design, acredito que funciona da mesma forma.
            </p>

            <div className="about-actions">
              <a
                href="/curriculo.pdf"
                download="Curriculo-Vinicius-Paiva.pdf"
                className="btn"
              >
                Baixar currículo ↓
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Skills />

      <section className="container section resume">
        <Reveal>
          <h2 className="resume-title">Experiência Profissional</h2>
          <ul className="timeline">
            {experiencias.map((item) => (
              <Linha key={item.periodo + item.cargo} item={item} />
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="resume-title">Formação</h2>
          <div className="edu-list">
            {formacao.map((item) => (
              <article key={item.periodo + item.cargo} className="edu-card">
                <div className="edu-top">
                  <span className="edu-year">{item.periodo}</span>
                  {item.logo && (
                    <div className="edu-logo">
                      <img src={item.logo} alt={`Logo ${item.empresa}`} />
                    </div>
                  )}
                </div>
                <h3>{item.cargo}</h3>
                <p>{item.empresa}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <Hobbies />
    </>
  );
}