import { useEffect, useState } from 'react'
import { products as fallbackProducts } from '../../data/products'
import ProductCard from '../products/ProductCard'

function formatPrice(precio) {
  if (precio === null || precio === undefined) return 'Cotizar'
  const num = Number(precio)
  if (Number.isNaN(num)) return String(precio)
  return `$${num.toLocaleString('es-MX')} MXN`
}

export default function ProductsSection() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/productos')
      .then(res => {
        if (!res.ok) throw new Error('No se pudo cargar el catálogo')
        return res.json()
      })
      .then(data => {
        const mapped = data.map(p => ({
          id: p.id,
          slug: p.slug,
          category: p.categoria,
          title: p.nombre,
          description: p.descripcion,
          price: formatPrice(p.precio),
          priceNote: p.precio_nota,
          icon: p.icono,
          features: Array.isArray(p.caracteristicas) ? p.caracteristicas : []
        }))
        setItems(mapped)
      })
      .catch(() => {
        setItems(fallbackProducts)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="section products-section" id="soluciones">
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NUESTROS SERVICIOS</span>
            <h2>¿QUÉ PODEMOS HACER<br /><span>POR TU PROYECTO?</span></h2>
          </div>
          <p>Conoce nuestras soluciones en ingeniería, electrónica, desarrollo web e infraestructura tecnológica.</p>
        </div>
        {loading ? (
          <p style={{ color: '#555' }}>Cargando catálogo desde el servidor...</p>
        ) : (
          <div className="products-grid">
            {items.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}