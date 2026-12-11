import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Volume2, Database, Server, CheckCircle2, ArrowRight, Image as ImageIcon } from 'lucide-react'

// Cuando guardes tus imágenes en src/components/imagenes/, descomenta estas 4 líneas:
import imgFlujo from '../imagenes/84.webp'
import imgLm386 from '../imagenes/amplli.webp'
import imgWeb from '../imagenes/Dinamica.webp'
// import imgServidores from '../imagenes/renta-servidores.webp'

const extendedContent = {
  'flujo-potencia': {
    badge: 'INGENIERÍA ELÉCTRICA · ANÁLISIS DE REDES',
    icon: Activity,
    image: imgFlujo, // Cambia null por imgFlujo cuando agregues la imagen
    imageCaption: 'Ejemplo: Diagrama unifilar y perfil de tensiones / pérdidas en red eléctrica',
    overview:
      'Realizamos estudios de flujo de potencia en estado estacionario para sistemas eléctricos industriales, comerciales y de distribución. Evaluamos perfiles de voltaje en barras, cargabilidad de transformadores y líneas, flujo de potencia activa/reactiva y pérdidas técnicas para garantizar una operación segura y eficiente.',
    highlights: [
      'Modelado de nodos (Slack, PV y PQ), líneas de transmisión/distribución y transformadores.',
      'Cálculo de magnitudes y ángulos de tensión, corrientes de rama y factor de potencia.',
      'Detección de subtensiones, sobrecargas y propuestas de compensación reactiva.',
      'Entrega de reporte técnico completo con tablas de resultados, gráficas y recomendaciones.'
    ]
  },
  'amplificador-lm386': {
    badge: 'INGENIERÍA ELECTRÓNICA · AUDIO ANALÓGICO',
    icon: Volume2,
    image: imgLm386, // Cambia null por imgLm386 cuando agregues la imagen
    imageCaption: 'Ejemplo: Etapa de amplificación de baja potencia basada en CI LM386',
    overview:
      'Diseño, armado y validación de etapas de amplificación de audio de baja tensión basadas en el circuito integrado LM386. Ideal para proyectos académicos, prototipos embebidos, sistemas de intercomunicación y equipos portátiles alimentados por batería o fuente regulada.',
    highlights: [
      'Configuración de ganancia ajustable (de 20x hasta 200x) mediante red RC entre pines 1 y 8.',
      'Filtrado de fuente, desacoplo de entrada y red Zobel en salida para máxima estabilidad.',
      'Bajo consumo en reposo y operación confiable con alimentación de 5 V a 12 V DC.',
      'Entrega del circuito armado y probado, diagrama esquemático y lista de componentes (BOM).'
    ]
  },
  'plataformas-web': {
    badge: 'INGENIERÍA EN COMPUTACIÓN · FULL-STACK & SQL',
    icon: Database,
    image: imgWeb, // Cambia null por imgWeb cuando agregues la imagen
    imageCaption: 'Ejemplo: Arquitectura web moderna conectada a base de datos relacional',
    overview:
      'Desarrollamos aplicaciones y plataformas web a la medida con interfaces rápidas en React y respaldadas por bases de datos relacionales (PostgreSQL / MySQL) bien estructuradas para gestionar usuarios, inventarios, pedidos o registros operativos.',
    highlights: [
      'Interfaces responsivas y modernas adaptadas a computadora, tablet y teléfono móvil.',
      'Diseño normalizado de bases de datos relacionales con integridad referencial e índices.',
      'Autenticación segura con control de roles (administradores y clientes) y API REST.',
      'Despliegue completo listo para operar en red local o en la nube con HTTPS.'
    ]
  },
  'renta-servidores': {
    badge: 'INFRAESTRUCTURA · LINUX & HOSTING DEDICADO',
    icon: Server,
    image: null, // Cambia null por imgServidores cuando agregues la imagen
    imageCaption: 'Ejemplo: Infraestructura Linux configurada con proxy inverso y bases de datos',
    overview:
      'Ofrecemos alojamiento e infraestructura sobre servidores Linux configurados a medida para desplegar páginas web, APIs, bases de datos y sistemas internos con administración técnica incluida.',
    highlights: [
      'Entornos aislados en Ubuntu Server con Nginx, Node.js, Java y PostgreSQL/MySQL.',
      'Configuración de túneles seguros, certificados SSL/HTTPS y respaldo periódico de datos.',
      'Recursos escalables (CPU, RAM y almacenamiento) según la demanda real de tu proyecto.',
      'Soporte técnico directo para puesta en marcha, migración y monitoreo del servicio.'
    ]
  }
}

