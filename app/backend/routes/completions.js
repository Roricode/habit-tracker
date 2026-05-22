const express = require('express');
const router = express.Router();
const { read, write } = require('../db');

// POST /api/completions/:habitId/:date — mark as done
router.post('/:habitId/:date', (req, res) => {
  const habitId = parseInt(req.params.habitId, 10);
  const { date } = req.params;

  const db = read();
  const exists = db.completions.some(
    c => c.habit_id === habitId && c.completed_date === date
  );

  if (!exists) {
    db.completions.push({ id: db.nextCompletionId++, habit_id: habitId, completed_date: date });
    write(db);
  }

  res.status(201).json({ completed: true });
});

// DELETE /api/completions/:habitId/:date — unmark
router.delete('/:habitId/:date', (req, res) => {
  const habitId = parseInt(req.params.habitId, 10);
  const { date } = req.params;

  const db = read();
  db.completions = db.completions.filter(
    c => !(c.habit_id === habitId && c.completed_date === date)
  );
  write(db);

  res.json({ completed: false });
});

module.exports = router;
