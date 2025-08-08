const db = require("../models");

const registrarVenta = async (req, res) => {
  try {
    const { productos } = req.body; // Array de productos del frontend

    // 1. Calcular el total de la venta
    let total = 0;
    for (const item of productos) {
      total += item.cantidad * item.precio;
    }

    // 2. Crear la Venta principal
    const nuevaVenta = await db.Venta.create({ total });

    // 3. Crear los detalles de la venta y actualizar el stock de cada producto
    for (const item of productos) {
      // Busca el producto en la base de datos para obtener su stock actual
      const producto = await db.Producto.findByPk(item.id);

      if (!producto) {
        // Si el producto no existe, aborta la operación y lanza un error
        throw new Error(`Producto con ID ${item.id} no encontrado.`);
      }

      // Verifica si hay suficiente stock
      if (producto.stock < item.cantidad) {
        throw new Error(
          `No hay suficiente stock para el producto: ${producto.nombre}`
        );
      }

      // Crea el detalle de la venta
      await db.DetalleVenta.create({
        ventaId: nuevaVenta.id,
        productoId: item.id,
        cantidad: item.cantidad,
        precio_unitario: item.precio,
      });

      // Actualiza el stock del producto
      const nuevoStock = producto.stock - item.cantidad;
      await producto.update({ stock: nuevoStock });
    }

    res
      .status(201)
      .json({ mensaje: "Venta registrada con éxito", ventaId: nuevaVenta.id });
  } catch (error) {
    console.error("Error al registrar la venta:", error);
    // Agrega el mensaje de error para el frontend
    res
      .status(500)
      .json({ error: error.message || "Error interno del servidor" });
  }
};

const obtenerReporteDiario = async (req, res) => {
  try {
    const { fecha } = req.query;
    if (!fecha) {
      return res
        .status(400)
        .json({ error: "Se requiere una fecha para el reporte." });
    }

    const ventasDiarias = await db.Venta.findAll({
      where: db.sequelize.where(
        db.sequelize.fn("date", db.sequelize.col("fecha")),
        "=",
        fecha
      ),
      include: [
        {
          model: db.DetalleVenta,
          // La siguiente línea es clave: asegura que se incluyan los productos del detalle
          include: [{ model: db.Producto }],
        },
      ],
      order: [["fecha", "ASC"]], // Opcional: ordenar para mejor visualización
    });

    // Filtra las ventas que tienen detalles válidos antes de enviarlas
    const ventasConDetalles = ventasDiarias.map((venta) => {
      // Asegura que DetalleVentas sea un array
      if (!venta.DetalleVentas) {
        venta.DetalleVentas = [];
      }
      return venta;
    });

    res.status(200).json(ventasConDetalles);
  } catch (error) {
    console.error("Error al obtener el reporte diario:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Nuevo: Obtener reporte de ventas mensual
const obtenerReporteMensual = async (req, res) => {
  try {
    const { anio, mes } = req.query;
    if (!anio || !mes) {
      return res
        .status(400)
        .json({ error: "Se requiere un año y un mes para el reporte." });
    }

    const mesFormato = mes.padStart(2, "0");
    const ventasMensuales = await db.Venta.findAll({
      where: db.sequelize.where(
        db.sequelize.fn("to_char", db.sequelize.col("fecha"), "YYYY-MM"),
        "=",
        `${anio}-${mesFormato}`
      ),
      include: [
        {
          model: db.DetalleVenta,
          include: [{ model: db.Producto }],
        },
      ],
      order: [["fecha", "ASC"]],
    });

    const ventasConDetalles = ventasMensuales.map((venta) => {
      if (!venta.DetalleVentas) {
        venta.DetalleVentas = [];
      }
      return venta;
    });

    res.status(200).json(ventasConDetalles);
  } catch (error) {
    console.error("Error al obtener el reporte mensual:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = {
  registrarVenta,
  obtenerReporteDiario,
  obtenerReporteMensual,
};
