import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getEspecieById, createEspecie, updateEspecie, deleteEspecie } from '../api/especies.api';

// Lista fija de opciones para el estado de conservación
const ESTADO_OPCIONES = [
    "LC - Preocupación Menor",
    "NT - Casi Amenazada",
    "VU - Vulnerable",
    "EN - En Peligro",
    "CR - En Peligro Crítico",
    "EW - Extinta en Estado Silvestre",
    "EX - Extinta"
];

const CLASE_OPCIONES = [
    "Mamífero",
    "Ave",
    "Reptil",
    "Anfibio",
    "Pez",
    "Insecto",
    "Arácnido",
    "Molusco",
    "Planta",
    "Hongo",
    "Otro"
];

const EspecieForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [especie, setEspecie] = useState({
        nombre_cientifico: '',
        nombre_comun: '',
        nombre_clase: CLASE_OPCIONES[0], // Valor por defecto
        estado_conservacion: ESTADO_OPCIONES[0], // Valor por defecto
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- Cargar datos para Edición ---
    useEffect(() => {
        if (isEditMode) {
            setLoading(true);
            const fetchEspecie = async () => {
                try {
                    const data = await getEspecieById(id);
                    setEspecie(data);
                } catch (err) {
                    setError('Error al cargar la especie. Redirigiendo...');
                    setTimeout(() => navigate('/especies'), 2000);
                } finally {
                    setLoading(false);
                }
            };
            fetchEspecie();
        }
    }, [id, isEditMode, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEspecie(prev => ({ ...prev, [name]: value }));
    };

    // --- Manejador de Envío (POST o PUT) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        // Validaciones básicas
        if (!especie.nombre_cientifico || !especie.nombre_clase) {
            setError('El nombre científico y la clase son obligatorios.');
            setLoading(false);
            return;
        }

        try {
            if (isEditMode) {
                await updateEspecie(id, especie);
                alert('Especie actualizada con éxito!');
            } else {
                await createEspecie(especie);
                alert('Especie registrada con éxito!');
            }
            navigate('/especies');
        } catch (err) {
            setError(`Error al guardar: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    // --- Manejador de Eliminación (DELETE) ---
    const handleDelete = async () => {
        if (!window.confirm('¿Estás seguro de ELIMINAR esta especie? Esto también eliminará todos sus registros de observación asociados.')) {
            return;
        }
        setLoading(true);
        try {
            await deleteEspecie(id);
            alert('Especie eliminada con éxito!');
            navigate('/especies');
        } catch (err) {
            setError(`Error al eliminar: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };
    
    if (loading && isEditMode) return <p className="loading-message">Cargando datos de la especie...</p>;
    if (error) return <p className="error-message container">{error}</p>;

    return (
        <div className="container">
            <h2>{isEditMode ? 'Editar Especie' : 'Registrar Nueva Especie'}</h2>
            <form onSubmit={handleSubmit} className="form-group">
                
                <label>Nombre Científico (Requerido):</label>
                <input
                    type="text"
                    name="nombre_cientifico"
                    value={especie.nombre_cientifico}
                    onChange={handleChange}
                    required
                />
                
                <label>Nombre Común:</label>
                <input
                    type="text"
                    name="nombre_comun"
                    value={especie.nombre_comun}
                    onChange={handleChange}
                />

                <label>Clase (Requerido):</label>
                <select
                    name="nombre_clase"
                    value={especie.nombre_clase}
                    onChange={handleChange}
                    required
                >
                    {CLASE_OPCIONES.map(clase => (
                        <option key={clase} value={clase}>{clase}</option>
                    ))}
                </select>

                <label>Estado de Conservación:</label>
                <select
                    name="estado_conservacion"
                    value={especie.estado_conservacion}
                    onChange={handleChange}
                >
                    {ESTADO_OPCIONES.map(estado => (
                        <option key={estado} value={estado}>{estado}</option>
                    ))}
                </select>

                <div className="button-group">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Guardando...' : isEditMode ? 'Guardar Cambios' : 'Registrar Especie'}
                    </button>
                    {isEditMode && (
                        <button type="button" onClick={handleDelete} className="btn-danger" disabled={loading}>
                            Eliminar Especie
                        </button>
                    )}
                    <button type="button" onClick={() => navigate('/especies')} className="btn-secondary" disabled={loading}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EspecieForm;