import { Link, useNavigate } from 'react-router-dom'
import Carrito from '../components/Carrito.jsx'
import { useCart } from '../contexts/CartContext.jsx'

export default function CarritoPage(){
  const { items } = useCart()
  const nav = useNavigate()
  const ir = () => { if(items.length) nav('/pago') }
  return (
    <section>
      <h1>Tu carrito</h1>
      <Carrito />
      <div className="row end">
        <Link className="link" to="/">Seguir comprando</Link>
        <button className="btn" disabled={!items.length} onClick={ir}>Confirmar pedido</button>
      </div>
    </section>
  )
}
