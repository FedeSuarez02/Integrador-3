import { Router } from 'express'
import { postCart } from '../controllers/cartController.js'
const r = Router()
r.post('/', postCart)
export default r
