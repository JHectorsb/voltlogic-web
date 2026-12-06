import { Link } from 'react-router-dom'
import { ArrowUpRight, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { products } from '../data/products'

export default function Account() {
  const { user, logout } = useAuth()
  return (
    <section className="account-page">
      <div className="container account-container">
        <div className="account-welcome">
          <span className="account-avatar"><UserRound size={26} /></span>
          <div><span className="eyebrow">ÁREA DE CLIENTES</span><h1>Hola, {user.name}</h1><p>{user.role === 'invitado' ? 'Estás navegando con una sesión de invitado.' : 'Has iniciado una sesión de demostración.'}</p></div>
        </div>
        <div className="notice"><strong>Sesión de demostración</strong><p>Por ahora esta sesión se guarda localmente en este navegador. La autenticación segura y los datos de cuenta se implementarán con PostgreSQL y una API.</p></div>
        <h2>Explora nuestras soluciones</h2>
        <div className="account-products">{products.map(p => <Link to="/#soluciones" className="account-product" key={p.id}><span>{p.category}</span><strong>{p.title}</strong><ArrowUpRight size={18} /></Link>)}</div>
        <button className="button button-outline" onClick={logout}><LogOut size={16} /> Cerrar sesión</button>
      </div>
    </section>
  )
}