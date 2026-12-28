const Note = require("../models/Note");

// Create a new note
const createNote = async (req, res) => {
  const { completed, title, sort, page, limit } = req.query;
  const pageNumber = Math.max(parseInt(page) || 1, 1);
  const limitNumber = Math.max(parseInt(limit) || 10, 1);

  const skip = (pageNumber - 1) * limitNumber;

  const note = await Note.create({
    title,
    content,
    completed,
  });

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: note,
  });
};

// Get all notes
// Get all notes with filtering, sorting and pagination
const getNotes = async (req, res) => {
  const { completed, title, sort, page, limit } = req.query;

  // Pagination calculations
  const pageNumber = Math.max(parseInt(page) || 1, 1);
  const limitNumber = Math.max(parseInt(limit) || 10, 1);
  const skip = (pageNumber - 1) * limitNumber;

  // Filtering
  const filter = {};

  if (completed !== undefined) {
    filter.completed = completed === "true";
  }

  if (title) {
    filter.title = { $regex: title, $options: "i" };
  }

  // Sorting
  let sortOption = {};

  if (sort === "latest") {
    sortOption = { createdAt: -1 };
  } else if (sort === "oldest") {
    sortOption = { createdAt: 1 };
  }

  // Fetch notes
  const notes = await Note.find(filter)
    .sort(sortOption)
    .skip(skip)
    .limit(limitNumber);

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
