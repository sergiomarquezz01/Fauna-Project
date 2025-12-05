import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/global.css'; 

const API_BASE = 'http://localhost:3001/api';

const InvestigadoresPage = () => {
    const navigate = useNavigate();
    const [investigadores, setInvestigadores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchInvestigadores = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/investigadores`);
            setInvestigadores(res.data);
            setError(null);
        } catch (err) {
            setError('Error al cargar la lista de investigadores.');
            setInvestigadores([]);
        } finally {
            setLoading(false);
        }
    };

    // Cargar datos al montar el componente
    useEffect(() => {
        fetchInvestigadores();
    }, []);

    const handleEdit = (id) => {
        navigate(`/investigadores/edit/${id}`);
    };

    if (loading) return <p className="loading-message">Cargando lista de investigadores...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="fauna-dashboard container">
            <header className="glass-container header-species">
                <h1>🔬 Gestión de Investigadores</h1>
                <button 
                    onClick={() => navigate('/investigadores/new')} 
                    className="btn-primary"
                >
                    + Registrar Nuevo Investigador
                </button>
            </header>
            
            <div className="glass-container table-col">
                <h2>Investigadores Registrados ({investigadores.length})</h2>
                
                {investigadores.length === 0 ? (
                    <p className="no-results">No hay investigadores registrados.</p>
                ) : (
                    <div className="tabla-responsive">
                        <table className="especies-tabla"> 
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Especialidad</th>
                                    <th>Institución</th>
                                    <th>Acciones</th> 
                                </tr>
                            </thead>
                            <tbody>
                                {investigadores.map((inv) => (
                                    <tr key={inv.id_investigador}>
                                        <td>{inv.id_investigador}</td>
                                        <td>{inv.nombre}</td>
                                        <td>{inv.email}</td>
                                        <td>{inv.especialidad || 'N/A'}</td>
                                        <td>{inv.institucion || 'N/A'}</td>
                                        <td>
                                            <button 
                                                className="btn-small btn-edit"
                                                onClick={() => handleEdit(inv.id_investigador)}
                                            >
                                                Editar
                                            </button>
                                        </td>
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

export default InvestigadoresPage;