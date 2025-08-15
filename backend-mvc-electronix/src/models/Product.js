import mongoose from 'mongoose'
const ProductSchema = new mongoose.Schema({
  title: { type:String, required:true },
  description: { type:String, default:'' },
  price: { type:Number, required:true },
  thumbnail: { type:String, default:'' },
  stock: { type:Number, default:0 },
  category: { type:String, default:'general' }
},{ timestamps:true })
export default mongoose.model('Product', ProductSchema)
