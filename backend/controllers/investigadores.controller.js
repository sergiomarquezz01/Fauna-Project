const { pool } = require('../db.config');

// Función auxiliar para manejar errores
const handleError = (res, error, message) => {
    console.error(message, error);
    return res.status(500).json({ message: `Error interno del servidor: ${message}`, error: error.message });
};

// GET ALL /api/investigadores
exports.getAllInvestigadores = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Investigadores ORDER BY nombre ASC');
        res.status(200).json(rows);
    } catch (error) {
        handleError(res, error, 'Error al obtener la lista de investigadores.');
    }
};

// GET ONE /api/investigadores/:id
exports.getInvestigadorById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query('SELECT * FROM Investigadores WHERE id_investigador = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Investigador no encontrado.' });
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        handleError(res, error, 'Error al obtener investigador por ID.');
    }
};

// POST /api/investigadores (CREAR)
exports.createInvestigador = async (req, res) => {
    const { nombre, especialidad, institucion, email } = req.body;
    if (!nombre || !email) {
        return res.status(400).json({ message: 'Faltan campos obligatorios: nombre y email.' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO Investigadores (nombre, especialidad, institucion, email) VALUES (?, ?, ?, ?)',
            [nombre, especialidad, institucion, email]
        );
        res.status(201).json({ message: 'Investigador creado.', id: result.insertId });
    } catch (error) {
        handleError(res, error, 'Error al crear el investigador.');
    }
};

// PUT /api/investigadores/:id (ACTUALIZAR)
exports.updateInvestigador = async (req, res) => {
    const { id } = req.params;
    const { nombre, especialidad, institucion, email } = req.body;
    try {
        const [result] = await pool.query(
            'UPDATE Investigadores SET nombre = ?, especialidad = ?, institucion = ?, email = ? WHERE id_investigador = ?',
            [nombre, especialidad, institucion, email, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Investigador no encontrado para actualizar.' });
        }
        res.status(200).json({ message: 'Investigador actualizado con éxito.' });
    } catch (error) {
        handleError(res, error, 'Error al actualizar el investigador.');
    }
};

// DELETE /api/investigadores/:id (ELIMINAR)
exports.deleteInvestigador = async (req, res) => {
    const { id } = req.params;
    let connection;
    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        // 1. ANTES de borrar el investigador, debemos anular o reasignar sus Registros de Observación
        // OPCIÓN 1: Borrar Registros (más simple para este proyecto)
        await connection.query('DELETE FROM Registros WHERE id_investigador = ?', [id]);
        
        // 2. Eliminar el Investigador
        const [result] = await connection.query('DELETE FROM Investigadores WHERE id_investigador = ?', [id]);

        if (result.affectedRows === 0) {
            await connection.rollback();
            connection.release();
            return res.status(404).json({ message: 'Investigador no encontrado para eliminar.' });
        }

        await connection.commit();
        connection.release();
        res.status(200).json({ message: 'Investigador y registros asociados eliminados con éxito.' });
    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        handleError(res, error, 'Error al eliminar el investigador.');
    }
};