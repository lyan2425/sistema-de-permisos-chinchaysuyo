// =============================================
//  PermisosApp — Datos del sistema
//  Con persistencia en localStorage
// =============================================

// Contraseña de acceso
const PASSWORD = 'admin123';

// Clave para persistencia de alumnos
const LS_KEY_ALUMNOS = 'permisosapp_alumnos';

// Base de datos de alumnos (inicial)
const alumnosBase = [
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

// Cargar alumnos desde localStorage o usar los base
function cargarAlumnos() {
  try {
    const raw = localStorage.getItem(LS_KEY_ALUMNOS);
    if (raw) return JSON.parse(raw);
  } catch (e) { console.warn('Error cargando alumnos:', e); }
  // Si no hay datos guardados, guardar los base y retornarlos
  guardarAlumnos(alumnosBase);
  return [...alumnosBase];
}

// Guardar alumnos en localStorage
function guardarAlumnos(lista) {
  try {
    localStorage.setItem(LS_KEY_ALUMNOS, JSON.stringify(lista));
  } catch (e) {
    console.warn('Error guardando alumnos:', e);
  }
}

// Array de alumnos - se inicializa desde localStorage
let alumnos = cargarAlumnos();

// =============================================
//  PERSISTENCIA EN localStorage
// =============================================

const LS_KEY_PERMISOS = 'permisosapp_permisos';
const LS_KEY_NEXT_ID  = 'permisosapp_nextId';

// Datos de ejemplo para primera carga (fechas dinámicas = hoy)
function buildPermisosIniciales() {
  const hoy = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const ayer = (() => { const d = new Date(); d.setDate(d.getDate()-1); return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }); })();
  const antes = (() => { const d = new Date(); d.setDate(d.getDate()-3); return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' }); })();
  return [
    { id:1, dni:'12345678', ape:'García López',    nom:'Juan Carlos',    grado:'3°', sec:'B', motivo:'Cita médica',     fecha:hoy,   prof:'Prof. Salas',   estado:'Aprobado',  desc:'Control de rutina en clínica San Pablo', hora:'07:43' },
    { id:2, dni:'87654321', ape:'Pérez Torres',    nom:'María Elena',    grado:'4°', sec:'B', motivo:'Trámite familiar',fecha:hoy,   prof:'Prof. Cruz',    estado:'Pendiente', desc:'', hora:'11:20' },
    { id:3, dni:'11223344', ape:'Rodríguez Prado', nom:'Luis Miguel',    grado:'1°', sec:'C', motivo:'Consulta médica', fecha:hoy,   prof:'Prof. Luna',    estado:'Aprobado',  desc:'Consulta neurológica programada', hora:'08:00' },
    { id:4, dni:'55667788', ape:'Mamani Quispe',   nom:'Ana Patricia',   grado:'2°', sec:'A', motivo:'Viaje familiar',  fecha:ayer,  prof:'Prof. Mendoza', estado:'Denegado',  desc:'No se pudo verificar el motivo del viaje', hora:'09:00' },
    { id:5, dni:'99887766', ape:'Flores Ramos',    nom:'Pedro Antonio',  grado:'2°', sec:'C', motivo:'Control médico',  fecha:antes, prof:'Prof. Luna',    estado:'Aprobado',  desc:'', hora:'08:15' },
  ];
}

// Cargar permisos desde localStorage (o usar datos iniciales si es primera vez)
function cargarPermisos() {
  try {
    const raw = localStorage.getItem(LS_KEY_PERMISOS);
    if (raw) return JSON.parse(raw);
  } catch (e) { console.warn('Error cargando permisos:', e); }
  const iniciales = buildPermisosIniciales();
  guardarPermisos(iniciales);
  return iniciales;
}

// Guardar permisos en localStorage
function guardarPermisos(lista) {
  try {
    localStorage.setItem(LS_KEY_PERMISOS, JSON.stringify(lista));
  } catch (e) {
    console.warn('Error guardando permisos:', e);
    alert('⚠️ No se pudo guardar. El navegador puede estar en modo privado o sin espacio disponible.');
  }
}

// Cargar / guardar nextId
function cargarNextId(lista) {
  try {
    const raw = localStorage.getItem(LS_KEY_NEXT_ID);
    if (raw) return parseInt(raw, 10);
  } catch (e) {}
  return lista.reduce((m, p) => Math.max(m, p.id || 0), 0) + 1;
}
function guardarNextId(id) {
  try { localStorage.setItem(LS_KEY_NEXT_ID, String(id)); } catch (e) {}
}

// Arrays principales — se inicializan desde localStorage
let permisos = cargarPermisos();
let nextId   = cargarNextId(permisos);

// =============================================
//  FUNCIONES DE FECHA Y HORA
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
//  EXPORT / IMPORT / LIMPIEZA
// =============================================

function exportarDatos() {
  const datos = { version:'1.0', fechaExport: new Date().toISOString(), permisos, nextId };
  const blob  = new Blob([JSON.stringify(datos, null, 2)], { type:'application/json' });
  const url   = URL.createObjectURL(blob);
  const a     = document.createElement('a');
  a.href = url; a.download = 'permisos_backup_' + getFechaHoyInput() + '.json'; a.click();
  URL.revokeObjectURL(url);
}

function importarDatos(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const datos = JSON.parse(e.target.result);
      if (!datos.permisos || !Array.isArray(datos.permisos)) { alert('❌ Archivo inválido.'); return; }
      if (!confirm('¿Importar ' + datos.permisos.length + ' permisos? Esto reemplazará los datos actuales.')) return;
      permisos = datos.permisos;
      nextId   = datos.nextId || (datos.permisos.reduce((m,p) => Math.max(m, p.id||0), 0) + 1);
      guardarPermisos(permisos);
      guardarNextId(nextId);
      actualizarEstadisticas(); renderTablaDashboard(); renderTablaHoy(); renderTabla(); actualizarBadgeHoy();
      alert('✅ ' + permisos.length + ' permisos importados correctamente.');
    } catch (err) { alert('❌ Error al leer el archivo: ' + err.message); }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function limpiarTodosLosDatos() {
  if (!confirm('⚠️ ¿Eliminar TODOS los permisos? Esta acción no se puede deshacer.')) return;
  permisos = []; nextId = 1;
  guardarPermisos(permisos); guardarNextId(nextId);
  actualizarEstadisticas(); renderTablaDashboard(); renderTablaHoy(); renderTabla(); actualizarBadgeHoy();
  alert('🗑️ Todos los datos han sido eliminados.');
}
