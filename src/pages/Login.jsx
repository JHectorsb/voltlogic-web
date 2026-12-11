import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, LockKeyhole, Mail, User, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import '../styles/auth.css'

export default function Login() {
  const [modo, setModo] = useState('login') // 'login' | 'registro'
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const { login, register, continueAsGuest } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (modo === 'registro' && !nombre.trim()) {
      setError('Ingresa tu nombre completo.')
      return
    }
    if (!email.trim() || !password.trim()) {
      setError('Ingresa tu correo y contraseña para continuar.')
      return
    }

    try {
      setCargando(true)
      if (modo === 'login') {
        await login(email.trim(), password)
      } else {
        await register(nombre.trim(), email.trim(), password)
      }
      navigate('/cuenta')
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  function handleGuest() {
    continueAsGuest()
    navigate('/cuenta')
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <Link to="/" className="back-link"><ArrowLeft size={16} /> Volver al inicio</Link>
        <div className="auth-logo"><LockKeyhole size={24} /></div>
        <span className="eyebrow">ÁREA DE CLIENTES</span>
        <h1>{modo === 'login' ? 'Bienvenido a VoltLogic' : 'Crear cuenta de cliente'}</h1>
        <p className="auth-description">
          {modo === 'login'
            ? 'Inicia sesión para contratar servicios y revisar tus solicitudes.'
            : 'Regístrate para solicitar cotizaciones, productos y servicios de ingeniería.'}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={modo === 'login' ? 'active' : ''}
            onClick={() => { setModo('login'); setError('') }}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={modo === 'registro' ? 'active' : ''}
            onClick={() => { setModo('registro'); setError('') }}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {modo === 'registro' && (
            <>
              <label>Nombre completo</label>
              <div className="input-wrap">
                <User size={17} />
                <input
                  type="text"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  placeholder="Tu nombre completo"
                />
              </div>
            </>
          )}

          <label>Correo electrónico</label>
          <div className="input-wrap">
            <Mail size={17} />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="nombre@correo.com"
            />
          </div>

          <label>Contraseña</label>
          <div className="input-wrap">
            <LockKeyhole size={17} />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={modo === 'registro' ? 'Mínimo 6 caracteres' : 'Tu contraseña'}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="button button-primary auth-submit" type="submit" disabled={cargando}>
            {cargando
              ? 'Procesando...'
              : modo === 'login'
                ? 'Iniciar sesión'
                : 'Crear cuenta'}
          </button>
        </form>

        <div className="auth-divider"><span>o también puedes</span></div>
        <button className="button button-outline guest-button" onClick={handleGuest}>
          <UserRound size={17} /> Continuar como invitado
        </button>
      </div>
    </section>
  )
}