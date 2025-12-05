const express = require('express');
const router = express.Router();
const investigadoresController = require('../controllers/investigadores.controller');

router.get('/', investigadoresController.getAllInvestigadores);
router.get('/:id', investigadoresController.getInvestigadorById);
router.post('/', investigadoresController.createInvestigador);
router.put('/:id', investigadoresController.updateInvestigador);
router.delete('/:id', investigadoresController.deleteInvestigador);

module.exports = router;