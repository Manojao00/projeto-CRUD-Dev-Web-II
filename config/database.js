/**
 * Configuração da conexão com o banco de dados MySQL
 * Utiliza mysql2 para conexão com promises (async/await)
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

// Cria o pool de conexões com o MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

/**
 * Testa a conexão com o banco de dados
 * @returns {Promise<boolean>} - true se conectou com sucesso
 */
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conexão com o banco de dados estabelecida com sucesso!');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Erro ao conectar com o banco de dados:', error.message);
        return false;
    }
};

// Exporta o pool para ser usado nos models
module.exports = {
    pool,
    testConnection
};
