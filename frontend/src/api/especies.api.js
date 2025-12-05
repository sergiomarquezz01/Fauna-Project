import axios from 'axios';

// URL base de tu backend de Node.js (¡El puerto 3001 es clave!)
const API_URL = 'http://localhost:3001/api';

// =======================================================
// === 1. FUNCIONES DE LECTURA (READ) y FILTROS ===
// =======================================================

/**
 * Obtiene especies con filtros, paginación y ordenación.
 * El objeto 'filters' se convierte automáticamente en query string (ej: ?estado=EN&orden=nombre_asc).
 * @param {object} filters - Objeto con los parámetros de la query (estado, clase_id, habitat_id, orden)
 */
export const getEspeciesWithFilters = async (filters = {}) => {
    try {
        const response = await axios.get(`${API_URL}/especies`, { params: filters });
        return response.data;
    } catch (error) {
        console.error("Error al obtener las especies:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * Obtiene una especie específica por su ID.
 * @param {number} id - El ID de la especie.
 */
export const getEspecieById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/especies/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error al obtener especie con ID ${id}:`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Obtiene la lista completa de Clases (usado en filtros y formularios).
 */
export const getClases = async () => {
    try {
        const response = await axios.get(`${API_URL}/clases`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener las clases:", error.response?.data || error.message);
        // Devuelve un array vacío para no bloquear el componente de filtros
        return []; 
    }
};

/**
 * Obtiene la lista completa de Hábitats (necesario para el FiltrosSidebar).
 */
export const getHabitats = async () => {
    try {
        const response = await axios.get(`${API_URL}/habitats`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener los hábitats:", error.response?.data || error.message);
        // Devuelve un array vacío para no bloquear el componente de filtros
        return [];
    }
};

// =======================================================
// === 2. FUNCIONES DE MANIPULACIÓN (CREATE, UPDATE, DELETE) ===
// =======================================================

/**
 * Crea una nueva especie en la base de datos (CREATE).
 * @param {object} especieData - Los datos de la nueva especie (nombre_cientifico, nombre_clase, etc.)
 */
export const createEspecie = async (especieData) => {
    try {
        const response = await axios.post(`${API_URL}/especies`, especieData);
        return response.data;
    } catch (error) {
        console.error("Error al crear la especie:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * Actualiza los datos de una especie existente (UPDATE).
 * @param {number} id - El ID de la especie a actualizar.
 * @param {object} especieData - Los datos actualizados.
 */
export const updateEspecie = async (id, especieData) => {
    try {
        // Se asume que el backend utiliza PUT o PATCH
        const response = await axios.put(`${API_URL}/especies/${id}`, especieData);
        return response.data;
    } catch (error) {
        console.error(`Error al actualizar especie con ID ${id}:`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Elimina una especie por su ID (DELETE).
 * @param {number} id - El ID de la especie a eliminar.
 */
export const deleteEspecie = async (id) => {
    try {
        // Se asume que el backend gestiona la eliminación en cascada (observaciones)
        await axios.delete(`${API_URL}/especies/${id}`);
        return { success: true, message: "Especie eliminada con éxito." };
    } catch (error) {
        console.error(`Error al eliminar especie con ID ${id}:`, error.response?.data || error.message);
        throw error;
    }
};