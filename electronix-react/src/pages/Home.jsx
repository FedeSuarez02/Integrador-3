import { useSearchParams, Link } from 'react-router-dom'
import useProducts from '../hooks/useProducts.js'
import ProductoCard from '../components/ProductoCard.jsx'
import hero from '../assets/hero.svg'

const CATS = [
  { key: 'todo', label: 'Todo' },
  { key: 'componentes', label: 'Componentes' },
  { key: 'perifericos', label: 'Periféricos' },
  { key: 'sonido', label: 'Sonido' },
  { key: 'smartphones', label: 'Smartphones' },
  { key: 'gaming', label: 'Gaming' },
]

export default function Home(){
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('cat') || 'todo'
  const { products, loading, error } = useProducts({ q, category: category === 'todo' ? '' : category })

  const setCat = (key) => {
    const p = new URLSearchParams(params)
    key === 'todo' ? p.delete('cat') : p.set('cat', key)
    setParams(p, { replace: true })
  }

  return (
    <section>
      <div className="hero">
        <div>
          <h1>Hardware, audio y smartphones — <span style={{color:'#7dd3fc'}}>tecnología</span> al precio justo</h1>
          <p>Componentes de PC, periféricos, parlantes, celulares y más. Envíos a todo el país.</p>
          <div className="cta">
            <Link to="/?cat=componentes" className="btn">Ver Componentes</Link>
            <Link to="/?cat=gaming" className="btn secondary">Ofertas Gaming</Link>
          </div>
        </div>
        <img src={hero} alt="Arte hero de Gremlinware" />
      </div>

      {/* Categorías */}
      <div className="row" style={{gap:8, flexWrap:'wrap', margin:'6px 0 12px'}}>
        {CATS.map(c => (
          <button
            key={c.key}
            className="btn secondary"
            onClick={() => setCat(c.key)}
            style={category === c.key ? { borderColor:'#3b82f6', boxShadow:'0 0 10px rgba(59,130,246,.25)' } : {}}
            aria-pressed={category === c.key}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Contenido */}
      {loading && <p>Cargando productos…</p>}
      {error && <p>Error: {String(error)}</p>}

      {!loading && !error && products.length > 0 && (
        <div className="grid">
          {products.map(p => <ProductoCard key={p.id} product={p} />)}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div style={{border:'1px solid var(--line)', borderRadius:16, padding:20, color:'var(--muted)'}}>
          No encontramos productos {category !== 'todo' ? `en “${CATS.find(c=>c.key===category)?.label}”` : ''}.
        </div>
      )}
    </section>
  )
}
