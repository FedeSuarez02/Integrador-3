import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import productRoutes from './routes/productRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import mpRoutes from './routes/mpRoutes.js'
const app = express()
app.use(morgan('dev'))
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*' }))
app.get('/', (_,res)=>res.json({ ok:true, service:'backend-electronix' }))
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)
app.use('/api/mercadopago', mpRoutes)
app.use('/api/productos', productRoutes)
app.use('/api/carrito', cartRoutes)
app.use((_,res)=>res.status(404).json({ message:'Ruta no encontrada' }))
export default app
