require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { sequelize } = require('./models');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARES ────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── ARCHIVOS ESTÁTICOS (frontend) ─────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── RUTAS API ──────────────────────────────────────
app.use('/api', require('./routes'));

// ── CUALQUIER OTRA RUTA → index.html ──────────────
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── ARRANQUE ───────────────────────────────────────
sequelize.authenticate()
  .then(() => {
    console.log('✅ Conexión a MySQL establecida');
    return app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ No se pudo conectar a la base de datos:', err.message);
    process.exit(1);
  });
