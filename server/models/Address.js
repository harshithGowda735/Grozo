import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    address_line: {
        type: String,
        required: [true , "provide address line "],
        default: ""
        
    },
    
     city: {
        type: String,
        required: [true , "provide city"],
        default:""
     },
     state: {
        type: String,
        required: [true , "provide state"]
     },
     country: {
        type: String,
        required: [true , "provide country"]
     },
     pincode: {
        type: String,
        required: [true , "provide pincode"]
     },
     mobile: {
        type: Number,
        default: null
     },
     status: {
       boolean,
       default: true
     },
     user_id: {
        type: mongoose.Schema.ObjectId,
        ref: "User"
     }
}, {timestamps: true});

export const Address = mongoose.model("Address", addressSchema);
