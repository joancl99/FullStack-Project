const express = require('express');
const tasksRoutes = require('./routes/tasks.routes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use('/tasks', tasksRoutes);

module.exports = app;