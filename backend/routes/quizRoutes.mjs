import express from "express";
import authMiddleware from "../middleware/authMiddleware.mjs";
import Quiz from "../models/Quiz.mjs";

const router = express.Router();

// ====================
// GET ALL QUIZZES FOR LOGGED-IN USER
// ====================
router.get("/my-quizzes", authMiddleware, async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.status(200).json(quizzes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ====================
// GET SINGLE QUIZ BY ID
// ====================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    // Ensure the quiz belongs to the logged-in user
    if (quiz.userId.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(quiz);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
