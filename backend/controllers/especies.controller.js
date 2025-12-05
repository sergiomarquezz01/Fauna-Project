const { pool } = require('../db.config');

// Función auxiliar para manejar errores comunes
const handleError = (res, error, message) => {
    console.error(message, error);
    return res.status(500).json({ message: `Error interno del servidor: ${message}`, error: error.message });
};

// ----------------------------------------------------
// 🔑 1. OBTENER TODAS LAS ESPECIES CON FILTRADO Y ORDENACIÓN (GET ALL /api/especies)
// ----------------------------------------------------
exports.getAllEspecies = async (req, res) => {
    // 1. Obtener parámetros de filtrado/ordenación desde la URL
    const { estado, clase_id, habitat_id, orden } = req.query;

    let baseQuery = `
        SELECT 
            E.id_especie, E.nombre_cientifico, E.nombre_comun, E.estado_conservacion,
            C.nombre AS nombre_clase
        FROM Especies E
        JOIN Clases C ON E.id_clase = C.id_clase
    `;

    let whereConditions = [];
    let queryParams = [];

    // Lógica de Filtrado:
    
    // Filtro por Estado de Conservación
    if (estado) {
        whereConditions.push('E.estado_conservacion = ?');
        queryParams.push(estado);
    }
    
    // Filtro por Clase
    if (clase_id) {
        whereConditions.push('E.id_clase = ?');
        queryParams.push(clase_id);
    }

    // Filtro por Hábitat (¡Complejo! Requiere JOIN a tabla N:M)
    if (habitat_id) {
        // Unimos la tabla de relación (REH) para aplicar el filtro de hábitat
        baseQuery += `
            JOIN Rel_Especie_Habitat REH ON E.id_especie = REH.id_especie
        `;
        whereConditions.push('REH.id_habitat = ?');
        queryParams.push(habitat_id);
    }

    // Aplicar condiciones WHERE
    if (whereConditions.length > 0) {
        baseQuery += ' WHERE ' + whereConditions.join(' AND ');
    }
    
    // Si se aplica filtro por hábitat, necesitamos agrupar para evitar duplicados
    if (habitat_id) {
        baseQuery += ' GROUP BY E.id_especie ';
    }


    // Lógica de Ordenación:
    if (orden === 'nombre_asc') {
        baseQuery += ' ORDER BY E.nombre_cientifico ASC';
    } else if (orden === 'nombre_desc') {
        baseQuery += ' ORDER BY E.nombre_cientifico DESC';
    } else if (orden === 'conservacion_desc') {
        baseQuery += ' ORDER BY FIELD(E.estado_conservacion, "CR", "EN", "VU", "NT", "LC") DESC'; // Orden específico de peligro
    } else {
        baseQuery += ' ORDER BY E.nombre_cientifico ASC'; // Orden por defecto
    }

    try {
        const [rows] = await pool.query(baseQuery, queryParams);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'No se encontraron especies con esos filtros.' });
        }
        
        res.status(200).json(rows);
    } catch (error) {
        handleError(res, error, 'Error al obtener listado de especies.');
    }
};

// ----------------------------------------------------
// 2. OBTENER UNA ESPECIE POR ID (GET ONE /api/especies/:id)
// ----------------------------------------------------
exports.getEspecieById = async (req, res) => {
    const { id } = req.params;
    let connection;

    try {
        connection = await pool.getConnection();

        // 1. Obtener datos de la Especie y su Clase
        const [especieResult] = await connection.query(`
            SELECT 
                E.*, C.nombre AS nombre_clase, C.reino, C.subfilo
            FROM Especies E
            JOIN Clases C ON E.id_clase = C.id_clase
            WHERE E.id_especie = ?
        `, [id]);

        if (especieResult.length === 0) {
            connection.release();
            return res.status(404).json({ message: 'Especie no encontrada.' });
        }
        const especie = especieResult[0];

        // 2. Obtener Hábitats asociados (JOIN N:M)
        const [habitatsResult] = await connection.query(`
            SELECT 
                H.id_habitat, H.tipo_terreno, REH.nivel_adaptacion, REH.frecuencia_avistamiento
            FROM Habitat H
            JOIN Rel_Especie_Habitat REH ON H.id_habitat = REH.id_habitat
            WHERE REH.id_especie = ?
        `, [id]);
        
        // 3. Obtener los Registros de Observación
        const [registrosResult] = await connection.query(`
            SELECT 
                R.id_registro, R.fecha_observacion, R.coordenada_lat, R.coordenada_lon,
                I.nombre AS investigador_nombre
            FROM Registros R
            JOIN Investigadores I ON R.id_investigador = I.id_investigador
            WHERE R.id_especie = ?
            ORDER BY R.fecha_observacion DESC
        `, [id]);


        // 4. Construir el objeto de respuesta completo
        const responseData = {
            ...especie,
            habitats: habitatsResult,
            registros: registrosResult
        };

        connection.release();
        res.status(200).json(responseData);

    } catch (error) {
        if (connection) connection.release();
        handleError(res, error, 'Error al obtener especie por ID.');
    }
};

