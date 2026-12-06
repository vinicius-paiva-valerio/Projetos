import Reveal from "./Reveal";

const empresas = [
  {
    nome: "Domo Inovação",
    detalhe: "Banco Mercantil · 2024 - Presente",
    logo: "/images/logo-domo.svg",
  },
  {
    nome: "Moovefy",
    detalhe: "2020 - 2024",
    logo: "/images/logo-moovefy.svg",
  },
];

// Repete as empresas para a faixa preencher a tela sem buracos
const base = [...empresas, ...empresas, ...empresas, ...empresas];
const lista = [...base, ...base];

export default function Companies() {
  return (
    <section className="container section companies">
      <Reveal>
        <span className="eyebrow">• Trajetória</span>
        <h2 className="section-title">
          Onde já <span className="gradient-text">trabalhei</span>
        </h2>
      </Reveal>

      <Reveal delay={150}>
        <div className="company-marquee">
          <ul className="company-track">
            {lista.map((empresa, i) => (
              <li
                key={empresa.nome + i}
                className="company"
                aria-hidden={i >= base.length ? "true" : undefined}
              >
                <div className="company-logo">
                  <img src={empresa.logo} alt={`Logo ${empresa.nome}`} />
                </div>
                <div className="company-text">
                  <strong>{empresa.nome}</strong>
                  <span>{empresa.detalhe}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}