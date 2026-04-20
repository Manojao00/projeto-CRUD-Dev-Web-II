/**
 * Routes: TodoRoutes
 * Define os endpoints da API e associa aos métodos do controller
 */

const express = require('express');
const router = express.Router();
const TodoController = require('../controllers/todoController');

// POST /todos - Cria uma nova tarefa
router.post('/', TodoController.createTodo);

// GET /todos - Lista todas as tarefas
router.get('/', TodoController.getAllTodos);

// GET /todos/:id - Busca uma tarefa específica pelo ID
router.get('/:id', TodoController.getTodoById);

// PUT /todos/:id - Atualiza uma tarefa existente
router.put('/:id', TodoController.updateTodo);

// DELETE /todos/:id - Deleta uma tarefa
router.delete('/:id', TodoController.deleteTodo);

module.exports = router;
