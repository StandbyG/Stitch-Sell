// backend/models/Cliente.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Cliente = sequelize.define('Cliente', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
    telefono: {
      type: DataTypes.STRING,
    },
  }, {
    timestamps: false,
    tableName: 'clientes',
  });
  return Cliente;
};