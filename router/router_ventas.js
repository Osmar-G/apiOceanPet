const express = require('express');
const router = express.Router();

const ventasController = require('../controllers/controller_ventas');

router.get('/', ventasController.list);
router.get('/:id', ventasController.find);
router.post('/', ventasController.create);
router.delete('/:id', ventasController.delete);
router.put('/:id', ventasController.update);

module.exports = router;