// src/services/api.js
import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
const api = axios.create({ baseURL, timeout: 8000 })

export const Products = {
  async list(params = {}) {
    const { data } = await api.get('/productos', { params })
    return data.map(p => ({
      id: p._id || p.id,
      title: p.title,
      price: p.price,
      thumbnail: p.thumbnail || '',
      description: p.description || '',
      category: p.category || 'general'
    }))
  },
  async byId(id) {
    const { data } = await api.get(`/productos/${id}`)
    return {
      id: data._id || data.id,
      title: data.title,
      price: data.price,
      thumbnail: data.thumbnail || '',
      description: data.description || '',
      category: data.category || 'general'
    }
  }
}

// ⬇️ Añadí este bloque
export const Orders = {
  // items: [{ id, title, price, qty }]
  async create({ items, customer = {} }) {
    const { data } = await api.post('/carrito', { items, customer })
    return data  // { ok, orderId }
  }
}

export default api
