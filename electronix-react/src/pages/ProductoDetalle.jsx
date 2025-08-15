import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Products } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'

export default function ProductoDetalle(){
  const { id } = useParams()
  const { add } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    (async()=>{
      try{
        const data = await Products.byId(id)
        setProduct(data)
      }catch(err){ setError(err?.message || 'Error al cargar producto') }
      finally{ setLoading(false) }
    })()
  },[id])

  if(loading) return <p>Cargando…</p>
  if(error) return <p>Error: {String(error)}</p>
  if(!product) return null

  return (
    <section className="detail">
      <img src={product.thumbnail} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p className="desc">{product.description}</p>
        <div className="row">
          <strong className="price">${product.price.toLocaleString()}</strong>
          <button className="btn" onClick={()=>add(product,1)}>Agregar al carrito</button>
        </div>
      </div>
    </section>
  )
}
