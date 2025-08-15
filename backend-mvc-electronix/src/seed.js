import 'dotenv/config'
import { connectDB } from './config/db.js'
import Product from './models/Product.js'
const uri = process.env.MONGODB_URI
await connectDB(uri)
await Product.deleteMany({})
await Product.insertMany([
  { title:'CPU AMD Ryzen 7 7800X3D', description:'AM5, 8C/16T, gaming extremo', price:549999, thumbnail:'https://picsum.photos/seed/ryzen/800/600', stock:10, category:'componentes' },
  { title:'GPU NVIDIA RTX 5070', description:'12GB GDDR7, DLSS 3', price:899999, thumbnail:'https://picsum.photos/seed/rtx5070/800/600', stock:8, category:'componentes' },
  { title:'Mother ASUS X670', description:'Chipset X670, DDR5, PCIe 5.0', price:459999, thumbnail:'httpsum.photos/seed/asusx670/800/600'.replace('httpsum','https://pics') , stock:12, category:'componentes' },
  { title:'Teclado Mecánico Wireless', description:'Switches hot-swap, RGB', price:129999, thumbnail:'https://picsum.photos/seed/keyboard/800/600', stock:25, category:'perifericos' },
  { title:'Auriculares Gamer 7.1', description:'Sonido envolvente', price:99999, thumbnail:'https://picsum.photos/seed/headset/800/600', stock:30, category:'sonido' },
  { title:'Parlante Bluetooth 60W', description:'Batería 12h, resistente agua', price:159999, thumbnail:'https://picsum.photos/seed/speaker/800/600', stock:18, category:'sonido' },
  { title:'Smartphone Android Pro', description:'AMOLED 120Hz, 256GB', price:599999, thumbnail:'https://picsum.photos/seed/phone/800/600', stock:20, category:'smartphones' },
  { title:'Silla Gamer', description:'Ergonómica, piel sintética', price:199999, thumbnail:'https://picsum.photos/seed/chair/800/600', stock:10, category:'gaming' }
])
console.log('✅ Seed completado')
process.exit(0)
