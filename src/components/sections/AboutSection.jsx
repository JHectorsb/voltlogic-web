import { Lightbulb, Network, ShieldCheck } from 'lucide-react'

const values = [
  { icon: Lightbulb, title: 'Innovación aplicada', text: 'Diseñamos soluciones enfocadas en necesidades concretas.' },
  { icon: Network, title: 'Visión integral', text: 'Conectamos distintas disciplinas de ingeniería y tecnología.' },
  { icon: ShieldCheck, title: 'Enfoque funcional', text: 'Buscamos soluciones claras, útiles y adaptables a cada proyecto.' }
]

export default function AboutSection() {
  return (
    <section className="section about-section" id="empresa">
      <div className="container">
        <div className="about-intro"><span className="eyebrow">SOBRE VOLTLOGIC</span><h2>La tecnología funciona mejor<br />cuando todo <span>se conecta.</span></h2><p>VoltLogic S.A. de C.V. reúne distintas áreas de conocimiento para ofrecer productos y servicios de ingeniería, electrónica y computación.</p></div>
        <div className="values-grid">{values.map(({ icon: Icon, title, text }) => <div className="value-item" key={title}><Icon size={24} /><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
    </section>
  )
}