const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "data", "interns.json");

// GET all interns
app.get("/interns", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

// ADD intern
app.post("/interns", (req, res) => {
  const interns = JSON.parse(fs.readFileSync(filePath));

  const newIntern = {
    id: Date.now(),
    ...req.body,
  };

  interns.push(newIntern);

  fs.writeFileSync(filePath, JSON.stringify(interns, null, 2));

  res.json(newIntern);
});

// DELETE intern
app.delete("/interns/:id", (req, res) => {
  const interns = JSON.parse(fs.readFileSync(filePath));

  const updated = interns.filter(
    (intern) => intern.id != req.params.id
  );

  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2));

  res.json({
    message: "Intern Deleted",
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});