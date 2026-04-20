/**
 * Middleware de Erro Global
 * Centraliza o tratamento de erros da aplicação
 * Retorna respostas padronizadas em formato JSON
 */

/**
 * Middleware para tratamento de erros
 * @param {Error} err - Objeto de erro
 * @param {Request} req - Objeto de requisição
 * @param {Response} res - Objeto de resposta
 * @param {Function} next - Próximo middleware
 */
const errorMiddleware = (err, req, res, next) => {
    console.error('❌ Erro:', err);

    // Erro de validação do MySQL
    if (err.code === 'ER_BAD_FIELD_ERROR') {
        return res.status(400).json({
            success: false,
            message: 'Campo inválido na requisição',
            error: err.message
        });
    }

    // Erro de conexão com o banco
    if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
        return res.status(503).json({
            success: false,
            message: 'Erro de conexão com o banco de dados',
            error: 'Serviço indisponível no momento'
        });
    }

    // Erro de sintaxe SQL
    if (err.code === 'ER_PARSE_ERROR') {
        return res.status(500).json({
            success: false,
            message: 'Erro interno no servidor',
            error: 'Erro de sintaxe no banco de dados'
        });
    }

    // Erro padrão
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Erro interno no servidor';

    res.status(statusCode).json({
        success: false,
        message: message,
        // Só mostra stack em ambiente de desenvolvimento
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

/**
 * Middleware para rotas não encontradas (404)
 */
const notFoundMiddleware = (req, res) => {
    res.status(404).json({
        success: false,
        message: `Rota ${req.method} ${req.originalUrl} não encontrada`
    });
};

module.exports = {
    errorMiddleware,
    notFoundMiddleware
};
