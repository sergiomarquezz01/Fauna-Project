import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const InvestigadorForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id; // True si estamos editando, False si estamos creando

    const [investigador, setInvestigador] = useState({
        nombre: '',
        especialidad: '',
        institucion: '',
        email: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- Cargar datos para Edición ---
    useEffect(() => {
        if (isEditMode) {
            setLoading(true);
            const fetchInvestigador = async () => {
                try {
                    const res = await axios.get(`${API_BASE}/investigadores/${id}`);
                    setInvestigador(res.data);
                } catch (err) {
                    setError('Error al cargar los datos del investigador. Redirigiendo...');
                    setTimeout(() => navigate('/investigadores'), 2000);
                } finally {
                    setLoading(false);
                }
            };
            fetchInvestigador();
        }
    }, [id, isEditMode, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInvestigador(prev => ({ ...prev, [name]: value }));
    };

    // --- Manejador de Envío (POST o PUT) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        if (!investigador.nombre || !investigador.email) {
            setError('El nombre y el email son campos obligatorios.');
            setLoading(false);
            return;
        }

        try {
            if (isEditMode) {
                await axios.put(`${API_BASE}/investigadores/${id}`, investigador);
                alert('Investigador actualizado con éxito!');
            } else {
                await axios.post(`${API_BASE}/investigadores`, investigador);
                alert('Investigador registrado con éxito!');
            }
            navigate('/investigadores');
        } catch (err) {
            setError(`Error al guardar: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    // --- Manejador de Eliminación (DELETE) ---
    const handleDelete = async () => {
        if (!window.confirm('¿Estás seguro de ELIMINAR a este investigador? Esto también eliminará todos sus registros de observación asociados.')) {
            return;
        }
        setLoading(true);
        try {
            await axios.delete(`${API_BASE}/investigadores/${id}`);
            alert('Investigador eliminado con éxito!');
            navigate('/investigadores');
        } catch (err) {
            setError(`Error al eliminar: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };
    
    if (loading && isEditMode) return <p>Cargando datos del investigador...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="container">
            <h2>{isEditMode ? 'Editar Investigador' : 'Registrar Nuevo Investigador'}</h2>
            <form onSubmit={handleSubmit} className="form-group">
                
                <label>Nombre Completo (Requerido):</label>
                <input
                    type="text"
                    name="nombre"
                    value={investigador.nombre}
                    onChange={handleChange}
                    required
                />
                
                <label>Email (Requerido):</label>
                <input
                    type="email"
                    name="email"
                    value={investigador.email}
                    onChange={handleChange}
                    required
                />

                <label>Especialidad:</label>
                <input
                    type="text"
                    name="especialidad"
                    value={investigador.especialidad}
                    onChange={handleChange}
                />

                <label>Institución:</label>
                <input
                    type="text"
                    name="institucion"
                    value={investigador.institucion}
                    onChange={handleChange}
                />

                <div className="button-group">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Guardando...' : isEditMode ? 'Guardar Cambios' : 'Registrar Investigador'}
                    </button>
                    {isEditMode && (
                        <button type="button" onClick={handleDelete} className="btn-danger" disabled={loading}>
                            Eliminar Investigador
                        </button>
                    )}
                    <button type="button" onClick={() => navigate('/investigadores')} className="btn-secondary" disabled={loading}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InvestigadorForm;
