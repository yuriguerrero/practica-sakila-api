const express = require('express');
const { connectDB } = require('./config/database');
const customerRoutes = require('./routes/customerRoutes');
const rentalRoutes = require('./routes/rentalRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para leer JSON
app.use(express.json());

// Definir rutas base
app.use('/api/v1/customers', customerRoutes);
app.use('/api/v1/rentals', rentalRoutes);

// Ruta simple de bienvenida
app.get('/', (req, res) => {
    res.send('API Sakila lista para usar 🚀');
});

// Arrancar servidor
app.listen(PORT, async () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    await connectDB();
});