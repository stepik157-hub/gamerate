const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS ratings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      game TEXT,
      graphics INTEGER,
      gameplay INTEGER,
      story INTEGER,
      sound INTEGER,
      replay INTEGER
    )
  `);
});

app.post("/rate", (req, res) => {
  const { game, graphics, gameplay, story, sound, replay } = req.body;

  db.run(
    `INSERT INTO ratings (game, graphics, gameplay, story, sound, replay)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [game, graphics, gameplay, story, sound, replay],
    () => res.sendStatus(200)
  );
});

app.get("/average/:game", (req, res) => {
  db.get(
    `SELECT
      AVG(graphics) as graphics,
      AVG(gameplay) as gameplay,
      AVG(story) as story,
      AVG(sound) as sound,
      AVG(replay) as replay
     FROM ratings
     WHERE game = ?`,
    [req.params.game],
    (err, row) => res.json(row)
  );
});

app.listen(3000, () => {
  console.log("Server běží na http://localhost:3000");
});
// ===== KOMENTÁŘE =====
db.run(`
CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT
)`);

app.post("/comment", (req, res) => {
    const { text } = req.body;
    db.run("INSERT INTO comments (text) VALUES (?)", [text]);
    res.sendStatus(200);
});

app.get("/comments", (req, res) => {
    db.all("SELECT * FROM comments ORDER BY id DESC", (err, rows) => {
        res.json(rows);
    });
});
