require('dotenv').config();

const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
app.use(cors());
app.use(express.json());

const db = new Database('database.db');

// Create table
db.prepare(`
  CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise TEXT,
    weight INTEGER,
    reps INTEGER,
    date TEXT
  )
`).run();


// HEALTH CHECK
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// CREATE
app.post('/items', (req, res) => {
  const { exercise, weight, reps, date } = req.body;

  const result = db.prepare(`
    INSERT INTO workouts (exercise, weight, reps, date)
    VALUES (?, ?, ?, ?)
  `).run(exercise, weight, reps, date);

  const newItem = db.prepare(`
    SELECT * FROM workouts WHERE id = ?
  `).get(result.lastInsertRowid);

  res.json(newItem);
});


// READ
app.get('/items', (req, res) => {
  const items = db.prepare(`
    SELECT * FROM workouts ORDER BY id DESC
  `).all();

  res.json(items);
});


// UPDATE
app.put('/items/:id', (req, res) => {
  const { id } = req.params;
  const { exercise, weight, reps, date } = req.body;

  db.prepare(`
    UPDATE workouts
    SET exercise=?, weight=?, reps=?, date=?
    WHERE id=?
  `).run(exercise, weight, reps, date, id);

  const updated = db.prepare(`
    SELECT * FROM workouts WHERE id=?
  `).get(id);

  res.json(updated);
});


// DELETE
app.delete('/items/:id', (req, res) => {
  const { id } = req.params;

  db.prepare(`
    DELETE FROM workouts WHERE id=?
  `).run(id);

  res.json({ success: true });
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});