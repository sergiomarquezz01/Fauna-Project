const mysql = require('mysql2/promise');

const dbConfig = {
    host: 'localhost',         // Usualmente 'localhost' para WampServer
    user: 'root',              // Usuario predeterminado de Wamp
    password: '',              // Contraseña predeterminada de Wamp (puede estar vacía)
    database: 'fauna_db',      // El nombre que usamos en la Fase 4
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Crear un pool de conexiones para manejar múltiples peticiones eficientemente
const pool = mysql.createPool(dbConfig);

// Función de prueba de conexión
async function checkConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("Conexión a la base de datos establecida con éxito.");
        connection.release();
    } catch (error) {
        console.error("Error al conectar a la base de datos:", error.message);
        // Si no se puede conectar, salimos de la aplicación
        process.exit(1);
    }
}

// Exportar el pool y la función de prueba
module.exports = {
    pool,
    checkConnection
};