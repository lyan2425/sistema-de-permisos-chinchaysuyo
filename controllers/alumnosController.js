'use strict';
const { Alumno, Grado, Sequelize } = require('../models');
const { Op } = Sequelize;

// GET /api/alumnos?q=texto
async function listar(req, res) {
  try {
    const where = { activo: true };
    if (req.query.q) {
      const q = req.query.q;
      where[Op.or] = [
        { dni:       { [Op.like]: `%${q}%` } },
        { apellidos: { [Op.like]: `%${q}%` } },
        { nombres:   { [Op.like]: `%${q}%` } },
      ];
    }
    const alumnos = await Alumno.findAll({
      where,
      include: [{ model: Grado, as: 'grado', attributes: ['nombre', 'seccion'] }],
      order: [['apellidos', 'ASC']],
    });
    res.json(alumnos);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al obtener alumnos' });
  }
}

// GET /api/alumnos/dni/:dni
async function buscarPorDni(req, res) {
  try {
    const alumno = await Alumno.findOne({
      where: { dni: req.params.dni },
      include: [{ model: Grado, as: 'grado' }],
    });
    if (!alumno) return res.status(404).json({ error: 'No encontrado' });
    res.json(alumno);
  } catch (e) {
    res.status(500).json({ error: 'Error al buscar alumno' });
  }
}

// POST /api/alumnos
async function crear(req, res) {
  try {
    const { dni, apellidos, nombres, grado_id } = req.body;
    if (!dni || !apellidos || !nombres) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    const existe = await Alumno.findOne({ where: { dni } });
    if (existe) return res.status(409).json({ error: 'Ya existe un alumno con ese DNI' });

    const alumno = await Alumno.create({ dni, apellidos, nombres, grado_id: grado_id || null });
    res.status(201).json(alumno);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al crear alumno' });
  }
}

// DELETE /api/alumnos/:id  — baja lógica
async function eliminar(req, res) {
  try {
    const alumno = await Alumno.findByPk(req.params.id);
    if (!alumno) return res.status(404).json({ error: 'No encontrado' });
    await alumno.update({ activo: false });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar alumno' });
  }
}

module.exports = { listar, buscarPorDni, crear, eliminar };
