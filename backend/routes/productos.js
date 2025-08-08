// backend/routes/productos.js
const express = require('express');
const router = express.Router();
const { obtenerProductos, crearProducto } = require('../controllers/productos');

// Rutas para productos
router.get('/', obtenerProductos);
router.post('/', crearProducto);

module.exports = router;