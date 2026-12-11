import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    category: 'Ingeniería Eléctrica',
    question: '¿Qué información necesito proporcionar para un estudio de flujo de potencia?',
    answer:
      'Para iniciar el modelado requerimos el diagrama unifilar actualizado de la instalación o red, los datos de placa de los transformadores (potencia nominal, impedancia y taps), calibres o longitudes de alimentadores y las cargas estimadas por barra.'
  },
  {
    category: 'Ingeniería Electrónica',
    question: '¿Cómo se entrega el amplificador de audio LM386?',
    answer:
      'El servicio incluye el diseño electrónico, el circuito armado y validado en banco de pruebas con ganancia configurada según tu aplicación (de 20x hasta 200x), además del diagrama esquemático y la lista de componentes (BOM). Si requieres montaje en gabinete o fuente regulada incluida, lo cotizamos a la medida.'
  },
  {
    category: 'Ingeniería en Computación',
    question: '¿Las plataformas web incluyen base de datos y panel de administración?',
    answer:
      'Sí. Desarrollamos la interfaz web responsiva conectada a una base de datos relacional (PostgreSQL o MySQL), incluyendo autenticación segura, roles de usuario (administrador y clientes) y entrega lista para desplegarse en servidor.'
  },
  {
    category: 'Contratación y Entregas',
    question: '¿Cuáles son los tiempos de entrega y cómo funciona el seguimiento?',
    answer:
      'Los prototipos de amplificador LM386 suelen entregarse entre 3 y 5 días hábiles; los estudios de flujo de potencia y plataformas web toman entre 1 y 3 semanas según el alcance. Desde tu cuenta de cliente puedes dar seguimiento en tiempo real al estado de tu solicitud.'
  },
  {
    category: 'Presupuestos',
    question: '¿Los precios mostrados son definitivos o pueden ajustarse a mi proyecto?',
    answer:
      'Los montos publicados son precios de referencia para alcances estándar. Una vez que envías tu solicitud o mensaje de contacto, revisamos tus requerimientos específicos y te entregamos una propuesta formal ajustada exactamente a lo que necesitas.'
  }
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  function toggleItem(index) {
    setOpenIndex(prev => (prev === index ? -1 : index))
  }

  return (
    <section className="section faq-section" id="faq">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DUDAS FRECUENTES</span>
            <h2>PREGUNTAS<br /><span>FRECUENTES.</span></h2>
          </div>
          <p>
            Resolvemos las consultas más habituales sobre alcances técnicos, entregables
            y tiempos de desarrollo antes de iniciar tu proyecto.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <article className={`faq-item ${isOpen ? 'open' : ''}`} key={item.question}>
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                >
                  <div className="faq-question-wrap">
                    <span className="faq-badge">
                      <HelpCircle size={13} /> {item.category}
                    </span>
                    <h3>{item.question}</h3>
                  </div>
                  <span className="faq-chevron">
                    <ChevronDown size={20} />
                  </span>
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}