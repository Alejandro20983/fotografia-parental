const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // 1. Leer el token que nos envía Angular en la cabecera (header)
  const token = req.header('x-auth-token');

  // 2. Si no hay token, le cerramos la puerta en las narices (401 - No autorizado)
  if (!token) {
    return res.status(401).json({ msg: 'No hay token, permiso denegado' });
  }

  // 3. Si hay token, intentamos verificarlo
  try {
    //jwt.verify comprueba que el token no haya expirado y que sea auténtico usando tu firma secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Guardamos los datos del usuario descifrado (su id y su rol) dentro del objeto 'req'
    // Así, cualquier ruta que use este middleware sabrá exactamente qué usuario está haciendo la petición
    req.user = decoded.user;
    
    // ¡Todo correcto! Damos luz verde para pasar al siguiente controlador
    next();
  } catch (err) {
    // Si el token expiró o fue manipulado falsamente, saltará aquí
    res.status(401).json({ msg: 'El token no es válido o ha expirado' });
  }
};