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

router.post('/', (req, res) => {
  const { title, description, status, priority } = req.body;

  const validStatus = ['pending', 'in_progress', 'done'];
  const validPriority = ['low', 'medium', 'high'];

  if (!title || !description || !status || !priority) {
    return res.status(400).json({ error: 'title, description, status and priority are required' });
  }

  if (!validStatus.includes(status)) //si el status no está dentro de la lista de status válidos; error     //if (status !== validStatus) --> no se puede porque status es un string y validStatus un array
  {
    return res.status(400).json({ error: 'the status field is not a valid status' });
  }

  if (!validPriority.includes(priority)) //si el priority no está dentro de la lista de prioritys válidos; error
  {
    return res.status(400).json({ error: 'the priority field is not a valid priority' });
  }

  const lastTask = tasks[tasks.length - 1]; // obtener la última tarea del array (para saber cuál es el último id usado)
  const newId = lastTask ? lastTask.id + 1 : 1; // generar un nuevo id: si hay tareas → último id + 1, si no → empezar en 1

  const newTask = {
    id: newId,
    title,
    description,
    status,
    priority
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

module.exports = router;