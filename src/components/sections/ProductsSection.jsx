import { products } from '../../data/products'
import ProductCard from '../products/ProductCard'

export default function ProductsSection() {
  return (
    <section className="section products-section" id="soluciones">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">LO QUE HACEMOS</span><h2>Soluciones que conectan<br /><span>ingeniería y tecnología.</span></h2></div>
          <p>Conoce nuestras líneas de productos y servicios. Cada proyecto puede adaptarse a los requerimientos de tu organización.</p>
        </div>
        <div className="products-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </div>
    </section>
  )
}