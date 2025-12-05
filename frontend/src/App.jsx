import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EspeciesPage from './pages/EspeciesPage'; // Lista de Especies con filtros
import EspecieForm from './components/EspecieForm'; // CRUD Especies
import InvestigadoresPage from './pages/InvestigadoresPage'; // Lista Investigadores
import InvestigadorForm from './components/InvestigadorForm'; // CRUD Investigadores
import RegistroForm from './components/RegistroForm'; // Crear Registro de Observación
import RegistrosPage from './pages/RegistrosPage'; // Lista de Registros de Observación
import './styles/global.css'; // Asegúrate de que los estilos globales estén importados

const App = () => {
  return (
    <Router>
      {/* Barra de Navegación */}
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">🧪 Fauna Tracker</Link>
        </div>
        <div className="navbar-links">
          <Link to="/especies" className="nav-link">Especies</Link>
          <Link to="/investigadores" className="nav-link">Investigadores</Link>
          <Link to="/registros" className="nav-link">Observaciones</Link>
        </div>
      </nav>
      
      <main className="app-main-content">
        <Routes>
          {/* Ruta de Inicio */}
          <Route path="/" element={<Home />} />
          
          {/* Rutas de Especies */}
          <Route path="/especies" element={<EspeciesPage />} /> 
          <Route path="/especies/new" element={<EspecieForm />} /> 
          <Route path="/especies/edit/:id" element={<EspecieForm />} /> 
          
          {/* Rutas de Investigadores */}
          <Route path="/investigadores" element={<InvestigadoresPage />} /> 
          <Route path="/investigadores/new" element={<InvestigadorForm />} /> 
          <Route path="/investigadores/edit/:id" element={<InvestigadorForm />} />
          
          {/* Rutas de Registros de Observación */}
          <Route path="/registros" element={<RegistrosPage />} /> 
          <Route path="/registros/new" element={<RegistroForm />} />
        </Routes>
      </main>
    </Router>
  );
};

// Componente simple de inicio
const Home = () => (
    <div className="container home-container">
        <h1 className="home-title">Bienvenido al Sistema de Gestión Zoológica</h1>
       {/*<p className="home-subtitle">Utiliza la barra de navegación para gestionar especies, investigadores y registros de observación.</p>*/}
        <div className="home-links">
            {/* <Link to="/especies" className="btn-primary">Ver Especies</Link>
             <Link to="/registros/new" className="btn-secondary">Registrar Observación</Link>*/}
        </div>
    </div>
);

export default App;