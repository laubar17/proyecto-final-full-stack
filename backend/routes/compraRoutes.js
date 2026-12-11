const express = require('express');
const router = express.Router();

const {
    registrarCompra,
    obtenerCompraPorId
} = require ('../controllers/compraController');

// Registrar una compra
router.post('/', registrarCompra);

// Consultar una compra por ID
router.get('/:id', obtenerCompraPorId);

module.exports = router;