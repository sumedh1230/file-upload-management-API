

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});


app.post("/upload", upload.single("file"), (req, res) => {
  try {
    res.json({
      message: "File uploaded successfully",
      file: req.file
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.get("/file/:filename", (req, res) => {
  const filePath = __dirname + "/uploads/" + req.params.filename;
  res.sendFile(filePath);
});

const fs = require("fs");

app.delete("/file/:filename", (req, res) => {
  const filePath = "./uploads/" + req.params.filename;

  fs.unlink(filePath, (err) => {
    if (err) {
      return res.status(500).json({ error: "File not found" });
    }
    res.json({ message: "File deleted successfully" });
  });
});