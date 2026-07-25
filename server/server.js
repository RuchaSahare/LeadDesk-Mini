import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./configs/db.js";

import authRouter from "./routes/authRoutes.js";
import leadRouter from "./routes/leadRoutes.js";

const app = express();

const PORT = process.env.PORT || 4000;

// ES Module dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect MongoDB
await connectDB();

// Trust Render proxy
app.set("trust proxy", 1);

// CORS
app.use(
  cors({
    origin: "https://leaddesk-mini-1-ze6a.onrender.com",
    credentials: true,
  })
);

// Middlewares
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/leads", leadRouter);

// Serve React Build
app.use(express.static(path.join(__dirname, "public")));

// Handle all non-API routes
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});