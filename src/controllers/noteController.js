const Note = require("../models/Note");

// Create a new note
const createNote = async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    title,
    content,
  });

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: note,
  });
};

// Get all notes
const getNotes = async (req, res) => {
  const notes = await Note.find();

  res.status(200).json({
    success: true,
    count: notes.length,
    data: notes,
  });
};

// Update an existing note
const updateNote = async (req, res) => {
  const { id } = req.params;

  const updatedNote = await Note.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedNote) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Note updated successfully",
    data: updatedNote,
  });
};

// Delete an existing note
const deleteNote = async (req, res) => {
  const { id } = req.params;

  const deletedNote = await Note.findByIdAndDelete(id);

  if (!deletedNote) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Note deleted successfully",
  });
};

module.exports = { createNote, getNotes, updateNote, deleteNote };
