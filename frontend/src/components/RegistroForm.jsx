import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const RegistroForm = () => {
    const navigate = useNavigate();
    
    // Estado para guardar las opciones de select
    const [especies, setEspecies] = useState([]);
    const [investigadores, setInvestigadores] = useState([]);
    
    // Estado del formulario
    const [registro, setRegistro] = useState({
        id_especie: '',
        id_investigador: '',
        fecha_hora: new Date().toISOString().slice(0, 16), // Formato YYYY-MM-DDTHH:MM
        ubicacion: '',
        notas: '',
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formError, setFormError] = useState(null);

    // --- Cargar opciones de especies e investigadores ---
    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const [resEspecies, resInvestigadores] = await Promise.all([
                    axios.get(`${API_BASE}/especies`),
                    axios.get(`${API_BASE}/investigadores`)
                ]);

                setEspecies(resEspecies.data);
                setInvestigadores(resInvestigadores.data);

                // Establecer valores por defecto si hay datos
                if (resEspecies.data.length > 0) {
                    setRegistro(prev => ({ ...prev, id_especie: resEspecies.data[0].id_especie }));
                }
                if (resInvestigadores.data.length > 0) {
                    setRegistro(prev => ({ ...prev, id_investigador: resInvestigadores.data[0].id_investigador }));
                }
            } catch (err) {
                setError('Error al cargar especies o investigadores. Asegúrate de tener datos y que el backend esté funcionando.');
            } finally {
                setLoading(false);
            }
        };
        fetchDependencies();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRegistro(prev => ({ ...prev, [name]: value }));
        setFormError(null);
    };

    // --- Manejador de Envío (POST) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError(null);
        setLoading(true);

        if (!registro.id_especie || !registro.id_investigador || !registro.fecha_hora) {
            setFormError('Especie, Investigador y Fecha son campos obligatorios.');
            setLoading(false);
            return;
        }

        try {
            await axios.post(`${API_BASE}/registros`, registro);
            alert('Registro de observación guardado con éxito!');
            navigate('/registros');
        } catch (err) {
            setFormError(`Error al guardar el registro: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };
    
    if (loading) return <p className="loading-message container">Cargando opciones para el registro...</p>;
    if (error) return <p className="error-message container">{error}</p>;

    if (especies.length === 0 || investigadores.length === 0) {
        return (
            <div className="container">
                 <p className="error-message">
                    No es posible crear un registro. Asegúrate de haber <a href="/especies" className="nav-link">registrado al menos una especie</a> y <a href="/investigadores" className="nav-link">un investigador</a>.
                </p>
                <div className="button-group">
                    <button type="button" onClick={() => navigate('/especies/new')} className="btn-primary">
                        Registrar Especie
                    </button>
                    <button type="button" onClick={() => navigate('/investigadores/new')} className="btn-secondary">
                        Registrar Investigador
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Registrar Nueva Observación</h2>
            <form onSubmit={handleSubmit} className="form-group">
                
                {formError && <p className="error-message">{formError}</p>}

                <label>Especie Observada (Requerido):</label>
                <select
                    name="id_especie"
                    value={registro.id_especie}
                    onChange={handleChange}
                    required
                >
                    {especies.map(e => (
                        <option key={e.id_especie} value={e.id_especie}>
                            {e.nombre_cientifico} ({e.nombre_comun || 'N/A'})
                        </option>
                    ))}
                </select>
                
                <label>Investigador (Requerido):</label>
                <select
                    name="id_investigador"
                    value={registro.id_investigador}
                    onChange={handleChange}
                    required
                >
                    {investigadores.map(i => (
                        <option key={i.id_investigador} value={i.id_investigador}>
                            {i.nombre} ({i.email})
                        </option>
                    ))}
                </select>

                <label>Fecha y Hora (Requerido):</label>
                <input
                    type="datetime-local"
                    name="fecha_hora"
                    value={registro.fecha_hora}
                    onChange={handleChange}
                    required
                />

                <label>Ubicación (Coordenadas o Descripción):</label>
                <input
                    type="text"
                    name="ubicacion"
                    value={registro.ubicacion}
                    onChange={handleChange}
                />
                
                <label>Notas Adicionales:</label>
                <textarea
                    name="notas"
                    value={registro.notas}
                    onChange={handleChange}
                    rows="4"
                />

                <div className="button-group">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Guardando...' : 'Guardar Observación'}
                    </button>
                    <button type="button" onClick={() => navigate('/registros')} className="btn-secondary" disabled={loading}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default RegistroForm;