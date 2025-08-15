import { useCart } from '../contexts/CartContext.jsx'
export default function Carrito(){
  const { items, setQty, remove, totalPrice } = useCart()
  if(!items.length) return <p>Tu carrito está vacío.</p>
  return (
    <div className="cart">
      {items.map(it => (
        <div key={it.id} className="cart-item">
          <img src={it.thumbnail} alt={it.title} />
          <div>
            <strong>{it.title}</strong>
            <div className="ci-controls">
              <input type="number" min={1} value={it.qty} onChange={e=>setQty(it.id, Number(e.target.value))} />
              <span>${(it.price * it.qty).toLocaleString()}</span>
              <button className="link" onClick={()=>remove(it.id)}>Quitar</button>
            </div>
          </div>
        </div>
      ))}
      <div className="row end"><strong>Total: ${totalPrice.toLocaleString()}</strong></div>
    </div>
  )
}
