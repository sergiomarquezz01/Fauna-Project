import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/global.css'; 
import './EspeciesPage.css'; // Reutilizamos estilos de dashboard

const API_BASE = 'http://localhost:3001/api';

const RegistrosPage = () => {
    const navigate = useNavigate();
    const [registros, setRegistros] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Función para obtener todos los registros (con JOINs implícitos en el backend)
    const fetchRegistros = async () => {
        setLoading(true);
        try {
            // El endpoint GET /registros ya devuelve todos los datos relacionados (especie, investigador)
            const res = await axios.get(`${API_BASE}/registros`);
            setRegistros(res.data);
            setError(null);
        } catch (err) {
            setError('Error al cargar los registros de observación.');
            setRegistros([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRegistros();
    }, []);

    const formatDate = (isoString) => {
        if (!isoString) return 'N/A';
        const date = new Date(isoString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) return <p className="loading-message container">Cargando registros de observación...</p>;
    if (error) return <p className="error-message container">{error}</p>;

    return (
        <div className="fauna-dashboard container">
            <header className="glass-container header-species">
                <h1>🗺️ Registros de Observación</h1>
                <button 
                    onClick={() => navigate('/registros/new')} 
                    className="btn-primary"
                >
                    + Registrar Nueva Observación
                </button>
            </header>
            
            <div className="glass-container table-col">
                <h2>Observaciones Recientes ({registros.length})</h2>
                
                {registros.length === 0 ? (
                    <p className="no-results">No hay registros de observación.</p>
                ) : (
                    <div className="tabla-responsive">
                        <table className="especies-tabla"> 
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Fecha y Hora</th>
                                    <th>Especie</th>
                                    <th>Investigador</th>
                                    <th>Ubicación</th>
                                    <th>Temp.</th>
                                </tr>
                            </thead>
                            <tbody>
                                {registros.map((reg) => (
                                    <tr key={reg.id_registro}>
                                        <td>{reg.id_registro}</td>
                                        <td>{formatDate(reg.fecha_observacion)}</td>
                                        <td>
                                            <em>{reg.nombre_cientifico}</em> ({reg.nombre_comun})
                                        </td>
                                        <td>{reg.nombre_investigador}</td>
                                        <td>
                                            {reg.latitud && reg.longitud 
                                                ? `Lat: ${reg.latitud.toFixed(4)}, Lon: ${reg.longitud.toFixed(4)}`
                                                : 'Ubicación Desconocida'}
                                        </td>
                                        <td>{reg.temperatura ? `${reg.temperatura} ºC` : 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegistrosPage;