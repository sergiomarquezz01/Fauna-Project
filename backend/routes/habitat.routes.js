const express = require('express');
const router = express.Router();
const habitatController = require('../controllers/habitat.controller');

router.get('/', habitatController.getAllHabitat);

// Podrías añadir GET ONE y un CRUD simple aquí si fuera necesario
// router.get('/:id', ...);

module.exports = router;