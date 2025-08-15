import { Router } from 'express'
import { createPreference } from '../controllers/mpController.js'
const r = Router()
r.post('/preference', createPreference)
export default r
