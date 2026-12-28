const express = require("express");
const noteRoutes = require("./routes/noteRoutes");
const errorHandler = require("./middleware/errorHandler");
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());
app.use("/api/v1/notes", noteRoutes);

// Health-check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Notes Task API is running",
  });
});
// Centralized error handling middleware
app.use(errorHandler);
module.exports = app;
