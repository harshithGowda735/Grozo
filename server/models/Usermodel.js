import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true , "provide name"]
    },

    email: {
        type: String,
        required: [true,"provide email"],
        unique: true
    },

    password: {
        type: String,
        required: [true , "provide password"]
    },

    phone: {
        type: String,
        default: null
    },

    avatar: {
        type: String,
        default: ""
    },

    refreshToken: {
        type: String,
        default: ""
    },

    role: {
        type: String,
        enum: ["user","admin"],
        default: "user"
    },

    verifyEmail: {
        type: Boolean,
        default: false
    },

    last_login_date: {
        type: Date,
        default: null
    },

    status: {
        type: String,
        enum: ["Active","Inactive","Suspended"],
        default: "Active"
    },

    address_details: [
        {
            type: mongoose.Schema.ObjectId,
            ref: "address"
        }
    ],

    shopping_cart: [
        {
            type: mongoose.Schema.ObjectId,
            ref: "cartProduct"
        }
    ],

    orderHistory: [
        {
            type: mongoose.Schema.ObjectId,
            ref: "order"
        }
    ],

    forgot_password_otp: {
        type: String,
        default: null
    },

    forgot_password_expiry: {
        type: Date,
        default: null
    }

}, { timestamps: true });

export const User = mongoose.model("User", userSchema);