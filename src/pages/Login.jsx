import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import '../styles/auth.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login, continueAsGuest } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('Ingresa tu correo y contraseña para continuar.')
      return
    }
    // Acceso temporal de demostración: no valida credenciales ni es seguro para producción.
    login(email.trim())
    navigate('/cuenta')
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
        <h1>Bienvenido a VoltLogic</h1>
        <p className="auth-description">Inicia sesión para acceder a tu cuenta o continúa como invitado para explorar.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Correo electrónico</label>
          <div className="input-wrap"><Mail size={17} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nombre@correo.com" /></div>
          <label>Contraseña</label>
          <div className="input-wrap"><LockKeyhole size={17} /><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Tu contraseña" /></div>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-primary auth-submit" type="submit">Iniciar sesión</button>
        </form>
        <div className="auth-divider"><span>o también puedes</span></div>
        <button className="button button-outline guest-button" onClick={handleGuest}><UserRound size={17} /> Continuar como invitado</button>
        <p className="auth-disclaimer">Acceso de demostración. La validación real de usuarios se conectará con el backend en una siguiente etapa.</p>
      </div>
    </section>
  )
}