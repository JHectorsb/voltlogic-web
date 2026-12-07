import { Cpu, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="brand-symbol"><Cpu size={23} /></div>
          <div><strong>VOLTLOGIC</strong><small>INGENIERÍA Y TECNOLOGÍA</small></div>
        </div>
        <div className="footer-message">
          <h2>¿TIENES UN PROYECTO<br />EN MENTE?</h2>
          <p>Contáctanos para conocer cómo podemos ayudarte.</p>
        </div>
        <div className="footer-info">
          <p><Mail size={17} /> Información y cotizaciones</p>
          <p><MapPin size={17} /> Morelia, Michoacán, México</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VoltLogic S.A. de C.V.</span>
        <span>Ingeniería · Electrónica · Computación</span>
      </div>
    </footer>
  )
}
