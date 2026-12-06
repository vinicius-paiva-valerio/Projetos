export default function Contact() {
  const mensagem = "Olá! Vi seu portfólio e gostaria de conversar sobre um projeto.";
  const zap = "https://wa.me/5514999999999?text=" + encodeURIComponent(mensagem);

  return (
    <section className="container section narrow">
      <h1>Vamos conversar</h1>
      <p className="lead">
        Me conte sobre sua ideia. Respondo o mais rápido possível.
      </p>
      <div className="hero-actions">
        <a href={zap} target="_blank" rel="noreferrer" className="btn">
          Chamar no WhatsApp
        </a>
        <a href="mailto:seuemail@gmail.com" className="btn btn-outline">
          Enviar e-mail
        </a>
      </div>
    </section>
  );
}