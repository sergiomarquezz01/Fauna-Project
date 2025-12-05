// src/pages/Home.jsx (o src/components/Home.jsx, según tu estructura)

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css'; // Asegúrate que la ruta a Home.css sea correcta
const Home = () => {
  return (
    // ¡CLAVE! Usa la clase con el margen superior forzado
    <div className="home-container glass-container">
      <h1 className="home-title">BIENVENIDO al Sistema de Gestión Zoológica</h1>
      <p className="home-subtitle">Utiliza la barra de navegación superior para gestionar especies, investigadores y registros de observación.</p>
      
      <div className="home-links">
        <a href="/especies" className="btn-primary">Ver Especies</a>
        <a href="/observaciones" className="btn-secondary">Registrar Observación</a>
      </div>
    </div>
  );
};

export default Home;