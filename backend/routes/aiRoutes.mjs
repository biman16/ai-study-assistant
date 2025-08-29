import express from "express";
import authMiddleware from "../middleware/authMiddleware.mjs";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

// Initialize the Google AI Client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ===================================
// SUMMARIZE TEXT (Protected Route)
// ===================================
router.post("/summarize", authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;

    // 1. Basic validation
    if (!text) {
      return res.status(400).json({ message: "Text to summarize is required." });
    }

    // 2. Select the AI model
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // 3. Create the prompt
    const prompt = `Summarize the following text into 3 clear and concise bullet points:\n\n"${text}"`;

    // 4. Send the prompt to the AI
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    // 5. Send the summary back to the user
    res.json({ summary });

  } catch (err) {
    console.error("AI summarization error:", err);
    res.status(500).json({ message: "Failed to generate summary." });
  }
});

export default router;