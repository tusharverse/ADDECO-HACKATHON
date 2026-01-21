const express = require("express");
const Note = require("../models/note");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/", protect, async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    user: req.user.id,
    title,
    content,
  });

  res.json(note);
});


router.get("/", protect, async (req, res) => {
  const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(notes);
});


router.put("/:id", protect, async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { title, content },
    { new: true }
  );

  if (!note) return res.status(404).json({ message: "Note not found" });

  res.json(note);
});


router.delete("/:id", protect, async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });

  if (!note) return res.status(404).json({ message: "Note not found" });

  res.json({ message: "✅ Note deleted" });
});

module.exports = router;