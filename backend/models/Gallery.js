const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');
const auth = require('../middleware/auth'); // Importamos tu portero de seguridad

// 📸 1. CREAR O SUBIR FOTOS A UNA GALERÍA (Ruta para el Administrador/Tú)
// POST -> http://localhost:5000/api/gallery
router.post('/', async (req, res) => {
  const { client, sessionName, images } = req.body;

  try {
    // Creamos la nueva sesión fotográfica asociada al ID del cliente
    const newGallery = new Gallery({
      client,
      sessionName,
      images
    });

    const gallery = await newGallery.save();
    res.json({ msg: '¡Galería creada con éxito!', gallery });
  } catch (err) {
    console.error('❌ Error al crear la galería:', err.message);
    res.status(500).send('Error en el servidor');
  }
});

// 🔒 2. OBTENER LA GALERÍA DEL CLIENTE LOGUEADO (Protegida con tu Auth)
// GET -> http://localhost:5000/api/gallery/mi-sesion
router.get('/mi-sesion', auth, async (req, res) => {
  try {
    // Como el middleware 'auth' descifró el token, tenemos el ID del usuario en 'req.user.id'
    // Buscamos la galería que le pertenezca a este cliente específico
    const gallery = await Gallery.findOne({ client: req.user.id });

    if (!gallery) {
      return res.status(404).json({ msg: 'No se encontró ninguna galería para este usuario.' });
    }

    res.json(gallery);
  } catch (err) {
    console.error('❌ Error al obtener la galería:', err.message);
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;