import { Link } from 'react-router-dom'
import { ClipboardList, FileSpreadsheet, Cpu, CheckCircle2, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: ClipboardList,
    title: 'Diagnóstico y levantamiento',
    description:
      'Analizamos los requerimientos técnicos de tu proyecto, parámetros eléctricos, especificaciones de audio o estructura de datos necesaria.',
    deliverable: 'Definición clara de alcance y objetivos'
  },
  {
    number: '02',
    icon: FileSpreadsheet,
    title: 'Propuesta técnica y presupuesto',
    description:
      'Elaboramos una cotización transparente con tiempos estimados de entrega, arquitectura propuesta y costos detallados sin sorpresas.',
    deliverable: 'Plan de trabajo y cotización formal'
  },
  {
    number: '03',
    icon: Cpu,
    title: 'Desarrollo, simulación o armado',
    description:
      'Ejecutamos el estudio de flujo de potencia, integramos y probamos el circuito LM386 en banco, o programamos la plataforma con su base de datos.',
    deliverable: 'Avances verificables y pruebas técnicas'
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Entrega, validación y soporte',
    description:
      'Entregamos el reporte final, prototipo funcional o sistema desplegado en producción, acompañados de documentación y soporte técnico.',
    deliverable: 'Documentación completa y puesta en marcha'
  }
]

export default function ProcessSection() {
  return (
    <section className="section process-section" id="proceso">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <span className="eyebrow">METODOLOGÍA DE TRABAJO</span>
            <h2>¿CÓMO LLEVAMOS TU<br /><span>PROYECTO A LA REALIDAD?</span></h2>
          </div>
          <p>
            Un proceso estructurado en cuatro etapas para garantizar precisión técnica,
            cumplimiento en tiempos y resultados verificables.
          </p>
        </div>

        <div className="process-grid">
          {steps.map(({ number, icon: Icon, title, description, deliverable }) => (
            <article className="process-card" key={number}>
              <div className="process-card-top">
                <span className="process-step">{number}</span>
                <span className="process-icon"><Icon size={22} /></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="process-deliverable">
                <span>Entregable:</span>
                <strong>{deliverable}</strong>
              </div>
            </article>
          ))}
        </div>

        <div className="process-cta-bar">
          <div>
            <strong>¿Listo para iniciar la etapa 01?</strong>
            <p>Crea tu cuenta de cliente y envíanos los detalles de tu proyecto en menos de un minuto.</p>
          </div>
          <Link to="/cuenta" className="button button-primary process-cta-btn">
            Iniciar solicitud <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}