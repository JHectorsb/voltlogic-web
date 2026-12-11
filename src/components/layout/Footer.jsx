import { useEffect, useState } from 'react'
import { Cpu, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Footer() {
  const { user, token } = useAuth()
  const [productos, setProductos] = useState([])
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [productoId, setProductoId] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [feedback, setFeedback] = useState({ tipo: '', texto: '' })

  useEffect(() => {
    if (user && user.rol !== 'invitado') {
      setNombre(user.nombre || '')
      setCorreo(user.correo || '')
    }
  }, [user])

  useEffect(() => {
    fetch('/api/productos')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setProductos(data)
      })
      .catch(() => {})
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setFeedback({ tipo: '', texto: '' })

    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      setFeedback({ tipo: 'error', texto: 'Completa tu nombre, correo y mensaje.' })
      return
    }

    try {
      setEnviando(true)
      const esAutenticado = Boolean(token && user?.rol !== 'invitado')
      const endpoint = esAutenticado ? '/api/solicitudes' : '/api/solicitudes/contacto'
      const headers = { 'Content-Type': 'application/json' }
      if (esAutenticado) headers.Authorization = `Bearer ${token}`

      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          nombre: nombre.trim(),
          correo: correo.trim(),
          producto_id: productoId ? Number(productoId) : null,
          mensaje: mensaje.trim()
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'No se pudo enviar el mensaje')

      setMensaje('')
      setProductoId('')
      if (!esAutenticado) {
        setNombre('')
        setCorreo('')
      }
      setFeedback({
        tipo: 'ok',
        texto: 'Mensaje recibido. Nuestro equipo revisará tu solicitud pronto.'
      })
    } catch (err) {
      setFeedback({ tipo: 'error', texto: err.message })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <footer className="footer" id="contacto">
      <div className="footer-grid">
        <div className="footer-col-info">
          <div className="footer-brand">
            <div className="brand-symbol"><Cpu size={23} /></div>
            <div>
              <strong>VOLTLOGIC</strong>
              <small>INGENIERÍA Y TECNOLOGÍA</small>
            </div>
          </div>

          <div className="footer-message">
            <span className="eyebrow">CONTACTO DIRECTO</span>
            <h2>¿TIENES UN PROYECTO<br /><span>EN MENTE?</span></h2>
            <p>
              Escríbenos directamente para solicitar información técnica, tiempos de entrega
              o una cotización personalizada.
            </p>
          </div>

          <div className="footer-info">
            <p><Mail size={17} /> contacto@voltlogic.com.mx</p>
            <p><MapPin size={17} /> Morelia, Michoacán, México</p>
          </div>
        </div>

        <form className="footer-form" onSubmit={handleSubmit}>
          <h3>Envíanos un mensaje</h3>

          <div className="footer-form-row">
            <input
              type="text"
              placeholder="Tu nombre completo"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
            />
            <input
              type="email"
              placeholder="Tu correo electrónico"
              value={correo}
              onChange={e => setCorreo(e.target.value)}
            />
          </div>

          <select value={productoId} onChange={e => setProductoId(e.target.value)}>
            <option value="">Servicio de interés (opcional)</option>
            {productos.map(p => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>

          <textarea
            rows={3}
            placeholder="Cuéntanos brevemente sobre tu proyecto o requerimiento..."
            value={mensaje}
            onChange={e => setMensaje(e.target.value)}
          />

          {feedback.texto && (
            <p className={feedback.tipo === 'ok' ? 'footer-msg-ok' : 'footer-msg-err'}>
              {feedback.tipo === 'ok' && <CheckCircle2 size={15} />}
              <span>{feedback.texto}</span>
            </p>
          )}

          <button type="submit" className="button button-primary footer-submit" disabled={enviando}>
            <Send size={16} /> {enviando ? 'Enviando...' : 'Enviar consulta'}
          </button>
        </form>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VoltLogic S.A. de C.V.</span>
        <span>Ingeniería · Electrónica · Computación</span>
      </div>
    </footer>
  )
}