const express = require('express');
const router = express.Router();

const ventasDetallesController = require('../controllers/controller_ventasDetalles');

router.get('/', ventasDetallesController.list);
router.get('/:id_venta', ventasDetallesController.find);
router.post('/', ventasDetallesController.create);
router.delete('/:id', ventasDetallesController.delete);
router.put('/:id', ventasDetallesController.update);

module.exports = router;