import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './contexts/CartContext.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import ProductoDetalle from './pages/ProductoDetalle.jsx'
import CarritoPage from './pages/Carrito.jsx'
import Pago from './pages/Pago.jsx'

export default function App(){
  return (
    <CartProvider>
      <div className="app">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/producto/:id" element={<ProductoDetalle />} />
            <Route path="/carrito" element={<CarritoPage />} />
            <Route path="/pago" element={<Pago />} />
          </Routes>
        </main>
        <footer className="footer">© {new Date().getFullYear()} Gremlinware</footer>
      </div>
    </CartProvider>
  )
}

