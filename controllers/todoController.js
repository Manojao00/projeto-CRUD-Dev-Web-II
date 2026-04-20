/**
 * Controller: TodoController
 * Responsável pela lógica de negócio e processamento das requisições
 * Intermedia entre as rotas e o model
 */

const Todo = require('../models/todo');

class TodoController {
    /**
     * Cria uma nova tarefa
     * POST /todos
     */
    static async createTodo(req, res, next) {
        try {
            const { title, completed } = req.body;

            // Validação: título é obrigatório
            if (!title || title.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'O campo "title" é obrigatório'
                });
            }

            // Validação: completed deve ser boolean se fornecido
            const completedStatus = completed !== undefined ? Boolean(completed) : false;

            const todo = await Todo.createTodo(title.trim(), completedStatus);

            res.status(201).json({
                success: true,
                message: 'Tarefa criada com sucesso',
                data: todo
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Lista todas as tarefas
     * GET /todos
     */
    static async getAllTodos(req, res, next) {
        try {
            const todos = await Todo.getAllTodos();

            res.status(200).json({
                success: true,
                count: todos.length,
                data: todos
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Busca uma tarefa específica pelo ID
     * GET /todos/:id
     */
    static async getTodoById(req, res, next) {
        try {
            const { id } = req.params;
            const todo = await Todo.getTodoById(parseInt(id));

            if (!todo) {
                return res.status(404).json({
                    success: false,
                    message: `Tarefa com ID ${id} não encontrada`
                });
            }

            res.status(200).json({
                success: true,
                data: todo
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Atualiza uma tarefa existente
     * PUT /todos/:id
     */
    static async updateTodo(req, res, next) {
        try {
            const { id } = req.params;
            const { title, completed } = req.body;

            // Validação: pelo menos um campo deve ser fornecido
            if (title === undefined && completed === undefined) {
                return res.status(400).json({
                    success: false,
                    message: 'Forneça pelo menos um campo (title ou completed) para atualizar'
                });
            }

            // Busca a tarefa atual para manter valores não fornecidos
            const existingTodo = await Todo.getTodoById(parseInt(id));

            if (!existingTodo) {
                return res.status(404).json({
                    success: false,
                    message: `Tarefa com ID ${id} não encontrada`
                });
            }

            // Usa valores existentes se não fornecidos na requisição
            const newTitle = title !== undefined ? title.trim() : existingTodo.title;
            const newCompleted = completed !== undefined ? Boolean(completed) : existingTodo.completed;

            const updatedTodo = await Todo.updateTodo(
                parseInt(id),
                newTitle,
                newCompleted
            );

            res.status(200).json({
                success: true,
                message: 'Tarefa atualizada com sucesso',
                data: updatedTodo
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Deleta uma tarefa
     * DELETE /todos/:id
     */
    static async deleteTodo(req, res, next) {
        try {
            const { id } = req.params;
            const deleted = await Todo.deleteTodo(parseInt(id));

            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message: `Tarefa com ID ${id} não encontrada`
                });
            }

            res.status(200).json({
                success: true,
                message: 'Tarefa deletada com sucesso'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = TodoController;
