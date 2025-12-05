const { pool } = require('../db.config');

// GET ALL /api/registros
exports.getAllRegistros = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                R.id_registro, R.fecha_observacion, R.coordenada_lat, R.coordenada_lon,
                E.nombre_cientifico AS especie, 
                I.nombre AS investigador
            FROM Registros R
            JOIN Especies E ON R.id_especie = E.id_especie
            JOIN Investigadores I ON R.id_investigador = I.id_investigador
            ORDER BY R.fecha_observacion DESC
            LIMIT 100 
        `);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error al obtener la lista de Registros:', error);
        res.status(500).json({ message: 'Error interno del servidor al obtener registros.' });
    }
};