import { Link } from 'react-router-dom'
import { Cpu, Search, UserCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [search, setSearch] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    if (search.trim()) {
      document.getElementById('soluciones')?.scrollIntoView({ behavior: 'smooth' })
      setSearch('')
    }
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="VoltLogic inicio">
          <span className="brand-symbol"><Cpu size={25} strokeWidth={2.2} /></span>
          <span className="brand-name">VOLTLOGIC<small>INGENIERÍA Y TECNOLOGÍA</small></span>
        </Link>

        <nav className="nav-links">
          <a href="/#empresa">Empresa</a>
          <a href="/#contacto">Contacto</a>
          <a href="/#soluciones">Servicios</a>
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
            <Link to="/cuenta" className="login-label">{user.name}</Link>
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
