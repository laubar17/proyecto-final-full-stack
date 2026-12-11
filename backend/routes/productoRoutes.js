const express = require('express');
const router = express.Router();

const {
    obtenerProductos,
    obtenerProductosPorID,
    consultarStock
} = require('../controllers/productoController');

// Obtener todos los productos
router.get('/', obtenerProductos);

// Obtener un producto por ID
router.get('/:id', obtenerProductosPorID);

// Consultar stock de un producto
router.get('/:id/stock', consultarStock);

module.exports = router;