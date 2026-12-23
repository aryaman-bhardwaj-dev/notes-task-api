const express = require("express");
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

// Create a new note
router.post("/", createNote);
router.get("/", getNotes);
// Update an existing note
router.patch("/:id", updateNote);
// Delete an existing note
router.delete("/:id", deleteNote);
module.exports = router;
