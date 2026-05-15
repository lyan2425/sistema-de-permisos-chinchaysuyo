'use strict';
const { Permiso, Alumno, Motivo, Profesor, Sequelize } = require('../models');
const { Op } = Sequelize;

// GET /api/permisos?fecha=YYYY-MM-DD&estado=Pendiente
async function listar(req, res) {
  try {
    const where = {};
    if (req.query.fecha)  where.fecha  = req.query.fecha;
    if (req.query.estado) where.estado = req.query.estado;

    const permisos = await Permiso.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });
    res.json(permisos);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al obtener permisos' });
  }
}

// GET /api/permisos/:id
async function obtener(req, res) {
  try {
    const permiso = await Permiso.findByPk(req.params.id);
    if (!permiso) return res.status(404).json({ error: 'No encontrado' });
    res.json(permiso);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener permiso' });
  }
}

// POST /api/permisos
async function crear(req, res) {
  try {
    const {
      alumno_id, motivo_id, profesor_id,
      dni_alumno, apellidos_alumno, nombres_alumno,
      grado, seccion, motivo_texto, profesor_texto,
      fecha, hora, descripcion,
    } = req.body;

    if (!dni_alumno || !apellidos_alumno || !nombres_alumno || !grado || !seccion
        || !motivo_texto || !profesor_texto || !fecha || !hora) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const permiso = await Permiso.create({
      alumno_id:   alumno_id   || null,
      motivo_id:   motivo_id   || null,
      profesor_id: profesor_id || null,
      registrado_por: null,
      dni_alumno, apellidos_alumno, nombres_alumno,
      grado, seccion, motivo_texto, profesor_texto,
      fecha, hora, descripcion: descripcion || null,
      estado: 'Pendiente',
    });

    res.status(201).json(permiso);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al crear permiso' });
  }
}

// PATCH /api/permisos/:id/estado
async function cambiarEstado(req, res) {
  try {
    const { estado } = req.body;
    if (!['Pendiente', 'Aprobado', 'Denegado'].includes(estado)) {
      return res.status(400).json({ error: 'Estado inválido' });
    }
    const permiso = await Permiso.findByPk(req.params.id);
    if (!permiso) return res.status(404).json({ error: 'No encontrado' });
    await permiso.update({ estado });
    res.json(permiso);
  } catch (e) {
    res.status(500).json({ error: 'Error al cambiar estado' });
  }
}

// DELETE /api/permisos/:id
async function eliminar(req, res) {
  try {
    const permiso = await Permiso.findByPk(req.params.id);
    if (!permiso) return res.status(404).json({ error: 'No encontrado' });
    await permiso.destroy();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar permiso' });
  }
}

// GET /api/permisos/stats  — estadísticas generales
async function stats(req, res) {
  try {
    const total      = await Permiso.count();
    const aprobados  = await Permiso.count({ where: { estado: 'Aprobado'  } });
    const pendientes = await Permiso.count({ where: { estado: 'Pendiente' } });
    const denegados  = await Permiso.count({ where: { estado: 'Denegado'  } });
    const hoy        = new Date().toISOString().split('T')[0];
    const hoyTotal   = await Permiso.count({ where: { fecha: hoy } });
    res.json({ total, aprobados, pendientes, denegados, hoyTotal });
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
}

module.exports = { listar, obtener, crear, cambiarEstado, eliminar, stats };
