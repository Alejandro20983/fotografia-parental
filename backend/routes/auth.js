const express = require('express');
const router = express.Router();
const authController = require('../controllers/authControllers'); // <--- Ojo aquí, asegúrate de que se llame authControllers o authController según tu archivo

// Ponemos un pequeño chivato aquí para saber si la ruta responde
router.post('/register', (req, res, next) => {
  console.log('🎯 ¡El enrutador de Auth ha recibido el registro! Pasando al controlador...');
  next();
}, authController.register);

router.post('/login', authController.login);

module.exports = router;