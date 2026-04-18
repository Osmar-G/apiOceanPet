const express = require('express');
const router = express.Router();

const recoleccionesController = require('../controllers/controller_recolecciones');

router.get('/', recoleccionesController.list);
router.get('/:id', recoleccionesController.find);
router.post('/', recoleccionesController.create);
router.delete('/:id', recoleccionesController.delete);
router.put('/:id', recoleccionesController.update);

module.exports = router;