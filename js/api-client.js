// =============================================
//  PermisosApp - Cliente API para Backend PHP
// =============================================

const API_URL = 'api/';

// Bandera para usar backend PHP o localStorage
let useBackend = false;

// =============================================
// INICIALIZACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  // Verificar si el backend está disponible
  checkBackend();
});

async function checkBackend() {
  try {
    const response = await fetch(API_URL + 'permisos.php');
    if (response.ok) {
      useBackend = true;
      console.log('✓ Backend PHP conectado');
      document.getElementById('data-status').textContent = 'Backend PHP activo';
      document.getElementById('data-status').parentElement.title = 'Conectado a base de datos MySQL';
      // Cargar datos desde el backend
      await loadDataFromBackend();
    } else {
      useBackend = false;
      console.log('⚠ Usando localStorage (backend no disponible)');
    }
  } catch (e) {
    useBackend = false;
    console.log('⚠ Backend no disponible, usando localStorage');
  }
}

async function loadDataFromBackend() {
  try {
    // Cargar permisos
    const response = await fetch(API_URL + 'permisos.php');
    const data = await response.json();
    if (Array.isArray(data)) {
      permisos = data;
      nextId = Math.max(...permisos.map(p => p.id || 0), 0) + 1;
    }

    // Cargar alumnos
    const alumResponse = await fetch(API_URL + 'alumnos.php');
    const alumData = await alumResponse.json();
    if (Array.isArray(alumData)) {
      alumnos = alumData;
    }

    // Actualizar UI
    actualizarEstadisticas();
    renderTablaDashboard();
    renderTablaHoy();
    renderTabla();
    actualizarBadgeHoy();
  } catch (e) {
    console.error('Error cargando datos:', e);
  }
}

// =============================================
// FUNCIONES API - PERMISOS
// =============================================

async function apiCrearPermiso(permiso) {
  if (!useBackend) return false;
  
  try {
    const response = await fetch(API_URL + 'permisos.php?action=crear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(permiso)
    });
    const data = await response.json();
    return data.success || false;
  } catch (e) {
    console.error('Error creando permiso:', e);
    return false;
  }
}

async function apiActualizarPermiso(permiso) {
  if (!useBackend) return false;
  
  try {
    const response = await fetch(API_URL + 'permisos.php?action=actualizar', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(permiso)
    });
    const data = await response.json();
    return data.success || false;
  } catch (e) {
    console.error('Error actualizando permiso:', e);
    return false;
  }
}

async function apiActualizarEstado(id, estado) {
  if (!useBackend) return false;
  
  try {
    const response = await fetch(API_URL + 'permisos.php?action=estado', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, estado })
    });
    const data = await response.json();
    return data.success || false;
  } catch (e) {
    console.error('Error actualizando estado:', e);
    return false;
  }
}

async function apiEliminarPermiso(id) {
  if (!useBackend) return false;
  
  try {
    const response = await fetch(API_URL + 'permisos.php?action=eliminar', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    const data = await response.json();
    return data.success || false;
  } catch (e) {
    console.error('Error eliminando permiso:', e);
    return false;
  }
}

// =============================================
// FUNCIONES API - ALUMNOS
// =============================================

async function apiBuscarAlumno(dni) {
  if (!useBackend) return null;
  
  try {
    const response = await fetch(API_URL + 'alumnos.php?action=buscar&dni=' + dni);
    if (response.ok) {
      return await response.json();
    }
    return null;
  } catch (e) {
    console.error('Error buscando alumno:', e);
    return null;
  }
}

async function apiCrearAlumno(alumno) {
  if (!useBackend) return false;
  
  try {
    const response = await fetch(API_URL + 'alumnos.php?action=crear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(alumno)
    });
    const data = await response.json();
    return data.success || false;
  } catch (e) {
    console.error('Error creando alumno:', e);
    return false;
  }
}

// =============================================
// AUTENTICACIÓN
// =============================================

async function apiLogin(usuario, password) {
  try {
    const response = await fetch(API_URL + 'login.php?action=login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, password })
    });
    if (response.ok) {
      return await response.json();
    }
    return null;
  } catch (e) {
    console.error('Error en login:', e);
    return null;
  }
}