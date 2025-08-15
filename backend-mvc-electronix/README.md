# Backend Electronix (MVC)
- CRUD productos en `/api/products` y alias `/api/productos` (GET/POST/PUT/DELETE)
- POST carrito en `/api/cart` y alias `/api/carrito`
- Mercado Pago opcional: `POST /api/mercadopago/preference`
- Script `npm run seed` para cargar productos de electrónica

## Uso
```
npm install
cp .env.example .env  # completar MONGODB_URI y CORS_ORIGIN
npm run dev           # API en http://localhost:4000
# (opcional) seed
npm run seed
```
