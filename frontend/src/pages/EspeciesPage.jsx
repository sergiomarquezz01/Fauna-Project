import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom'; // Para redireccionar
import FiltrosSidebar from '../components/FiltrosSidebar';
import EspeciesTabla from '../components/EspeciesTabla';
import { getEspeciesWithFilters } from '../api/especies.api';
import '../styles/global.css'; 
import './EspeciesPage.css'; // Estilos específicos para la página (crearemos abajo)

const EspeciesPage = () => {
    const navigate = useNavigate();
    const [especies, setEspecies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentFilters, setCurrentFilters] = useState({});

    // Función para recargar los datos del backend con los filtros actuales
    const fetchEspecies = useCallback(async (filters) => {
        setLoading(true);
        setError(null);
        try {
            const data = await getEspeciesWithFilters(filters);
            setEspecies(data);
        } catch (err) {
            // El backend retorna 404 si no hay resultados, lo manejamos limpiando la tabla
            if (err.response && err.response.status === 404) {
                 setEspecies([]);
                 setError(null);
            } else {
                 setError(err.message || 'Error al cargar los datos.');
                 setEspecies([]);
            }
        } finally {
            setLoading(false);
        }
    }, []);

    // Se actualiza el estado de los filtros desde el Sidebar
    const handleFilterChange = useCallback((newFilters) => {
        setCurrentFilters(newFilters);
    }, []);

    // Dispara la carga de datos cuando los filtros cambian
    useEffect(() => {
        fetchEspecies(currentFilters);
    }, [currentFilters, fetchEspecies]);

    // Función que se pasará a EspeciesTabla para manejar la edición
    const handleEdit = (id) => {
        navigate(`/especies/edit/${id}`);
    };

    return (
        <div className="fauna-dashboard">
            <header className="glass-container header-species">
                <h1>🌿 Gestión de Especies</h1>
                <button 
                    onClick={() => navigate('/especies/new')} 
                    className="btn-primary"
                >
                    + Crear Nueva Especie
                </button>
            </header>
            
            <div className="main-content-grid">
                {/* Sidebar de Filtros */}
                <div className="sidebar-col">
                    <FiltrosSidebar onFilterChange={handleFilterChange} />
                </div>

                {/* Tabla de Resultados */}
                <div className="table-col">
                    <div className="glass-container">
                        <h2>Lista de Especies ({especies.length})</h2>
                        
                        {loading && <p className="loading-message">Cargando datos...</p>}
                        
                        {error && <p className="error-message">Error: {error}</p>}
                        
                        {!loading && !error && 
                           <EspeciesTabla 
                                especies={especies} 
                                onEdit={handleEdit} 
                           />
                        }
                        
                        {!loading && especies.length === 0 && !error &&
                             <p className="no-results">No hay especies que coincidan con los filtros aplicados.</p>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EspeciesPage;