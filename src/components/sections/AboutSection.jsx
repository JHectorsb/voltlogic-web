import { Lightbulb, Network, Wrench } from 'lucide-react'

const values = [
  { icon: Lightbulb, title: 'Ideas que se desarrollan', text: 'Convertimos necesidades en propuestas técnicas y funcionales.' },
  { icon: Network, title: 'Conocimiento integrado', text: 'Unimos distintas áreas de ingeniería para resolver problemas.' },
  { icon: Wrench, title: 'Soluciones prácticas', text: 'Trabajamos con herramientas y tecnologías aplicadas a cada proyecto.' }
]

export default function AboutSection() {
  return (
    <section className="section about-section" id="empresa">
      <div className="about-inner">
        <div className="about-title">
          <span className="eyebrow">QUIÉNES SOMOS</span>
          <h2>INGENIERÍA CON<br /><span>VISIÓN INTEGRAL.</span></h2>
        </div>
        <div className="about-copy">
          <p>VoltLogic S.A. de C.V. es una empresa enfocada en ofrecer productos y servicios que combinan ingeniería eléctrica, electrónica y computación.</p>
          <p>Nuestro objetivo es desarrollar alternativas útiles para estudiantes, profesionales, negocios y organizaciones que buscan soluciones tecnológicas.</p>
        </div>
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }, i) => (
            <div className="value-item" key={title}>
              <span className="value-number">0{i + 1}</span>
              <Icon size={25} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
