import React from 'react';
import './EspeciesTabla.css';

const EspeciesTabla = ({ especies, onEdit }) => {
    return (
        <div className="tabla-wrapper">
            <table className="especies-tabla">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre Científico</th>
                        <th>Nombre Común</th>
                        <th>Clase</th>
                        <th>Estado Conservación</th>
                        <th className="column-acciones">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {especies.length > 0 ? (
                        especies.map((especie) => (
                            <tr key={especie.id_especie}>
                                <td>{especie.id_especie}</td>

                                <td className="scientific-name">
                                    <em>{especie.nombre_cientifico}</em>
                                </td>

                                <td>{especie.nombre_comun}</td>

                                <td>{especie.nombre_clase}</td>

                                <td>
                                    <span
                                        className={`status-badge status-${especie.estado_conservacion
                                            .toLowerCase()
                                            .replace(/\s/g, '-')}`}
                                    >
                                        {especie.estado_conservacion}
                                    </span>
                                </td>

                                <td className="acciones-cell">
                                    <button
                                        className="btn-action btn-edit"
                                        onClick={() => onEdit(especie.id_especie)}
                                    >
                                        Editar
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="tabla-vacia">
                                No hay especies registradas.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default EspeciesTabla;
