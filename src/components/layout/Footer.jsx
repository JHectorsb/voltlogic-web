import { Cpu, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark"><Cpu size={20} /></span><span>VOLT<span>LOGIC</span></span></div>
          <p>Ingeniería y tecnología para convertir ideas en soluciones.</p>
        </div>
        <div className="footer-contact">
          <h3>Contacto</h3>
          <p><Mail size={16} /> Contacto próximamente</p>
          <p><MapPin size={16} /> Morelia, Michoacán, México</p>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} VoltLogic S.A. de C.V. · Todos los derechos reservados.</div>
    </footer>
  )
}