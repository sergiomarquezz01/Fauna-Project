// ... código anterior ...
const express = require('express');
const cors = require('cors');
const { checkConnection } = require('./db.config'); // Verifica la conexión

const app = express();
const PORT = 3001; 

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Prueba de Conexión a la DB
checkConnection();

// --- Importación de Rutas ---
const clasesRoutes = require('./routes/clases.routes');
const especiesRoutes = require('./routes/especies.routes'); 
const investigadoresRoutes = require('./routes/investigadores.routes'); // <-- ¡NUEVO!
const habitatRoutes = require('./routes/habitat.routes');           // <-- ¡NUEVO!
const registrosRoutes = require('./routes/registros.routes');

// --- Uso de Rutas ---
app.use('/api/clases', clasesRoutes);
app.use('/api/especies', especiesRoutes); 
app.use('/api/investigadores', investigadoresRoutes); // <-- ¡NUEVO!
app.use('/api/habitat', habitatRoutes);           // <-- ¡NUEVO!
app.use('/api/registros', registrosRoutes);


// Ruta Raíz (Simple prueba)
app.get('/', (req, res) => {
    res.send('Servidor de Fauna API funcionando.');
});

// Arranque del Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor Express ejecutándose en http://localhost:${PORT}`);
});