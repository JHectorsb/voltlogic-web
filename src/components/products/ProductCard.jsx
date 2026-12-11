import { Activity, Volume2, Database, Server, ArrowUpRight } from 'lucide-react'

const icons = { activity: Activity, volume: Volume2, database: Database, server: Server }

export default function ProductCard({ product, index }) {
  const Icon = icons[product.icon] || Activity
  const detailAnchor = product.slug ? `#detalle-${product.slug}` : '#detalles-servicios'

  return (
    <article className="product-card">
      <div className="product-card-head">
        <span className="product-icon"><Icon size={25} /></span>
        <span className="product-index">0{index + 1}</span>
      </div>
      <span className="product-category">{product.category}</span>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <ul>
        {product.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
      <div className="product-card-foot">
        <div><strong>{product.price}</strong><small>{product.priceNote}</small></div>
        <a href={detailAnchor} aria-label={`Ver detalles de ${product.title}`} title="Ver detalles completos">
          <ArrowUpRight size={20} />
        </a>
      </div>
    </article>
  )
}