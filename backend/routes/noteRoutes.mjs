import express from "express";
import authMiddleware from "../middleware/authMiddleware.mjs";
import Note from "../models/Note.mjs";

const router = express.Router();

// ====================
// CREATE/UPLOAD NOTE
// ====================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    const newNote = new Note({
      userId: req.user.id,
      title,
      content,
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ====================
// GET ALL NOTES FOR USER
// ====================
router.get("/my-notes", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ====================
// GET SINGLE NOTE BY ID
// ====================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    // Ensure the note belongs to the logged-in user
    if (note.userId.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
