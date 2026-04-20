/**
 * Model: Todo
 * Responsável por interagir diretamente com o banco de dados
 * Implementa todas as operações CRUD para a tabela 'todos'
 */

const { pool } = require('../config/database');

class Todo {
    /**
     * Cria uma nova tarefa no banco de dados
     * @param {string} title - Título da tarefa
     * @param {boolean} completed - Status de conclusão (default: false)
     * @returns {Promise<Object>} - Tarefa criada com ID
     */
    static async createTodo(title, completed = false) {
        const query = 'INSERT INTO todos (title, completed) VALUES (?, ?)';
        const [result] = await pool.execute(query, [title, completed]);

        return {
            id: result.insertId,
            title,
            completed
        };
    }

    /**
     * Retorna todas as tarefas do banco de dados
     * @returns {Promise<Array>} - Lista de todas as tarefas
     */
    static async getAllTodos() {
        const query = 'SELECT * FROM todos ORDER BY id DESC';
        const [rows] = await pool.execute(query);
        return rows;
    }

    /**
     * Busca uma tarefa específica pelo ID
     * @param {number} id - ID da tarefa
     * @returns {Promise<Object|null>} - Tarefa encontrada ou null
     */
    static async getTodoById(id) {
        const query = 'SELECT * FROM todos WHERE id = ?';
        const [rows] = await pool.execute(query, [id]);
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Atualiza uma tarefa existente
     * @param {number} id - ID da tarefa
     * @param {string} title - Novo título
     * @param {boolean} completed - Novo status
     * @returns {Promise<Object>} - Tarefa atualizada
     */
    static async updateTodo(id, title, completed) {
        const query = 'UPDATE todos SET title = ?, completed = ? WHERE id = ?';
        const [result] = await pool.execute(query, [title, completed, id]);

        if (result.affectedRows === 0) {
            return null;
        }

        return {
            id,
            title,
            completed
        };
    }

    /**
     * Deleta uma tarefa do banco de dados
     * @param {number} id - ID da tarefa
     * @returns {Promise<boolean>} - true se deletou, false se não encontrou
     */
    static async deleteTodo(id) {
        const query = 'DELETE FROM todos WHERE id = ?';
        const [result] = await pool.execute(query, [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Todo;