const fallbackList = [
  { id: 1, slug: 'flujo-potencia', nombre: 'Estudio de flujo de potencia', precio: 15000, precio_nota: 'Precio de referencia del presupuesto' },
  { id: 2, slug: 'amplificador-lm386', nombre: 'Amplificador de audio LM386', precio: 2500, precio_nota: 'Precio de referencia del presupuesto' },
  { id: 3, slug: 'plataformas-web', nombre: 'Plataformas web y bases de datos', precio: 15000, precio_nota: 'Precio de referencia del presupuesto' },
]

export default function ServiceDetailsSection() {
  const [servicios, setServicios] = useState(fallbackList)

  useEffect(() => {
    fetch('/api/productos')
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        if (Array.isArray(data) && data.length > 0) setServicios(data)
      })
      .catch(() => {})
  }, [])

  return (
    <section className="section service-details-section" id="detalles-servicios">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ESPECIFICACIONES Y ALCANCE</span>
            <h2>CONOCE A FONDO<br /><span>CADA SOLUCIÓN.</span></h2>
          </div>
          <p>Explora el detalle técnico, ejemplos de aplicación y entregables de cada uno de nuestros servicios.</p>
        </div>

        <div className="service-detail-list">
          {servicios.map((servicio, index) => {
            const extra = extendedContent[servicio.slug] || extendedContent['flujo-potencia']
            const Icon = extra.icon
            const isReversed = index % 2 === 1
            const precioTexto = servicio.precio !== null && servicio.precio !== undefined
              ? `$${Number(servicio.precio).toLocaleString('es-MX')} MXN`
              : 'Cotización a medida'

            return (
              <article
                className={`service-detail-card ${isReversed ? 'reversed' : ''}`}
                id={`detalle-${servicio.slug}`}
                key={servicio.slug || servicio.id}
              >
                <div className="service-detail-media">
                  {extra.image ? (
                    <img src={extra.image} alt={servicio.nombre} />
                  ) : (
                    <div className="service-media-placeholder">
                      <div className="placeholder-ring">
                        <Icon size={44} strokeWidth={1.6} />
                      </div>
                      <span>{servicio.nombre}</span>
                      <small><ImageIcon size={13} /> Espacio listo para imagen de ejemplo ({servicio.slug}.webp)</small>
                    </div>
                  )}
                  <span className="media-caption">{extra.imageCaption}</span>
                </div>

                <div className="service-detail-body">
                  <div className="detail-top-meta">
                    <span className="detail-number">0{index + 1}</span>
                    <span className="eyebrow">{extra.badge}</span>
                  </div>

                  <h3>{servicio.nombre}</h3>
                  <p className="detail-overview">{extra.overview}</p>

                  <ul className="detail-highlights">
                    {extra.highlights.map(item => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="detail-footer">
                    <div className="detail-price">
                      <strong>{precioTexto}</strong>
                      <small>{servicio.precio_nota || 'Presupuesto sujeto a alcance'}</small>
                    </div>

                    <Link
                      to={typeof servicio.id === 'number' ? `/cuenta?producto=${servicio.id}` : '/cuenta'}
                      className="button button-primary detail-cta"
                    >
                      Solicitar este servicio <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}