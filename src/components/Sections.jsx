import { useState } from 'react'
import AreaCard from './AreaCard'
import { areas, logos, contact } from '../data/content'

export const Areas = () => (
  <section id="trabalhos" className="areas">{areas.map(a => <AreaCard key={a.title} {...a} />)}</section>
)

export const Story = () => (
  <section id="sobre" className="story">
    <div>
      <blockquote>“Aprendi a fotografar olhando o movimento das ruas.”</blockquote>
      <p>Conte aqui sua trajetória, seu estilo e os clientes que já atendeu.</p>
    </div>
    <img src="/images/portrait.png" alt="Retrato do fotógrafo" />
  </section>
)

export const Brands = () => (
  <section className="brands">
    <h2>Marcas parceiras</h2>
    <div className="marquee"><div className="track">
      {[...logos, ...logos].map((src, i) =>
        <img key={i} src={src} alt={i < logos.length ? `Marca ${i + 1}` : ''} />)}
    </div></div>
  </section>
)

export function Contact() {
  const [msg, setMsg] = useState('Copiar e-mail')
  const copy = () => navigator.clipboard.writeText(contact.email)
    .then(() => setMsg('E-mail copiado'), () => setMsg(contact.email))
  return (
    <section id="contato" className="full">
      <img className="bg" src="/images/contact.png" alt="" />
      <div className="content">
        <h2>Vamos criar juntos?</h2>
        <a className="btn" href={`https://wa.me/${contact.whatsapp}`}>Chamar no WhatsApp</a>
        <button className="btn ghost" onClick={copy}>{msg}</button>
      </div>
    </section>
  )
}
