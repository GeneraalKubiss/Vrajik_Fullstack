const express = require("express");
const cors = require("cors");
const movies = require("./data/movies");

const app = express();
app.use(cors());
app.use(express.json());

let data = movies;

// GET
app.get("/movies", (req, res) => {
    res.json(data);
});

// POST
app.post("/movies", (req, res) => {
    const newMovie = {
        id: Date.now(),
        ...req.body
    };
    data.push(newMovie);
    res.json(newMovie);
});

// DELETE
app.delete("/movies/:id", (req, res) => {
    data = data.filter(m => m.id != req.params.id);
    res.json({ message: "deleted" });
});

// 🔥 EDIT (NOVÉ)
app.put("/movies/:id", (req, res) => {
    data = data.map(m =>
        m.id == req.params.id ? { ...m, ...req.body } : m
    );
    res.json({ message: "updated" });
});

app.listen(3000, () => {
    console.log("Server běží na http://localhost:3000");
});