import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./configs/db.js";

import authRouter from "./routes/authRoutes.js";
import leadRouter from "./routes/leadRoutes.js";

const app = express();

const PORT = process.env.PORT || 4000;

// Connect MongoDB
await connectDB();

// Trust Render proxy
app.set("trust proxy", 1);

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://greencart123.netlify.app", // Replace with your Vercel URL after deployment
    ],
    credentials: true,
  })
);

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Test Route
app.get("/", (req, res) => {
  res.send("LeadDesk API is Working");
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/leads", leadRouter);

// Start Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});