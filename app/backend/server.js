const express = require('express');
const cors = require('cors');
const habitsRouter = require('./routes/habits');
const completionsRouter = require('./routes/completions');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/habits', habitsRouter);
app.use('/api/completions', completionsRouter);

app.listen(PORT, () => {
  console.log(`Backend en cours sur http://localhost:${PORT}`);
});
