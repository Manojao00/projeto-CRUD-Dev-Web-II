/**
 * Arquivo principal da aplicação
 * Configura e inicializa o servidor Express
 */

const express = require('express');
const dotenv = require('dotenv');
const { testConnection } = require('./config/database');
const todoRoutes = require('./routes/todoRoutes');
const { errorMiddleware, notFoundMiddleware } = require('./middleware/errorMiddleware');

// Carrega as variáveis de ambiente
dotenv.config();

// Cria a instância do Express
const app = express();

// Middleware para parse de JSON no corpo das requisições
app.use(express.json());

// Middleware para log das requisições (útil para debug)
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Rotas da API
app.use('/todos', todoRoutes);

// Rota raiz para verificar se API está funcionando
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API Todo CRUD está funcionando!',
        endpoints: {
            todos: '/todos'
        }
    });
});

// Middleware para rotas não encontradas (404)
app.use(notFoundMiddleware);

// Middleware global de tratamento de erros
app.use(errorMiddleware);

// Porta do servidor
const PORT = process.env.PORT || 3000;

// Inicializa o servidor
const startServer = async () => {
    // Testa a conexão com o banco antes de iniciar
    const connected = await testConnection();

    if (!connected) {
        console.error('⚠️  Não foi possível conectar ao banco de dados. Verifique suas configurações no arquivo .env');
        console.log('📝 Certifique-se de que o MySQL está rodando e o banco de dados existe');
        console.log('');
        console.log('Execute o seguinte SQL no MySQL:');
        console.log('----------------------------------------');
        console.log('CREATE DATABASE IF NOT EXISTS todo_db;');
        console.log('USE todo_db;');
        console.log(`
CREATE TABLE IF NOT EXISTS todos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    completed BOOLEAN DEFAULT FALSE
);`);
        console.log('----------------------------------------');
    }

    // Inicia o servidor mesmo se não conseguir conectar ao banco
    // (para permitir testes ou para o usuário ver as mensagens)
    app.listen(PORT, () => {
        console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
        console.log(`📚 Documentação dos endpoints:`);
        console.log(`   POST   http://localhost:${PORT}/todos     - Criar tarefa`);
        console.log(`   GET    http://localhost:${PORT}/todos     - Listar todas`);
        console.log(`   GET    http://localhost:${PORT}/todos/:id - Buscar por ID`);
        console.log(`   PUT    http://localhost:${PORT}/todos/:id - Atualizar`);
        console.log(`   DELETE http://localhost:${PORT}/todos/:id - Deletar\n`);
    });
};

// Tratamento de erros não capturados
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Rejection:', err);
});

process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    process.exit(1);
});

// Inicia o servidor
startServer();
