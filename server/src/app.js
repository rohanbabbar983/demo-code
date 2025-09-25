import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes placeholder
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";

app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

export default app;
