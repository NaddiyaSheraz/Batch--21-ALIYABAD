import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import mongoose from "mongoose"
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import helmet from "helmet";
// import mongoSanitize from "express-mongo-sanitize";
//updated
import userRoutes from "./routes/authRoutes.js";

//.env file ki values ko process.env mein load karta hai.
dotenv.config();



//Express application create karta hai.
const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// MongoDB sanitize middleware
// app.use(mongoSanitize());

//Incoming JSON request body ko parse karta hai taake req.body mein data mil sake.
app.use(express.json());

// Request cookies ko parse karta hai taake req.cookies se access kar sako.
app.use(cookieParser());


// Authentication routes ko /api/auth baseURL ke saath connect karta hai.
app.use("/api/auth", authRoutes);
//update
app.use((req, res, next) => {
  console.log("REQUEST:", req.method, req.originalUrl);
  next();
});
//updated
app.use("/api/users", userRoutes);


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

console.log("Database Name:", mongoose.connection.name);


startServer();