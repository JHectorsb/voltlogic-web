import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Clock, LogOut, Send, ShieldCheck, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const estadosLabel = {
  pendiente: 'Pendiente',
  en_revision: 'En revisión',
  atendida: 'Atendida',
  cancelada: 'Cancelada'
}

export default function Account() {
  const { user, token, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [productos, setProductos] = useState([])
  const [productoId, setProductoId] = useState(searchParams.get('producto') || '')
  const [mensaje, setMensaje] = useState('')
  const [solicitudes, setSolicitudes] = useState([])
  const [cargando, setCargando] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [feedback, setFeedback] = useState({ tipo: '', texto: '' })

  const esInvitado = user?.rol === 'invitado' || !token
  const esAdmin = user?.rol === 'admin'

  useEffect(() => {
    fetch('/api/productos')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setProductos(data)
      })
      .catch(() => {})
  }, [])

  async function cargarSolicitudes() {
    if (esInvitado) return
    setCargando(true)
    try {
      const endpoint = esAdmin ? '/api/solicitudes' : '/api/solicitudes/mias'
      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (res.status === 401) {
        logout()
        navigate('/login')
        return
      }
      const data = await res.json()
      if (Array.isArray(data)) setSolicitudes(data)
    } catch {
      // Silencioso si hay error de red puntual
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarSolicitudes()
  }, [token, esAdmin])

  async function handleCrearSolicitud(e) {
    e.preventDefault()
    setFeedback({ tipo: '', texto: '' })

    if (!mensaje.trim()) {
      setFeedback({ tipo: 'error', texto: 'Describe qué necesitas contratar o cotizar.' })
      return
    }

    try {
      setEnviando(true)
      const res = await fetch('/api/solicitudes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          producto_id: productoId ? Number(productoId) : null,
          mensaje: mensaje.trim()
        })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'No se pudo enviar la solicitud')

      setMensaje('')
      setFeedback({ tipo: 'ok', texto: 'Tu solicitud fue registrada en el sistema. Te contactaremos pronto.' })
      cargarSolicitudes()
    } catch (err) {
      setFeedback({ tipo: 'error', texto: err.message })
    } finally {
      setEnviando(false)
    }
  }

  async function handleCambiarEstado(id, nuevoEstado) {
    try {
      const res = await fetch(`/api/solicitudes/${id}/estado`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ estado: nuevoEstado })
      })
      if (res.ok) cargarSolicitudes()
    } catch {}
  }

  return (
    <section className="account-page">
      <div className="container account-container">
        <div className="account-welcome">
          <span className="account-avatar">
            {esAdmin ? <ShieldCheck size={26} /> : <UserRound size={26} />}
          </span>
          <div>
            <span className="eyebrow">
              {esAdmin ? 'PANEL DE ADMINISTRACIÓN' : esInvitado ? 'MODO EXPLORACIÓN' : 'ÁREA DE CLIENTES'}
            </span>
            <h1>Hola, {user.nombre || user.name}</h1>
            <p>
              {esAdmin
                ? `Administrador (${user.correo}) · Gestión de contrataciones`
                : esInvitado
                  ? 'Estás navegando como invitado. Crea una cuenta para contratar servicios.'
                  : `${user.correo} · Cliente registrado`}
            </p>
          </div>
        </div>

        {esInvitado ? (
          <div className="notice">
            <strong>Cuenta requerida para contratar</strong>
            <p>
              Para enviar solicitudes de compra o contratación y darles seguimiento desde tu perfil,
              inicia sesión o crea tu cuenta gratuita de cliente.
            </p>
            <button
              className="button button-primary"
              style={{ marginTop: '14px' }}
              onClick={() => { logout(); navigate('/login') }}
            >
              Crear cuenta o iniciar sesión
            </button>
          </div>
        ) : (
          <>
            {!esAdmin && (
              <div className="request-box">
                <h2>Solicitar compra o contratación</h2>
                <p>Selecciona un producto o servicio y detalla los requerimientos de tu proyecto.</p>

                <form onSubmit={handleCrearSolicitud} className="request-form">
                  <label>Producto o servicio</label>
                  <select value={productoId} onChange={e => setProductoId(e.target.value)}>
                    <option value="">Consulta general / Otro proyecto</option>
                    {productos.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.nombre} {p.precio ? `($${Number(p.precio).toLocaleString('es-MX')} MXN)` : '(Cotizar)'}
                      </option>
                    ))}
                  </select>

                  <label>Detalles de tu solicitud</label>
                  <textarea
                    rows={4}
                    value={mensaje}
                    onChange={e => setMensaje(e.target.value)}
                    placeholder="Ej. Requiero un estudio de flujo de potencia para una subestación industrial o el desarrollo de una plataforma web con PostgreSQL..."
                  />

                  {feedback.texto && (
                    <p className={feedback.tipo === 'ok' ? 'form-success' : 'form-error'}>
                      {feedback.tipo === 'ok' && <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />}
                      {feedback.texto}
                    </p>
                  )}

                  <button type="submit" className="button button-primary" disabled={enviando}>
                    <Send size={16} /> {enviando ? 'Enviando...' : 'Enviar solicitud'}
                  </button>
                </form>
              </div>
            )}

            <div className="requests-history">
              <h2>{esAdmin ? 'Todas las solicitudes de clientes' : 'Mis solicitudes'}</h2>

              {cargando ? (
                <p>Cargando solicitudes...</p>
              ) : solicitudes.length === 0 ? (
                <div className="notice">
                  <strong>Sin solicitudes registradas</strong>
                  <p>
                    {esAdmin
                      ? 'Aún no hay solicitudes enviadas por los clientes.'
                      : 'Todavía no has enviado ninguna solicitud de compra o contratación.'}
                  </p>
                </div>
              ) : (
                <div className="requests-list">
                  {solicitudes.map(sol => (
                    <article className="request-item" key={sol.id}>
                      <div className="request-item-head">
                        <div>
                          <span className="eyebrow">
                            {sol.producto_nombre || 'Consulta general'}
                          </span>
                          {esAdmin && (
                            <p className="request-client">
                              Cliente: <strong>{sol.nombre}</strong> ({sol.correo})
                            </p>
                          )}
                        </div>
                        <span className={`status-badge status-${sol.estado}`}>
                          <Clock size={13} /> {estadosLabel[sol.estado] || sol.estado}
                        </span>
                      </div>

                      <p className="request-msg">{sol.mensaje}</p>

                      <div className="request-item-foot">
                        <small>
                          Fecha: {new Date(sol.fecha).toLocaleString('es-MX')}
                        </small>

                        {esAdmin && (
                          <select
                            className="status-select"
                            value={sol.estado}
                            onChange={e => handleCambiarEstado(sol.id, e.target.value)}
                          >
                            <option value="pendiente">Pendiente</option>
                            <option value="en_revision">En revisión</option>
                            <option value="atendida">Atendida</option>
                            <option value="cancelada">Cancelada</option>
                          </select>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        <button className="button button-outline" style={{ marginTop: '28px' }} onClick={logout}>
          <LogOut size={16} /> Cerrar sesión
        </button>
      </div>
    </section>
  )
}