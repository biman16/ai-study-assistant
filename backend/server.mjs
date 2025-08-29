import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// Import Routes
import authRoutes from "./routes/authRoutes.mjs";
import noteRoutes from "./routes/noteRoutes.mjs";
import aiRoutes from "./routes/aiRoutes.mjs";
import quizRoutes from "./routes/quizRoutes.mjs";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Server is running");
});

// ====================
// CONNECT TO MONGODB FIRST
// ====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    // Mount routes only after DB connects
    app.use("/auth", authRoutes);
    app.use("/api/notes", noteRoutes);
    app.use("/api/ai", aiRoutes);
    app.use("/api/quizzes", quizRoutes);

    // Start server
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
