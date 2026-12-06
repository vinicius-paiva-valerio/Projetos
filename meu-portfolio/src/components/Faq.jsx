import { useState } from "react";

const perguntas = [
  {
    q: "Com quem você trabalha?",
    a: "Escreva aqui: startups, empresas, profissionais autônomos...",
  },
  {
    q: "Como funciona o processo de trabalho?",
    a: "Descreva suas etapas: conversa inicial, pesquisa, proposta, design e entrega.",
  },
  {
    q: "Quanto tempo leva um projeto?",
    a: "Explique que depende do escopo e que você passa uma estimativa após entender a necessidade.",
  },
  {
    q: "Como funcionam as revisões?",
    a: "Diga quantas rodadas de ajustes estão incluídas e como o feedback é feito.",
  },
];

export default function Faq() {
  const [aberto, setAberto] = useState(null);

  return (
    <div className="faq">
      {perguntas.map((item, i) => (
        <div key={item.q} className="faq-item">
          <button
            className="faq-q"
            onClick={() => setAberto(aberto === i ? null : i)}
          >
            {item.q}
            <span>{aberto === i ? "−" : "+"}</span>
          </button>
          {aberto === i && <p className="faq-a">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}