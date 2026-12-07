import { products } from '../../data/products'
import ProductCard from '../products/ProductCard'

export default function ProductsSection() {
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
        <div className="products-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </div>
    </section>
  )
}
