import { Link } from 'react-router-dom'
import { Search, UserCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react'
import logoVoltLogic from '../imagenes/voltlogic.webp'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [search, setSearch] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const q = search.trim().toLowerCase()
    if (!q) return

    let targetId = 'soluciones'
    if (q.includes('flujo') || q.includes('potencia') || q.includes('electr')) {
      targetId = 'detalle-flujo-potencia'
    } else if (q.includes('lm386') || q.includes('audio') || q.includes('amplif')) {
      targetId = 'detalle-amplificador-lm386'
    } else if (q.includes('web') || q.includes('base') || q.includes('dato') || q.includes('soft')) {
      targetId = 'detalle-plataformas-web'
    }

    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    setSearch('')
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="VoltLogic inicio">
          <img
            src={logoVoltLogic}
            alt="Logo VoltLogic"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
          <span className="brand-name">VOLTLOGIC<small>INGENIERÍA Y TECNOLOGÍA</small></span>
        </Link>

        <nav className="nav-links">
          <a href="/#soluciones">Servicios</a>
          <a href="/#proceso">Proceso</a>
          <a href="/#empresa">Empresa</a>
          <a href="/#contacto">Contacto</a>
        </nav>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            aria-label="Buscar servicios"
            placeholder="Buscar..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
          <button type="submit" aria-label="Buscar"><Search size={19} /></button>
        </form>

        {user ? (
          <div className="nav-user">
            <Link to="/cuenta" className="user-icon"><UserCircle size={28} /></Link>
            <Link to="/cuenta" className="login-label">{user.nombre || user.name}</Link>
            <button className="logout-text" onClick={logout}>Salir</button>
          </div>
        ) : (
          <Link to="/login" className="nav-user">
            <span className="user-icon"><UserCircle size={28} /></span>
            <span className="login-label">Iniciar sesión</span>
          </Link>
        )}
      </div>
    </header>
  )
}