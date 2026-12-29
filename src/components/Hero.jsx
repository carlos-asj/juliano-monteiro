export default function Hero() {
  return (
    <section id="inicio" className="full">
      <video className="bg" src="/videos/video1.mp4" poster="/images/poster.png" autoPlay muted loop playsInline />
      <div className="content">
        <h1>Imagens para quem está em movimento.</h1>
        <p>Fotografia comercial, esportiva e de estilo de vida.</p>
        <a className="btn" href="#trabalhos">Ver trabalhos</a>
      </div>
    </section>
  )
}
