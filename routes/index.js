'use strict';
const router = require('express').Router();

const permisos  = require('../controllers/permisosController');
const alumnos   = require('../controllers/alumnosController');
const catalogos = require('../controllers/catalogosController');
const auth      = require('../controllers/authController');

// ── AUTH ────────────────────────────────────────────
router.post('/auth/login', auth.login);

// ── PERMISOS ────────────────────────────────────────
router.get('/permisos/stats',      permisos.stats);
router.get('/permisos',            permisos.listar);
router.get('/permisos/:id',        permisos.obtener);
router.post('/permisos',           permisos.crear);
router.patch('/permisos/:id/estado', permisos.cambiarEstado);
router.delete('/permisos/:id',     permisos.eliminar);

// ── ALUMNOS ─────────────────────────────────────────
router.get('/alumnos',             alumnos.listar);
router.get('/alumnos/dni/:dni',    alumnos.buscarPorDni);
router.post('/alumnos',            alumnos.crear);
router.delete('/alumnos/:id',      alumnos.eliminar);

// ── CATÁLOGOS ───────────────────────────────────────
router.get('/profesores',          catalogos.listarProfesores);
router.post('/profesores',         catalogos.crearProfesor);
router.get('/motivos',             catalogos.listarMotivos);
router.post('/motivos',            catalogos.crearMotivo);
router.get('/grados',              catalogos.listarGrados);

module.exports = router;
