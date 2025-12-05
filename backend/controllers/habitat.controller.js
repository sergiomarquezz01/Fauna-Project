const { pool } = require('../db.config');

// GET ALL /api/habitat
exports.getAllHabitat = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Habitat ORDER BY tipo_terreno ASC');
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error al obtener la lista de Hábitats:', error);
        res.status(500).json({ message: 'Error interno del servidor al obtener hábitats.' });
    }
};