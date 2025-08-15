import mercadopago from 'mercadopago'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
export async function createPreference(req,res){
  const { items } = req.body || {}
  if(!Array.isArray(items) || !items.length) return res.status(400).json({ message:'items[] requerido' })
  const token = process.env.MP_ACCESS_TOKEN; if(!token) return res.status(500).json({ message:'MP_ACCESS_TOKEN no configurado' })
  mercadopago.configure({ access_token: token })
  const ids = items.map(i=>i.id)
  const products = await Product.find({ _id:{ $in: ids } })
  const map = new Map(products.map(p=>[String(p._id), p]))
  const mpItems = items.map(i=>{ const p = map.get(String(i.id)); return { id:String(i.id), title:p?.title||'Producto', currency_id:'ARS', unit_price:Number(p?.price||0), quantity:Number(i.qty)||1 } })
  const back_urls = { success:process.env.MP_SUCCESS_URL, failure:process.env.MP_FAILURE_URL, pending:process.env.MP_PENDING_URL }
  try{
    const pref = await mercadopago.preferences.create({ items: mpItems, back_urls, auto_return:'approved' })
    const order = await Order.create({ items: mpItems.map(i=>({ product:i.id, title:i.title, price:i.unit_price, qty:i.quantity })), mpPreferenceId: pref.body.id })
    res.json({ id: pref.body.id, init_point: pref.body.init_point, sandbox_init_point: pref.body.sandbox_init_point, orderId: order._id })
  }catch(err){ console.error('MP error', err?.message||err); res.status(500).json({ message:'Error creando preferencia' }) }
}
