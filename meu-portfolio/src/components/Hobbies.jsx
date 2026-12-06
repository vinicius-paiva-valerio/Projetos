import Reveal from "./Reveal";

const interesses = ["Trilhas", "Viagens", "Mergulho", "Fotografia"];

const fotos = [
  { src: "/images/viagens/trilha-01.jpg", legenda: "Trilha", lugar: "Botucatu - SP" },
  { src: "/images/viagens/viagem-01.jpg", legenda: "Viagem", lugar: "San Andreas - Colômbia" },
  { src: "/images/viagens/trilha-02.jpg", legenda: "Trilha", lugar: "Pucon - Chile" },
  { src: "/images/viagens/viagem-02.jpg", legenda: "Viagem", lugar: "Bonito - MS" },
  { src: "/images/viagens/trilha-03.jpg", legenda: "Trilha", lugar: "Botucatu - SP" },
  { src: "/images/viagens/viagem-03.jpg", legenda: "Viagem", lugar: "San Andres - Colômbia" },
];

export default function Hobbies() {
  const lista = [...fotos, ...fotos];

  return (
    <section className="container section hobbies">
      <Reveal>
        <span className="eyebrow">• Hobbies & Interesses</span>
        <h2 className="hobbies-title">
          Fora das telas, estou <span className="gradient-text">explorando</span>
        </h2>
        <p className="lead">
          Escreva aqui uma frase sobre o que viajar, fazer trilhas e mergulhar
          trazem para o seu olhar de designer.
        </p>
        <ul className="interest-tags">
          {interesses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={150}>
        <div className="gallery">
          <ul className="gallery-track">
            {lista.map((foto, i) => (
              <li
                key={foto.src + i}
                className="gallery-item"
                aria-hidden={i >= fotos.length ? "true" : undefined}
              >
                <img
                  src={foto.src}
                  alt={`${foto.legenda} - ${foto.lugar}`}
                  loading="lazy"
                />
                <div className="gallery-caption">
                  <span>{foto.legenda}</span>
                  <strong>{foto.lugar}</strong>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}