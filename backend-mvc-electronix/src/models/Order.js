import mongoose from 'mongoose'
const OrderItemSchema = new mongoose.Schema({ product:{ type:mongoose.Schema.Types.ObjectId, ref:'Product', required:true }, title:String, price:Number, qty:{ type:Number, min:1, required:true } },{ _id:false })
const OrderSchema = new mongoose.Schema({ items:{ type:[OrderItemSchema], default:[] }, status:{ type:String, enum:['created','paid','cancelled'], default:'created' }, mpPreferenceId:{ type:String, default:null } },{ timestamps:true })
export default mongoose.model('Order', OrderSchema)
