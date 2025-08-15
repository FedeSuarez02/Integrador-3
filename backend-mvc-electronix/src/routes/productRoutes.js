import { Router } from 'express'
import * as c from '../controllers/productController.js'
const r = Router()
r.get('/', c.getAll); r.get('/:id', c.getById); r.post('/', c.createOne); r.put('/:id', c.updateOne); r.delete('/:id', c.deleteOne)
export default r
