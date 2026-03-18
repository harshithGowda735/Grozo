import mongoose from "mongoose";
import dotenv from "dotenv";
 dotenv.config();
const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected to database:", connection.connection.name);
    } catch (error) {
        console.log(error);
    }
};

export default connectDB;
