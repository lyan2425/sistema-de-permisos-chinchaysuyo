'use strict';
const { Usuario, Rol } = require('../models');

// POST /api/auth/login
// Body: { username, password }
async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
    }

    const usuario = await Usuario.findOne({
      where: { username, activo: true },
      include: [{ model: Rol, as: 'rol' }],
    });

    if (!usuario || usuario.password !== password) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    // Respuesta simple sin JWT por ahora — compatible con el frontend actual
    res.json({
      ok: true,
      usuario: {
        id:       usuario.id,
        username: usuario.username,
        rol:      usuario.rol?.nombre || 'admin',
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error en autenticación' });
  }
}

module.exports = { login };
