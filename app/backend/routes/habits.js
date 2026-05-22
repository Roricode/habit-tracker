const express = require('express');
const router = express.Router();
const { read, write } = require('../db');

function getToday() {
  return new Date().toLocaleDateString('en-CA');
}

function computeStreak(completions, habitId) {
  const dates = completions
    .filter(c => c.habit_id === habitId)
    .map(c => c.completed_date);
  const dateSet = new Set(dates);
  const today = getToday();

  let streak = 0;
  let cursor = new Date();

  if (!dateSet.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const dateStr = cursor.toLocaleDateString('en-CA');
    if (dateSet.has(dateStr)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

// GET /api/habits
router.get('/', (req, res) => {
  const db = read();
  const today = getToday();
  const active = db.habits.filter(h => h.is_active);

  const result = active.map(habit => {
    const completedToday = db.completions.some(
      c => c.habit_id === habit.id && c.completed_date === today
    );
    return {
      ...habit,
      completedToday,
      streak: computeStreak(db.completions, habit.id)
    };
  });

  res.json(result);
});

// POST /api/habits
router.post('/', (req, res) => {
  const { name, description } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Le nom est obligatoire' });
  }

  const db = read();
  const habit = {
    id: db.nextHabitId++,
    name: name.trim(),
    description: description ? description.trim() : null,
    created_at: getToday(),
    is_active: 1
  };
  db.habits.push(habit);
  write(db);

  res.status(201).json({ ...habit, completedToday: false, streak: 0 });
});

// DELETE /api/habits/:id (soft-delete)
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const db = read();
  const habit = db.habits.find(h => h.id === id);
  if (habit) habit.is_active = 0;
  write(db);
  res.json({ success: true });
});

module.exports = router;
