import { ArrowRight, Activity, AudioLines, Code2, Server } from 'lucide-react'
import heroImg from '../imagenes/imagen.webp'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-layout">
        <div className="hero-left">
          <span className="hero-kicker">SOLUCIONES DE INGENIERÍA</span>
          <h1>TECNOLOGÍA<br />QUE CONECTA<br /><span>IDEAS.</span></h1>
          <div className="short-line" />
          <p>
            En VoltLogic desarrollamos soluciones de ingeniería eléctrica,
            electrónica y computación para llevar tus proyectos a otro nivel.
          </p>
          <a href="#soluciones" className="hero-button">CONOCE NUESTROS SERVICIOS</a>
          <div className="hero-social">
            <span>VOLTLOGIC S.A. DE C.V.</span>
            <small>Morelia, Michoacán · México</small>
          </div>
        </div>

        <div className="hero-center">
          <img
            src={heroImg}
            alt="VoltLogic Ingeniería y Tecnología"
            className="hero-center-img"
            style={{
              width: '100%',
              maxWidth: '440px',
              height: 'auto',
              borderRadius: '18px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
              objectFit: 'contain'
            }}
          />
          <span className="center-caption">INGENIERÍA · INNOVACIÓN · DESARROLLO</span>
        </div>

        <div className="hero-right">
          <span className="right-overline">NUESTRA ESPECIALIDAD</span>
          <h2>IMPULSAMOS<br />TUS PROYECTOS<br />CON <span>INGENIO.</span></h2>
          <a href="#soluciones" className="large-arrow" aria-label="Ver servicios">
            <ArrowRight size={76} strokeWidth={1.25} />
          </a>
          <div className="specialties">
            <a href="#detalle-flujo-potencia"><Activity /><span>Eléctrica</span></a>
            <a href="#detalle-amplificador-lm386"><AudioLines /><span>Electrónica</span></a>
            <a href="#detalle-plataformas-web"><Code2 /><span>Software</span></a>
          </div>
          <div className="right-rule" />
          <p>Una sola empresa, distintas áreas de conocimiento y soluciones pensadas para cada necesidad.</p>
        </div>
      </div>
    </section>
  )
}