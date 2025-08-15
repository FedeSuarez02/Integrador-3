import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext.jsx'
export default function ProductoCard({ product }){
  const { add } = useCart()
  return (
    <article className="card">
      <Link to={`/producto/${product.id}`} className="thumb">
        <img src={product.thumbnail} alt={product.title} />
      </Link>
      <div className="card-body">
        <span className="tag">{product.category || 'general'}</span>
        <h3 className="title">{product.title}</h3>
        <div className="row">
          <span className="price">${product.price.toLocaleString()}</span>
          <button className="btn" onClick={()=>add(product,1)}>Agregar</button>
        </div>
      </div>
    </article>
  )
}
