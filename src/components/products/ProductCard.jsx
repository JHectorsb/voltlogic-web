import { Activity, Volume2, Database, Server, ArrowUpRight } from 'lucide-react'

const icons = { activity: Activity, volume: Volume2, database: Database, server: Server }

export default function ProductCard({ product, index }) {
  const Icon = icons[product.icon]
  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className="product-icon"><Icon size={23} /></span>
        <span className="product-number">0{index + 1}</span>
      </div>
      <span className="eyebrow">{product.category}</span>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <ul className="feature-list">
        {product.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
      <div className="product-card-bottom">
        <div><strong>{product.price}</strong><small>{product.priceNote}</small></div>
        <a href="#contacto" className="icon-link" aria-label={`Solicitar información sobre ${product.title}`}><ArrowUpRight size={20} /></a>
      </div>
    </article>
  )
}