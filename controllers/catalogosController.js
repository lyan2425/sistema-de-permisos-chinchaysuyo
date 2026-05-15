'use strict';
const { Profesor, Motivo, Grado } = require('../models');

async function listarProfesores(req, res) {
  try {
    const profesores = await Profesor.findAll({
      where: { activo: true },
      order: [['nombre_completo', 'ASC']],
    });
    res.json(profesores);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener profesores' });
  }
}

async function listarMotivos(req, res) {
  try {
    const motivos = await Motivo.findAll({
      where: { activo: true },
      order: [['nombre', 'ASC']],
    });
    res.json(motivos);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener motivos' });
  }
}

async function listarGrados(req, res) {
  try {
    const grados = await Grado.findAll({
      where: { activo: true },
      order: [['nombre', 'ASC'], ['seccion', 'ASC']],
    });
    res.json(grados);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener grados' });
  }
}

async function crearProfesor(req, res) {
  try {
    const { nombre_completo } = req.body;
    if (!nombre_completo) return res.status(400).json({ error: 'Nombre requerido' });
    const prof = await Profesor.create({ nombre_completo });
    res.status(201).json(prof);
  } catch (e) {
    res.status(500).json({ error: 'Error al crear profesor' });
  }
}

async function crearMotivo(req, res) {
  try {
    const { nombre } = req.body;
    if (!nombre) return res.status(400).json({ error: 'Nombre requerido' });
    const motivo = await Motivo.create({ nombre });
    res.status(201).json(motivo);
  } catch (e) {
    res.status(500).json({ error: 'Error al crear motivo' });
  }
}

module.exports = { listarProfesores, listarMotivos, listarGrados, crearProfesor, crearMotivo };
