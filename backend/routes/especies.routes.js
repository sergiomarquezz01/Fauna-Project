const express = require('express');
const router = express.Router();
const especiesController = require('../controllers/especies.controller');

// Obtener todas las especies (con filtros y ordenación)
// Ejemplo de uso: /api/especies?estado=EN&habitat_id=1&orden=nombre_asc
router.get('/', especiesController.getAllEspecies); 

// Rutas CRUD estándar (pendientes de implementar en el controlador)
router.get('/:id', especiesController.getEspecieById);
router.post('/', especiesController.createEspecie);
router.put('/:id', especiesController.updateEspecie);
router.delete('/:id', especiesController.deleteEspecie);

module.exports = router;