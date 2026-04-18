const express = require('express');
const router = express.Router();

const productoController = require('../controllers/controller_productos');

router.get('/', productoController.list);
router.get('/:nombre_producto', productoController.find);
router.post('/', productoController.create);
router.delete('/:id', productoController.delete);
router.put('/:id', productoController.update);

module.exports = router;