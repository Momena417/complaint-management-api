// server.js
const express = require("express");

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("CMS PoC Running");
});

// Complaint creation PoC endpoint
app.post("/api/v1/complaints", (req, res) => {
  const { category, description } = req.body;

  // Basic validation
  if (!category || !description) {
    return res.status(400).json({
      message: "Category and description are required."
    });
  }

  // Fake "saved" complaint object
  const complaint = {
    id: Date.now().toString(),
    category,
    description,
    status: "New",
    createdAt: new Date().toISOString()
  };

  res.status(201).json({
    message: "Complaint created successfully",
    data: complaint
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`PoC API running on port ${PORT}`);
});
