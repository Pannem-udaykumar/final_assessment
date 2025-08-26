const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DATA_FILE = './todos.json';


const readTodos = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(data || '[]');
};


const writeTodos = (todos) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
};


app.get('/todos', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});


app.post('/todos', (req, res) => {
  const todos = readTodos();
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description required' });
  }
  const newTodo = { title, description };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});


app.put('/todos/:index', (req, res) => {
  const todos = readTodos();
  const index = parseInt(req.params.index);
  if (index < 0 || index >= todos.length) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description required' });
  }

  todos[index] = { title, description };
  writeTodos(todos);
  res.json(todos[index]);
});


app.delete('/todos/:index', (req, res) => {
  const todos = readTodos();
  const index = parseInt(req.params.index);
  if (index < 0 || index >= todos.length) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const removed = todos.splice(index, 1);
  writeTodos(todos);
  res.json(removed[0]);
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});