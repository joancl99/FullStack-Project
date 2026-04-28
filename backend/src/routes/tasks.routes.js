const express = require('express');

const router = express.Router();

const tasks = [
  {
    id: 1,
    title: 'Prepare backend structure',
    description: 'Create initial Express app structure',
    status: 'pending',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Create tasks endpoint',
    description: 'Implement GET /tasks',
    status: 'in_progress',
    priority: 'medium'
  }
];

router.get('/', (req, res) => {
  res.status(200).json(tasks);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);

  // validar que sea un número válido
  if (Number.isNaN(id)) { // si el id es inválido el id no es un número, es válido si es un número existente en tasks
    return res.status(400).json({ error: 'Invalid ID' });
  }

  // buscar la tarea
  const task = tasks.find(task => task.id === id); //para cada elemento task, comprueba si su id es igual al que yo busco

  // si no existe
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // devolver tarea
  res.status(200).json(task);
});

router.post('/', )

module.exports = router;