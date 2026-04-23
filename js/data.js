// =============================================
//  PermisosApp — Datos del sistema
// =============================================

// Contraseña de acceso
const PASSWORD = 'admin123';

// Base de datos de alumnos (puedes agregar más)
const alumnos = [
  { dni: '12345678', ape: 'García López',     nom: 'Juan Carlos',     grado: '3°', sec: 'B' },
  { dni: '87654321', ape: 'Pérez Torres',     nom: 'María Elena',     grado: '4°', sec: 'B' },
  { dni: '11223344', ape: 'Rodríguez Prado',  nom: 'Luis Miguel',     grado: '1°', sec: 'C' },
  { dni: '55667788', ape: 'Mamani Quispe',    nom: 'Ana Patricia',    grado: '2°', sec: 'A' },
  { dni: '99887766', ape: 'Flores Ramos',     nom: 'Pedro Antonio',   grado: '2°', sec: 'C' },
  { dni: '44556677', ape: 'Torres Huanca',    nom: 'Sofía Valentina', grado: '5°', sec: 'A' },
  { dni: '33445566', ape: 'Vargas Ccama',     nom: 'Diego Fabricio',  grado: '3°', sec: 'D' },
  { dni: '22334455', ape: 'Huanca Condori',   nom: 'Rosa Mery',       grado: '4°', sec: 'A' },
  { dni: '66778899', ape: 'Quispe Lazo',      nom: 'Carlos Alberto',  grado: '5°', sec: 'B' },
  { dni: '00112233', ape: 'Lazo Paredes',     nom: 'Valeria Milagros',grado: '1°', sec: 'A' },
];

// Permisos iniciales de ejemplo
let permisos = [
  {
    id: 1,
    dni: '12345678',
    ape: 'García López',
    nom: 'Juan Carlos',
    grado: '3°',
    sec: 'B',
    motivo: 'Cita médica',
    fecha: '23/04/2026',
    prof: 'Prof. Salas',
    estado: 'Aprobado',
    desc: 'Control de rutina en clínica San Pablo',
    hora: '07:43'
  },
  {
    id: 2,
    dni: '87654321',
    ape: 'Pérez Torres',
    nom: 'María Elena',
    grado: '4°',
    sec: 'B',
    motivo: 'Trámite familiar',
    fecha: '22/04/2026',
    prof: 'Prof. Cruz',
    estado: 'Pendiente',
    desc: '',
    hora: '11:20'
  },
  {
    id: 3,
    dni: '11223344',
    ape: 'Rodríguez Prado',
    nom: 'Luis Miguel',
    grado: '1°',
    sec: 'C',
    motivo: 'Consulta médica',
    fecha: '22/04/2026',
    prof: 'Prof. Luna',
    estado: 'Aprobado',
    desc: 'Consulta neurológica programada',
    hora: '08:00'
  },
  {
    id: 4,
    dni: '55667788',
    ape: 'Mamani Quispe',
    nom: 'Ana Patricia',
    grado: '2°',
    sec: 'A',
    motivo: 'Viaje familiar',
    fecha: '21/04/2026',
    prof: 'Prof. Mendoza',
    estado: 'Denegado',
    desc: 'No se pudo verificar el motivo del viaje',
    hora: '09:00'
  },
  {
    id: 5,
    dni: '99887766',
    ape: 'Flores Ramos',
    nom: 'Pedro Antonio',
    grado: '2°',
    sec: 'C',
    motivo: 'Control médico',
    fecha: '23/04/2026',
    prof: 'Prof. Luna',
    estado: 'Aprobado',
    desc: '',
    hora: '08:15'
  },
];

// ID autoincrementable para nuevos permisos
let nextId = permisos.length + 1;

// Fecha de hoy formateada
function getFechaHoy() {
  const d = new Date();
  return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' })
          .replace(/\//g, '/');
}

function getFechaHoyInput() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function getFechaHoyLabel() {
  const d = new Date();
  return d.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function getHoraActual() {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}
