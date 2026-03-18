import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/connectDB.js";
import userRouter from "./routes/userroutes.js";
 dotenv.config();

const app = express();

//Middleware
app.use(express.json());
app.use(cors({
    credentials: true,
    origin: process.env.FRONTEND_URL,
}));
app.use(cookieParser());
app.use(helmet({
    crossOriginResourcePolicy: false,
}));
app.use(morgan("tiny"));

//Routes
app.get("/", (req, res) => {
    res.json({message: "Hello World!"})
});
app.use("/api/user", userRouter)

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})