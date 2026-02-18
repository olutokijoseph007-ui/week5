// Import express
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Node.js Study Practice 🚀");
});

// About route
app.get("/about", (req, res) => {
  res.json({
    project: "Node.js Basics",
    packageManager: "npm / yarn",
    author: "Jo Boy"
  });
});

// POST example
app.post("/data", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  res.json({
    message: `Hello ${name}, you are learning Node.js!`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
