import Product from '../models/Product.js'
export async function getAll(req,res){
  const { q='', category='' } = req.query
  const filter = {}
  if(q) filter.title = { $regex: q, $options: 'i' }
  if(category) filter.category = category
  const items = await Product.find(filter).sort({ createdAt:-1 })
  res.json(items)
}
export async function getById(req,res){
  const item = await Product.findById(req.params.id); if(!item) return res.status(404).json({message:'Producto no encontrado'}); res.json(item)
}
export async function createOne(req,res){
  try{ const item = await Product.create(req.body); res.status(201).json(item) }
  catch(err){ res.status(400).json({ message: err.message }) }
}
export async function updateOne(req,res){
  try{ const item = await Product.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true }); if(!item) return res.status(404).json({message:'Producto no encontrado'}); res.json(item) }
  catch(err){ res.status(400).json({ message: err.message }) }
}
export async function deleteOne(req,res){
  const item = await Product.findByIdAndDelete(req.params.id); if(!item) return res.status(404).json({message:'Producto no encontrado'}); res.json({ ok:true })
}
