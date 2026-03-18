import mongoose from "mongoose";
 const orderSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.ObjectId,
        ref: "User"
    },
    order_id: {
        type: String,
        required:[true,"provide order id"],
        unique:true
    },
   productId : {
        type : mongoose.Schema.ObjectId,
        ref : "product"
    },
    product_details:{
        
       Image:Array, 
       name:String,
       
    },
   payment_id:{
    type:String,
    default:""
   },
   payment_status:{
    type:String,
    default:""
   },
   order_status:{
    type:String,
    default:""
   },
   subtotal_amount:{
    type:Number,
    default:0
   },
   total_amount:{
    type:Number,
    default:0
   },
   invoice_reciet_url:{
    type:String,
    default:""
   },
     delivery_address : {
        type : mongoose.Schema.ObjectId,
        ref : 'address'
    },
   billing_address:{
    type:String,
    default:""
   },
} ,{timestamps:true});
export const Order = mongoose.model("Order", orderSchema);