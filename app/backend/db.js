const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'habits.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const EMPTY = { habits: [], completions: [], nextHabitId: 1, nextCompletionId: 1 };

function read() {
  if (!fs.existsSync(dbPath)) return structuredClone(EMPTY);
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch {
    return structuredClone(EMPTY);
  }
}

function write(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { read, write };
