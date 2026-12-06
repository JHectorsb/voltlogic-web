import { Link, NavLink } from 'react-router-dom'
import { Cpu, LogIn, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"><Cpu size={21} /></span>
          <span>VOLT<span>LOGIC</span></span>
        </Link>
        <nav className="nav-links">
          <a href="/#soluciones">Soluciones</a>
          <a href="/#empresa">Empresa</a>
          <a href="/#contacto">Contacto</a>
        </nav>
        {user ? (
          <div className="nav-account">
            <Link className="account-link" to="/cuenta"><UserRound size={17} /> {user.name}</Link>
            <button className="button button-quiet nav-logout" onClick={logout}><LogOut size={16} /> Salir</button>
          </div>
        ) : (
          <Link className="button button-outline nav-login" to="/login"><LogIn size={16} /> Iniciar sesión</Link>
        )}
      </div>
    </header>
  )
}