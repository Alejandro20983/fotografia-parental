const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ==========================================
// 🛠️ 1. REGISTRO DE USUARIOS
// ==========================================
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log('1️⃣ Los datos llegaron al controlador:', { name, email, role });

    // A. Verificar si el usuario ya existe
    console.log('2️⃣ Buscando si el email ya existe en MongoDB...');
    let user = await User.findOne({ email });
    console.log('3️⃣ Búsqueda en MongoDB completada. ¿Existe?:', !!user);
    
    if (user) {
      return res.status(400).json({ msg: 'El correo electrónico ya está registrado' });
    }

    // B. Crear la instancia del nuevo usuario
    user = new User({ name, email, password, role });

    // C. Encriptar la contraseña
    console.log('4️⃣ Generando el salt de bcrypt...');
    const salt = await bcrypt.genSalt(10);
    console.log('5️⃣ Encriptando la contraseña...');
    user.password = await bcrypt.hash(password, salt);
    console.log('6️⃣ Contraseña encriptada con éxito.');

    // D. Guardar en MongoDB Atlas
    console.log('7️⃣ Intentando guardar el usuario en la base de datos...');
    await user.save();
    console.log('8️⃣ ¡Usuario guardado con éxito en MongoDB!');

    return res.status(201).json({ msg: 'Usuario registrado con éxito. ¡Ya puedes iniciar sesión!' });

  } catch (error) {
    console.error('❌ Error fatal en el controlador:', error);
    return res.status(500).json({ msg: 'Error en el servidor al registrar usuario', error: error.message });
  }
};

// ==========================================
// 🔑 2. LOGIN DE USUARIOS
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // A. Verificar si el usuario existe en la base de datos
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Credenciales incorrectas (Email no encontrado)' });
    }

    // B. Comparar la contraseña introducida con el hash encriptado
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Credenciales incorrectas (Contraseña errónea)' });
    }

    // C. Preparar la carga útil (Payload) del token
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    // D. Firmar y generar el Token JWT
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '8h' }, // Validez del pase digital
      (err, token) => {
        if (err) throw err;
        
        // E. Responder a Postman/Angular devolviendo el pase digital completo
        return res.json({
          token,
          user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
      }
    );

  } catch (error) {
    console.error('❌ Error en el proceso de login:', error);
    return res.status(500).json({ msg: 'Error en el servidor al iniciar sesión', error: error.message });
  }
};