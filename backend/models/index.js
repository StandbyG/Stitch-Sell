// backend/models/index.js
const { sequelize } = require("../db/sequelize");

// 1. Import all model definition functions
const defineProducto = require("./Producto");
const defineCliente = require("./Cliente");
const defineVenta = require("./Venta");
const defineDetalleVenta = require("./DetalleVenta");

// 2. Define all models by passing the sequelize instance
const Producto = defineProducto(sequelize);
const Cliente = defineCliente(sequelize);
const Venta = defineVenta(sequelize);
const DetalleVenta = defineDetalleVenta(sequelize);

// 3. Set up model associations *after* all models have been defined
Venta.hasMany(DetalleVenta, { foreignKey: "ventaId" });
DetalleVenta.belongsTo(Venta, { foreignKey: "ventaId" });
Producto.hasMany(DetalleVenta, { foreignKey: "productoId" });
DetalleVenta.belongsTo(Producto, { foreignKey: "productoId" });

const db = {
  sequelize,
  Producto,
  Cliente,
  Venta,
  DetalleVenta,
};

module.exports = db;
