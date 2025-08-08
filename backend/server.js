// backend/server.js
const express = require('express');
const { connectDB, sequelize } = require('./db/sequelize'); // Importamos sequelize
const db = require('./models');
const productosRoutes = require('./routes/productos');
const ventasRoutes = require('./routes/ventas');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use('/api/productos', productosRoutes);
app.use('/api/ventas', ventasRoutes);

// NUEVO: Función para sincronizar los modelos
const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true }); // Esto crea y actualiza las tablas
    console.log('Modelos sincronizados con la base de datos.');
  } catch (error) {
    console.error('Error al sincronizar modelos:', error);
  }
};

connectDB();
syncModels(); // Llamamos a la función de sincronización

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});