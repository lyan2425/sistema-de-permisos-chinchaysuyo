// =============================================
//  PermisosApp — Capa de datos (API REST)
//  Reemplaza localStorage por fetch al backend
// =============================================

const API = '/api';

// ── CONTRASEÑA (se valida contra la BD) ──────────
const PASSWORD = 'admin123'; // Solo usada en login local mientras no haya sesión

// ── ESTADO LOCAL (caché en memoria) ──────────────
let permisos = [];
let alumnos  = [];
let nextId   = null; // Ya no se usa, el backend asigna IDs

// =============================================
//  FUNCIONES DE FETCH GENÉRICAS
// =============================================

async function apiFetch(url, options = {}) {
  const res = await fetch(API + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error de red');
  return data;
}

// =============================================
//  AUTH
// =============================================

async function loginConBD(username, password) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

// =============================================
//  PERMISOS
// =============================================

async function cargarPermisos(filtros = {}) {
  const params = new URLSearchParams(filtros).toString();
  permisos = await apiFetch('/permisos' + (params ? '?' + params : ''));
  return permisos;
}

async function cargarStats() {
  return apiFetch('/permisos/stats');
}

async function crearPermiso(datos) {
  const nuevo = await apiFetch('/permisos', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
  permisos.unshift(nuevo);
  return nuevo;
}

async function cambiarEstadoPermiso(id, estado) {
  const actualizado = await apiFetch(`/permisos/${id}/estado`, {
    method: 'PATCH',
    body: JSON.stringify({ estado }),
  });
  const idx = permisos.findIndex(p => p.id === id);
  if (idx !== -1) permisos[idx] = actualizado;
  return actualizado;
}

async function eliminarPermiso(id) {
  await apiFetch(`/permisos/${id}`, { method: 'DELETE' });
  permisos = permisos.filter(p => p.id !== id);
}

// =============================================
//  ALUMNOS
// =============================================

async function cargarAlumnos(q = '') {
  const params = q ? '?q=' + encodeURIComponent(q) : '';
  alumnos = await apiFetch('/alumnos' + params);
  return alumnos;
}

async function buscarAlumnoPorDni(dni) {
  try {
    return await apiFetch('/alumnos/dni/' + dni);
  } catch {
    return null;
  }
}

async function crearAlumno(datos) {
  const nuevo = await apiFetch('/alumnos', {
    method: 'POST',
    body: JSON.stringify(datos),
  });
  alumnos.push(nuevo);
  return nuevo;
}

async function eliminarAlumnoApi(id) {
  await apiFetch(`/alumnos/${id}`, { method: 'DELETE' });
  alumnos = alumnos.filter(a => a.id !== id);
}

// =============================================
//  CATÁLOGOS
// =============================================

async function cargarProfesores() {
  return apiFetch('/profesores');
}

async function cargarMotivos() {
  return apiFetch('/motivos');
}

async function cargarGrados() {
  return apiFetch('/grados');
}

// =============================================
//  ADAPTADORES — convierten formato BD → formato app
// =============================================

// Permiso de BD → objeto que usa app.js
function adaptarPermiso(p) {
  return {
    id:      p.id,
    dni:     p.dni_alumno,
    ape:     p.apellidos_alumno,
    nom:     p.nombres_alumno,
    grado:   p.grado,
    sec:     p.seccion,
    motivo:  p.motivo_texto,
    fecha:   p.fecha,          // YYYY-MM-DD desde la BD
    prof:    p.profesor_texto,
    estado:  p.estado,
    desc:    p.descripcion || '',
    hora:    p.hora ? p.hora.substring(0, 5) : '',
    _raw:    p,                // referencia al objeto original
  };
}

// Alumno de BD → objeto que usa app.js
function adaptarAlumno(a) {
  return {
    id:    a.id,
    dni:   a.dni,
    ape:   a.apellidos,
    nom:   a.nombres,
    grado: a.grado?.nombre || '',
    sec:   a.grado?.seccion || '',
    _raw:  a,
  };
}

// =============================================
//  FUNCIONES DE FECHA Y HORA (sin cambios)
// =============================================

function getFechaHoy() {
  return new Date().toLocaleDateString('es-PE', { day:'2-digit', month:'2-digit', year:'numeric' });
}
function getFechaHoyInput() {
  return new Date().toISOString().split('T')[0];
}
function getFechaHoyLabel() {
  return new Date().toLocaleDateString('es-PE', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}
function getHoraActual() {
  const d = new Date();
  return d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
}

// =============================================
//  EXPORT / IMPORT (opcional, desde BD)
// =============================================

async function exportarDatos() {
  const datos = {
    version: '2.0',
    fechaExport: new Date().toISOString(),
    permisos: await cargarPermisos(),
  };
  const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = 'permisos_backup_' + getFechaHoyInput() + '.json';
  a.click();
  URL.revokeObjectURL(url);
}
