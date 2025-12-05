import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    // Hook para saber en qué ruta estamos
    const location = useLocation();

    // Estilo base para los enlaces de navegación
    const navLinkClass = "text-text-primary hover:text-accent font-semibold transition duration-300 px-sm py-xs rounded-lg";
    
    // Estilo para el enlace activo
    const activeLinkClass = "text-accent border-b-2 border-accent shadow-md shadow-accent/40";

    return (
        // Contenedor principal: Glassmorphism, Fijo en el tope, con sombra
        <header className="
            glass-container 
            max-w-7xl mx-auto mb-lg p-sm 
            flex justify-between items-center 
            sticky top-lg z-10 
            bg-bg-glass/90
            "
        >
            
            {/* 1. Logo y Título Principal */}
            <div className="flex items-center space-x-3">
                <span className="text-3xl text-secondary" role="img" aria-label="paw">🧬</span>
                <Link to="/" className="text-2xl font-extrabold text-accent tracking-wider hover:text-b08dff transition duration-300">
                    Fauna Tracker <span className="text-secondary/70 text-lg font-light hidden sm:inline"> | Sistema Zoológico</span>
                </Link>
            </div>

            {/* 2. Enlaces de Navegación */}
            <nav className="flex space-x-md">
                <Link 
                    to="/especies" 
                    className={`${navLinkClass} ${location.pathname.startsWith('/especies') ? activeLinkClass : ''}`}
                >
                    Especies
                </Link>
                
                <Link 
                    to="/investigadores" 
                    className={`${navLinkClass} ${location.pathname.startsWith('/investigadores') ? activeLinkClass : ''}`}
                >
                    Investigadores
                </Link>
                
                <Link 
                    to="/observaciones" 
                    className={`${navLinkClass} ${location.pathname.startsWith('/observaciones') ? activeLinkClass : ''}`}
                >
                    Observación
                </Link>
            </nav>
        </header>
    );
};

export default Header;