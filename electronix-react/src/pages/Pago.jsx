import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Orders } from '../services/api.js'
import { useCart } from '../contexts/CartContext.jsx'

export default function Pago(){
  const { items, totalPrice, clear } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [ok, setOk] = useState(null)
  const nav = useNavigate()

  const confirmar = async () => {
    try{
      setLoading(true)
      const res = await Orders.sendCart(items)
      setOk(res)
      clear()
    }catch(err){ setError(err?.response?.data?.message || err?.message || 'Error al confirmar') }
    finally{ setLoading(false) }
  }

  const pagarMP = async () => {
    try{
      setLoading(true)
      const pref = await Orders.createMPPreference(items)
      const url = pref?.init_point || pref?.sandbox_init_point
      if(url) window.location.href = url
    }catch(err){ setError(err?.response?.data?.message || err?.message || 'Error al iniciar pago') }
    finally{ setLoading(false) }
  }

  if(ok) return (
    <section>
      <h1>¡Pedido confirmado!</h1>
      <p>Tu orden fue creada correctamente. ID: {ok.orderId}</p>
      <button className="btn" onClick={()=>nav('/')}>Volver al inicio</button>
    </section>
  )

  return (
    <section>
      <h1>Confirmar pedido</h1>
      {!items.length ? <p>No hay productos en el carrito.</p> : (
        <>
          <p>Total a pagar: <strong>${totalPrice.toLocaleString()}</strong></p>
          <div className="row">
            <button className="btn" disabled={loading} onClick={confirmar}>{loading?'Enviando…':'Confirmar y enviar'}</button>
            <button className="btn secondary" disabled={loading} onClick={pagarMP}>Pagar con Mercado Pago</button>
          </div>
          {error && <p className="error">{String(error)}</p>}
        </>
      )}
    </section>
  )
}
