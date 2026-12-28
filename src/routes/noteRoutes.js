const express = require("express");
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();
const { body, param } = require("express-validator");
const validateRequest = require("../middleware/validateRequest");

// Create a new note
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),

    body("content")
      .optional()
      .isString()
      .withMessage("Content must be a string"),
  ],
  validateRequest,
  createNote,
);
router.get("/", getNotes);
// Update an existing note
router.patch(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid note ID"),

    body("title")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Title cannot be empty"),

    body("content")
      .optional()
      .isString()
      .withMessage("Content must be a string"),

    body("completed")
      .optional()
      .isBoolean()
      .withMessage("Completed must be true or false"),
  ],
  validateRequest,
  updateNote,
);
// Delete an existing note
router.delete(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid note ID")],
  validateRequest,
  deleteNote,
);

module.exports = router;
