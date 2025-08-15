import { useEffect, useState } from 'react'
import { Products } from '../services/api.js'
export default function useProducts({ q='', category='' }={}){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(()=>{
    let on = true
    ;(async()=>{
      try{
        const list = await Products.list({ q, category })
        if(on) setProducts(list)
      }catch(err){ setError(err?.message || 'Error al cargar productos') }
      finally{ if(on) setLoading(false) }
    })()
    return ()=>{ on=false }
  },[q, category])
  return { products, loading, error }
}
