// backend/controllers/productos.js (Corregido)
const db = require("../models");

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
  try {
    const productos = await db.Producto.findAll();
    res.status(200).json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Crear un nuevo producto
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;
    const nuevoProducto = await db.Producto.create({
      nombre,
      descripcion,
      precio,
      stock,
    });
    res.status(201).json(nuevoProducto);
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = {
  obtenerProductos,
  crearProducto,
};
