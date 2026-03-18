import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type:Array,
        default:[]
    },
    category: {
        type: String,
        ref:"category"
    },
    subcategory: {
        type: String,
        ref:"subcategory"
    },
    unit: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    discount_price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
   
   moredetails: {
    type: Object,
    default: {}
   },
    stock: {
        type: Number,
        required: true
    },
    user_id: {
        type: mongoose.Schema.ObjectId,
        ref: "User"
    },
    published: {
        type: Boolean,
        default: false
    }
}, {timestamps: true});
 export const Product = mongoose.model("Product", productSchema);