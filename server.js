const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

app.post("/api/register", (req, res) => {
    const { name, email, password } = req.body;

    console.log(name, email, password);

    res.json({
        message: "User registered successfully"
    });
});

app.post("/api/add", (req, res) => {
    console.log(req.body);
    res.json({
        message: "Book added successfully"
    });
});

app.put("/api/update/:id", (req, res) => {
    console.log(req.body);
    res.json({
        message: "Book updated successfully"
    });
});

app.delete("/api/delete/:id", (req, res) => {
    console.log(req.body);
    res.json({
        message: "Book deleted successfully"
    });
});


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("DB connected ");
  })
  .catch((err) => {
    console.log("Database connection failed:", err.message);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



