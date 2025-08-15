import Order from '../models/Order.js'
import Product from '../models/Product.js'
export async function postCart(req,res){
  const { items } = req.body || {}
  if(!Array.isArray(items) || !items.length) return res.status(400).json({ message:'items[] requerido' })
  console.log('🧾 Carrito recibido:', JSON.stringify(items,null,2))
  const ids = items.map(i=>i.id)
  const products = await Product.find({ _id: { $in: ids } })
  const map = new Map(products.map(p=>[String(p._id), p]))
  const orderItems = items.map(i=>{ const p = map.get(String(i.id)); return { product: p?._id || i.id, title: p?.title || 'Producto', price: p?.price || 0, qty: Number(i.qty)||1 } })
  const order = await Order.create({ items: orderItems })
  res.status(201).json({ ok:true, orderId: order._id })
}
