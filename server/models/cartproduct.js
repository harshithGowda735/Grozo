import mongoose from "mongoose";
 const cartProductSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.ObjectId,
        ref: "User"
    },
    product_id: {
        type: mongoose.Schema.ObjectId,
        ref: "Product"
    },
    quantity: {
        type: Number,
        required: true,
        default:1
    },
}, {timestamps: true});
 export const CartProduct = mongoose.model("CartProduct", cartProductSchema);
