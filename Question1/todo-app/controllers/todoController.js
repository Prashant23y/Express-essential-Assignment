const { readTodos, writeTodos } = require("../models/todoModel");

function getTodos(req, res) {
  const data = readTodos();
  res.status(200).json(data.todos);
}

function createTodo(req, res) {
  const { title, completed } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const data = readTodos();

  const newTodo = {
    id: Date.now(),
    title,
    completed: completed || false,
  };

  data.todos.push(newTodo);
  writeTodos(data);

  res.status(201).json(newTodo);
}

function searchTodos(req, res) {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ message: "Query is required" });
  }

  const data = readTodos();
  const result = data.todos.filter((todo) =>
    todo.title.toLowerCase().includes(q.toLowerCase())
  );

  res.status(200).json(result);
}

function updateTodo(req, res) {
  const id = Number(req.params.id);
  const updates = req.body;

  const data = readTodos();
  const index = data.todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  data.todos[index] = { ...data.todos[index], ...updates };
  writeTodos(data);

  res.status(200).json(data.todos[index]);
}

function deleteTodo(req, res) {
  const id = Number(req.params.id);

  const data = readTodos();
  const index = data.todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const deletedTodo = data.todos.splice(index, 1);
  writeTodos(data);

  res.status(200).json(deletedTodo[0]);
}

module.exports = {
  getTodos,
  createTodo,
  searchTodos,
  updateTodo,
  deleteTodo,
};
