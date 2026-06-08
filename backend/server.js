const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Carga las variables del archivo .env

const app = express();

// --- 1. Middlewares Globales ---
app.use(cors()); // Permite que tu Angular (localhost:4200) haga peticiones a este backend
app.use(express.json()); // Permite al servidor entender formatos JSON en las peticiones

// --- ⚙️ Middleware de Rastreo (Para solucionar el bucle de Postman) ---
app.use((req, res, next) => {
  console.log(`📢 Petición entrante: [${req.method}] hacia la ruta: ${req.url}`);
  next(); // Permite que la petición continúe hacia las rutas correspondientes
});

// --- 2. Conexión a MongoDB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🚀 ¡Conexión exitosa a MongoDB para la plataforma!'))
  .catch((err) => console.error('❌ Error crítico al conectar a MongoDB:', err));

// --- 3. Ruta de Prueba Base ---
app.get('/', (req, res) => {
  return res.send('API de la plataforma de fotografía funcionando correctamente 📸');
});

// --- 4. Importación de Rutas ---
app.use('/api/auth', require('./routes/auth'));
// app.use('/api/reservas', require('./routes/reservas'));
// app.use('/api/galeria', require('./routes/galeria'));

// --- 5. Arrancar el Servidor ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`📡 Servidor corriendo en el puerto ${PORT}`);
});