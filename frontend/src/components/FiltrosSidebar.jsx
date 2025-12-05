import React, { useState, useEffect, useCallback } from 'react';
// Importamos getHabitats junto a getClases, ya que ambas son necesarias
import { getClases, getHabitats } from '../api/especies.api'; 
import './FiltrosSidebar.css'; 

// Definimos los estados de conservación y opciones de ordenación disponibles
const CONSERVACION_OPTIONS = [
    { value: 'CR', label: 'Crítico (CR)' },
    { value: 'EN', label: 'En Peligro (EN)' },
    { value: 'VU', label: 'Vulnerable (VU)' },
    { value: 'NT', label: 'Casi Amenazado (NT)' },
    { value: 'LC', label: 'Preocupación Menor (LC)' },
];

const ORDEN_OPTIONS = [
    { value: 'nombre_asc', label: 'Nombre Científico (A-Z)' },
    { value: 'nombre_desc', label: 'Nombre Científico (Z-A)' },
    { value: 'conservacion_desc', label: 'Peligro (Más crítico)' },
];

const FiltrosSidebar = ({ onFilterChange }) => {
    const [filtros, setFiltros] = useState({
        estado: '',
        clase_id: '',
        habitat_id: '', // Se inicializa como cadena vacía
        orden: 'nombre_asc',
    });
    
    const [clases, setClases] = useState([]);
    const [habitats, setHabitats] = useState([]); // <--- ESTADO DE HÁBITATS AÑADIDO

    // Función para cargar Clases y Hábitats al inicio
    useEffect(() => {
        const loadDependencies = async () => {
            try {
                // Cargar Clases
                const clasesData = await getClases();
                setClases(clasesData);

                // Cargar Hábitats
                const habitatsData = await getHabitats();
                setHabitats(habitatsData);
            } catch (error) {
                console.error("No se pudieron cargar las dependencias (Clases/Hábitats).", error);
            }
        };
        loadDependencies();
    }, []); // Se ejecuta solo al montar el componente

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFiltros(prev => ({
            ...prev,
            // Convertimos a número si el valor no es vacío y no es 'orden' o 'estado'
            [name]: (name === 'clase_id' || name === 'habitat_id') && value !== '' ? Number(value) : value, 
        }));
    };

    // Aplicar los filtros al componente padre (EspeciesPage) cuando cambian los filtros
    // Se utiliza useCallback y useEffect para asegurar que la llamada sea eficiente
    const memoizedOnFilterChange = useCallback(onFilterChange, []);
    
    useEffect(() => {
        memoizedOnFilterChange(filtros);
    }, [filtros, memoizedOnFilterChange]);

    const handleClear = () => {
        setFiltros({
            estado: '',
            clase_id: '',
            habitat_id: '',
            orden: 'nombre_asc',
        });
    };

    return (
        <div className="filtros-sidebar glass-container">
            <h3>🔎 Filtros de Especies</h3>
            <button onClick={handleClear} style={{ marginBottom: '20px', backgroundColor: '#dc2626' }}>Limpiar Filtros</button>

            {/* Filtro por Estado de Conservación */}
            <div className="filter-group">
                <label>Estado de Conservación:</label>
                <select name="estado" value={filtros.estado} onChange={handleChange}>
                    <option value="">-- Todos --</option>
                    {CONSERVACION_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            {/* Filtro por Clase (Taxonomía) */}
            <div className="filter-group">
                <label>Clase Taxonómica:</label>
                <select name="clase_id" value={filtros.clase_id} onChange={handleChange}>
                    <option value="">-- Todas las Clases --</option>
                    {clases.map(clase => (
                        <option key={clase.id_clase} value={clase.id_clase}>
                            {clase.nombre} ({clase.reino})
                        </option>
                    ))}
                </select>
            </div>

            {/* Filtro por Hábitat <--- BLOQUE DE HÁBITAT AÑADIDO */}
            <div className="filter-group">
                <label>Hábitat:</label>
                <select name="habitat_id" value={filtros.habitat_id} onChange={handleChange}>
                    <option value="">-- Todos los Hábitats --</option>
                    {habitats.map(habitat => (
                        <option key={habitat.id_habitat} value={habitat.id_habitat}>
                            {habitat.nombre}
                        </option>
                    ))}
                </select>
            </div>
            
            {/* Control de Ordenación */}
            <div className="filter-group">
                <label>Ordenar Por:</label>
                <select name="orden" value={filtros.orden} onChange={handleChange}>
                    {ORDEN_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default FiltrosSidebar;