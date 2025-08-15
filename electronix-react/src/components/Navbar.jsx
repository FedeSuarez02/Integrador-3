import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';
import { useState } from 'react';
import logo from '../assets/icon.png'; // tu logo

export default function Navbar() {
  const { totalItems } = useCart();
  const [q, setQ] = useState('');
  const nav = useNavigate();

  const buscar = (e) => {
    e.preventDefault();
    nav('/?q=' + encodeURIComponent(q));
  };

  return (
    <header className="header">
      <div className="header-inner">


        {/* LOGO Y NOMBRE  */}
        <Link to="/" className="brand">
          <span className="logo">
            <img src={logo} alt="Gremlinware Logo" style={{ height: '100px', marginRight: 10 }} />
          </span>
          <span className="name"></span>
        </Link>

        {/* PROMO DE ENVIOS  */}
        {/* Banner promo */}
<div className="promo">
  <span className="badge">
    <span className="truck">🚚</span> ENVÍO GRATIS
  </span>
  <span className="promo-text">
    en pedidos desde <strong>$150.000</strong>
  </span>
</div>




        {/* NAVEGACION  */}

        <nav className="nav">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/carrito">Carrito ({totalItems})</NavLink>
        </nav>



        <form onSubmit={buscar} className="row">
          <input
            className="input"
            placeholder="Buscar productos..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="btn">Buscar</button>
        </form>
      </div>
    </header>
  );
}