// ----------------------------------------------------
// 3. CREAR UNA ESPECIE (POST /api/especies)
// ----------------------------------------------------
exports.createEspecie = async (req, res) => {
    const { nombre_cientifico, nombre_comun, estado_conservacion, id_clase, id_habitats } = req.body;
    let connection;

    if (!nombre_cientifico || !id_clase) {
        return res.status(400).json({ message: 'Faltan campos obligatorios: nombre científico y clase.' });
    }

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        // 1. Insertar la Especie principal
        const [insertEspecie] = await connection.query(`
            INSERT INTO Especies (nombre_cientifico, nombre_comun, estado_conservacion, id_clase)
            VALUES (?, ?, ?, ?)
        `, [nombre_cientifico, nombre_comun, estado_conservacion, id_clase]);

        const newEspecieId = insertEspecie.insertId;

        // 2. Insertar relaciones de Hábitat (Si se proporcionan)
        if (id_habitats && Array.isArray(id_habitats) && id_habitats.length > 0) {
            const relQueries = id_habitats.map(habitat => 
                connection.query(`
                    INSERT INTO Rel_Especie_Habitat (id_especie, id_habitat, nivel_adaptacion, frecuencia_avistamiento)
                    VALUES (?, ?, 'Medio', 'Común') 
                `, [newEspecieId, habitat])
            );
            await Promise.all(relQueries);
        }

        await connection.commit();
        connection.release();

        res.status(201).json({ 
            message: 'Especie creada con éxito.', 
            id: newEspecieId, 
            nombre_cientifico 
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        handleError(res, error, 'Error al crear la especie.');
    }
};

// ----------------------------------------------------
// 4. ACTUALIZAR UNA ESPECIE (PUT /api/especies/:id)
// ----------------------------------------------------
exports.updateEspecie = async (req, res) => {
    const { id } = req.params;
    const { nombre_cientifico, nombre_comun, estado_conservacion, id_clase, id_habitats } = req.body;
    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        // 1. Actualizar datos de la Especie principal
        const [updateEspecie] = await connection.query(`
            UPDATE Especies SET 
                nombre_cientifico = ?,
                nombre_comun = ?,
                estado_conservacion = ?,
                id_clase = ?
            WHERE id_especie = ?
        `, [nombre_cientifico, nombre_comun, estado_conservacion, id_clase, id]);

        if (updateEspecie.affectedRows === 0) {
            await connection.rollback();
            connection.release();
            return res.status(404).json({ message: 'Especie no encontrada para actualizar.' });
        }

        // 2. Manejar actualización de Hábitats (Requiere borrar y recrear las relaciones)
        if (id_habitats && Array.isArray(id_habitats)) {
            // Borrar relaciones existentes
            await connection.query('DELETE FROM Rel_Especie_Habitat WHERE id_especie = ?', [id]);

            // Recrear nuevas relaciones
            if (id_habitats.length > 0) {
                const relQueries = id_habitats.map(habitat => 
                    connection.query(`
                        INSERT INTO Rel_Especie_Habitat (id_especie, id_habitat, nivel_adaptacion, frecuencia_avistamiento)
                        VALUES (?, ?, 'Medio', 'Común')
                    `, [id, habitat])
                );
                await Promise.all(relQueries);
            }
        }

        await connection.commit();
        connection.release();
        res.status(200).json({ message: 'Especie actualizada con éxito.', id });

    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        handleError(res, error, 'Error al actualizar la especie.');
    }
};

// ----------------------------------------------------
// 5. ELIMINAR UNA ESPECIE (DELETE /api/especies/:id)
// ----------------------------------------------------
exports.deleteEspecie = async (req, res) => {
    const { id } = req.params;
    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();
        
        // La tabla Especies tiene FKs en Registros y Rel_Especie_Habitat.
        // Debemos eliminar primero los registros dependientes.

        // 1. Eliminar Registros (Observaciones)
        await connection.query('DELETE FROM Registros WHERE id_especie = ?', [id]);
        
        // 2. Eliminar Relaciones de Hábitat (Tabla N:M)
        await connection.query('DELETE FROM Rel_Especie_Habitat WHERE id_especie = ?', [id]);

        // 3. Eliminar la Especie principal
        const [result] = await connection.query('DELETE FROM Especies WHERE id_especie = ?', [id]);
        
        if (result.affectedRows === 0) {
            await connection.rollback();
            connection.release();
            return res.status(404).json({ message: 'Especie no encontrada para eliminar.' });
        }

        await connection.commit();
        connection.release();
        res.status(200).json({ message: 'Especie y sus registros dependientes eliminados con éxito.', id });

    } catch (error) {
        if (connection) {
            await connection.rollback();
            connection.release();
        }
        handleError(res, error, 'Error al eliminar la especie.');
    }
};