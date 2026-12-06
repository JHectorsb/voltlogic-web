import { ArrowRight, CircuitBoard, Activity, Database, Server } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid-bg" />
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="status-dot" /> INGENIERÍA · TECNOLOGÍA · INNOVACIÓN</span>
          <h1>Diseñamos tecnología.<br /><span>Impulsamos soluciones.</span></h1>
          <p>Integramos ingeniería eléctrica, electrónica y desarrollo de software para transformar necesidades en soluciones funcionales.</p>
          <div className="hero-actions">
            <a href="#soluciones" className="button button-primary">Explorar soluciones <ArrowRight size={17} /></a>
            <Link to="/login" className="button button-ghost">Acceso de clientes</Link>
          </div>
          <div className="hero-note"><span className="hero-note-line" /> Soluciones para proyectos y empresas</div>
        </div>
        <div className="hero-visual" aria-label="Áreas de especialización de VoltLogic">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-core"><CircuitBoard size={64} strokeWidth={1.1} /><span>VOLTLOGIC</span></div>
          <div className="visual-node node-a"><Activity size={20} /><span>Eléctrica</span></div>
          <div className="visual-node node-b"><Database size={20} /><span>Software</span></div>
          <div className="visual-node node-c"><Server size={20} /><span>Servidores</span></div>
        </div>
      </div>
      <div className="container hero-stats">
        <div><strong>03</strong><span>Áreas de ingeniería</span></div>
        <div><strong>04</strong><span>Líneas de soluciones</span></div>
        <div><strong>01</strong><span>Visión tecnológica</span></div>
      </div>
    </section>
  )
}