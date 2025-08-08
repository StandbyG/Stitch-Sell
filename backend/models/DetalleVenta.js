const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const DetalleVenta = sequelize.define(
    "DetalleVenta",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      precio_unitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "detalle_ventas",
    }
  );

  return DetalleVenta;
  
};
