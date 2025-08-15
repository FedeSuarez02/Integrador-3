import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
const CartContext = createContext(null)
const initial = (() => { try { return JSON.parse(localStorage.getItem('cart_v1')) ?? { items: [] } } catch { return { items: [] } } })()
function reducer(state, action){
  switch(action.type){
    case 'ADD':{
      const { product, qty } = action
      const i = state.items.findIndex(x => x.id === product.id)
      const items = i>=0 ? state.items.map((x,k)=>k===i?{...x, qty:x.qty+qty}:x) : [...state.items, { id:product.id, title:product.title, price:product.price, thumbnail:product.thumbnail, qty }]
      return { ...state, items }
    }
    case 'SET_QTY': return { ...state, items: state.items.map(x => x.id===action.id ? { ...x, qty: Math.max(1, action.qty) } : x) }
    case 'REMOVE': return { ...state, items: state.items.filter(x => x.id!==action.id) }
    case 'CLEAR': return { items: [] }
    default: return state
  }
}
export function CartProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initial)
  useEffect(()=>{ localStorage.setItem('cart_v1', JSON.stringify(state)) },[state])
  const totalItems = useMemo(()=> state.items.reduce((a,b)=>a+b.qty,0),[state.items])
  const totalPrice = useMemo(()=> state.items.reduce((a,b)=>a+b.qty*b.price,0),[state.items])
  const api = useMemo(()=>({ items:state.items, totalItems, totalPrice,
    add:(product,qty=1)=>dispatch({type:'ADD',product,qty}),
    setQty:(id,qty)=>dispatch({type:'SET_QTY',id,qty}),
    remove:(id)=>dispatch({type:'REMOVE',id}),
    clear:()=>dispatch({type:'CLEAR'}) }),[state.items,totalItems,totalPrice])
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}
export const useCart = () => { const v = useContext(CartContext); if(!v) throw new Error('useCart dentro de <CartProvider>'); return v }
