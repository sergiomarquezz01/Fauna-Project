const express = require('express');
const router = express.Router();
const { pool } = require('../db.config'); // Importamos el pool de conexiones

// --- RUTA: GET ALL /api/clases ---
router.get('/', async (req, res) => {
    try {
        // 
        const [rows] = await pool.query('SELECT * FROM Clases ORDER BY nombre ASC');
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'No se encontraron clases.' });
        }
        
        // Devolver los datos con éxito
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error al obtener Clases:', error);
        res.status(500).json({ message: 'Error interno del servidor al obtener clases.', error: error.message });
    }
});

// Nota: Aquí irían las rutas GET ONE, POST, PUT, DELETE para el CRUD completo de Clases.

module.exports = router;