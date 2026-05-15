// =============================================
//  PermisosApp — Lógica principal (versión API)
// =============================================

let anteriorScreen = 'dashboard';
let detalleIndex   = -1;   // ID del permiso en detalle (ahora es el id de BD)

// ── INICIALIZACIÓN ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('f-fec').value = getFechaHoyInput();
  document.getElementById('fecha-hoy-label').textContent =
    capitalize(getFechaHoyLabel());
  document.getElementById('login-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#dni-input') && !e.target.closest('#autocomplete')) {
      const ac = document.getElementById('autocomplete');
      if (ac) ac.style.display = 'none';
    }
  });
});

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── LOGIN / LOGOUT ────────────────────────────────
async function doLogin() {
  const pass = document.getElementById('login-pass').value;
  const err  = document.getElementById('login-error');
  const inp  = document.getElementById('login-pass');

  // Login contra la BD usando "admin" como username por defecto
  // Ajusta esto si tu seeder define otro username
  try {
    await loginConBD('admin', pass);
    document.getElementById('screen-login').style.display = 'none';
    document.getElementById('screen-app').style.display = 'flex';
    err.style.display = 'none';
    document.getElementById('footer-date').textContent = capitalize(getFechaHoyLabel());
    await iniciarApp();
  } catch {
    // Fallback: comparar con PASSWORD local si la BD no responde
    if (pass === PASSWORD) {
      document.getElementById('screen-login').style.display = 'none';
      document.getElementById('screen-app').style.display = 'flex';
      err.style.display = 'none';
      document.getElementById('footer-date').textContent = capitalize(getFechaHoyLabel());
      await iniciarApp();
    } else {
      err.style.display = 'block';
      inp.style.borderColor = '#ef4444';
      setTimeout(() => { inp.style.borderColor = ''; }, 1500);
    }
  }
}

function doLogout() {
  document.getElementById('screen-app').style.display = 'none';
  document.getElementById('screen-login').style.display = 'flex';
  document.getElementById('login-pass').value = '';
}

async function iniciarApp() {
  await Promise.all([
    actualizarEstadisticas(),
    renderTablaDashboard(),
    renderTablaHoy(),
    renderTabla(),
    actualizarBadgeHoy(),
    cargarSelectoresFormulario(),
  ]);
}

// ── NAVEGACIÓN ────────────────────────────────────
function showScreen(name, el, title) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + name);
  if (target) target.classList.add('active');
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('nav-section-title').textContent = title || name;

  if (name === 'todos-permisos') renderTabla();
  if (name === 'dashboard')      { actualizarEstadisticas(); renderTablaDashboard(); }
  if (name === 'permisos-hoy')   renderTablaHoy();
  if (name === 'nuevo-alumno')   renderTablaAlumnos();
}

// ── ESTADÍSTICAS ──────────────────────────────────
async function actualizarEstadisticas() {
  try {
    const s = await cargarStats();
    const pct = s.total ? Math.round((s.aprobados / s.total) * 100) : 0;
    setText('stat-total',     s.total);
    setText('stat-aprobados', s.aprobados);
    setText('stat-pendientes',s.pendientes);
    setText('stat-denegados', s.denegados);
    setText('stat-pct',       pct + '%');
  } catch (e) { console.error('Stats:', e); }
}

async function actualizarEstadisticasHoy() {
  try {
    const hoy  = getFechaHoyInput();
    const list = await cargarPermisos({ fecha: hoy });
    setText('stat-hoy-total', list.length);
    setText('stat-hoy-ap',    list.filter(p => p.estado === 'Aprobado').length);
    setText('stat-hoy-pen',   list.filter(p => p.estado === 'Pendiente').length);
  } catch (e) { console.error('Stats hoy:', e); }
}

async function actualizarBadgeHoy() {
  try {
    const hoy  = getFechaHoyInput();
    const list = await cargarPermisos({ fecha: hoy });
    setText('badge-hoy', list.length);
  } catch (e) { console.error('Badge:', e); }
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ── TABLA DASHBOARD ───────────────────────────────
async function renderTablaDashboard() {
  const tbody = document.getElementById('tabla-dashboard');
  if (!tbody) return;
  try {
    const lista = await cargarPermisos();
    const recientes = lista.slice(0, 6).map(adaptarPermiso);
    tbody.innerHTML = recientes.map(p => `
      <tr>
        <td><b>${p.ape}</b>, ${p.nom}</td>
        <td>${p.grado} ${p.sec}</td>
        <td>${p.motivo}</td>
        <td>${formatFecha(p.fecha)}</td>
        <td>${badgeHtml(p.estado)}</td>
        <td><button class="view-btn" onclick="showDetail(${p.id})">Ver</button></td>
      </tr>`).join('');
  } catch (e) { tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-3)">Error al cargar datos</td></tr>'; }
}

// ── TABLA HOY ─────────────────────────────────────
async function renderTablaHoy() {
  await actualizarEstadisticasHoy();
  const tbody = document.getElementById('tabla-hoy');
  if (!tbody) return;
  try {
    const hoy  = getFechaHoyInput();
    const lista = (await cargarPermisos({ fecha: hoy })).map(adaptarPermiso);
    if (!lista.length) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--text-3)">Sin permisos registrados hoy</td></tr>`;
      return;
    }
    tbody.innerHTML = lista.map(p => `
      <tr>
        <td class="hora-mono">${p.hora}</td>
        <td><b>${p.ape}</b>, ${p.nom}</td>
        <td>${p.grado} ${p.sec}</td>
        <td>${p.motivo}</td>
        <td style="font-size:12px;color:var(--text-2)">${p.prof}</td>
        <td>${badgeHtml(p.estado)}</td>
        <td><button class="view-btn" onclick="showDetail(${p.id})">Ver</button></td>
      </tr>`).join('');
  } catch (e) { tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-3)">Error al cargar datos</td></tr>'; }
}

// ── TABLA TODOS ───────────────────────────────────
async function renderTabla() {
  const filtro = document.getElementById('filter-estado')?.value || '';
  const tbody  = document.getElementById('tabla-todos');
  if (!tbody) return;
  try {
    const params = filtro ? { estado: filtro } : {};
    const lista  = (await cargarPermisos(params)).map(adaptarPermiso);
    if (!lista.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--text-3)">No hay permisos registrados</td></tr>`;
      return;
    }
    tbody.innerHTML = lista.map(p => `
      <tr>
        <td class="dni-mono">${p.dni}</td>
        <td><b>${p.ape}</b>, ${p.nom}</td>
        <td>${p.grado} ${p.sec}</td>
        <td>${p.motivo}</td>
        <td>${formatFecha(p.fecha)}</td>
        <td style="font-size:12px;color:var(--text-2)">${p.prof}</td>
        <td>${badgeHtml(p.estado)}</td>
        <td><button class="view-btn" onclick="showDetail(${p.id})">Ver</button></td>
      </tr>`).join('');
  } catch (e) { tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--text-3)">Error al cargar datos</td></tr>'; }
}

function badgeHtml(estado) {
  const cls = estado === 'Aprobado' ? 'approved' : estado === 'Pendiente' ? 'pending' : 'rejected';
  return `<span class="badge ${cls}">● ${estado}</span>`;
}

// Convierte YYYY-MM-DD → DD/MM/YYYY para mostrar
function formatFecha(fecha) {
  if (!fecha) return '';
  if (fecha.includes('/')) return fecha;
  return fecha.split('-').reverse().join('/');
}

// ── DETALLE ───────────────────────────────────────
async function showDetail(id) {
  anteriorScreen = document.querySelector('.screen.active').id.replace('screen-', '');
  try {
    const raw = await apiFetch('/permisos/' + id);
    const p   = adaptarPermiso(raw);
    detalleIndex = id;

    document.getElementById('det-titulo').textContent = p.ape + ', ' + p.nom;
    const b = document.getElementById('det-badge');
    b.className   = 'badge ' + (p.estado === 'Aprobado' ? 'approved' : p.estado === 'Pendiente' ? 'pending' : 'rejected');
    b.textContent = '● ' + p.estado;

    document.getElementById('det-body').innerHTML = `
      <div class="detail-row"><div class="detail-key">DNI</div><div class="detail-val" style="font-family:var(--mono)">${p.dni}</div></div>
      <div class="detail-row"><div class="detail-key">Apellidos</div><div class="detail-val">${p.ape}</div></div>
      <div class="detail-row"><div class="detail-key">Nombres</div><div class="detail-val">${p.nom}</div></div>
      <div class="detail-row"><div class="detail-key">Grado y sección</div><div class="detail-val">${p.grado} ${p.sec}</div></div>
      <div class="detail-row"><div class="detail-key">Fecha</div><div class="detail-val">${formatFecha(p.fecha)}</div></div>
      <div class="detail-row"><div class="detail-key">Hora de registro</div><div class="detail-val">${p.hora}</div></div>
      <div class="detail-row"><div class="detail-key">Motivo</div><div class="detail-val">${p.motivo}</div></div>
      <div class="detail-row"><div class="detail-key">Profesor responsable</div><div class="detail-val">${p.prof}</div></div>
      <div class="detail-row"><div class="detail-key">Descripción</div><div class="detail-val">${p.desc || '<span style="color:var(--text-3);font-style:italic">Sin descripción</span>'}</div></div>
      <div class="detail-row"><div class="detail-key">Estado</div><div class="detail-val">${badgeHtml(p.estado)}</div></div>
    `;
    document.getElementById('det-estado').value = p.estado;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-detalle').classList.add('active');
    document.getElementById('nav-section-title').textContent = 'Detalle del Permiso';
  } catch (e) {
    alert('Error al cargar el detalle del permiso');
  }
}

// ── CAMBIAR ESTADO ────────────────────────────────
async function cambiarEstadoPermisoUI() {
  if (!detalleIndex) return;
  const nuevoEstado = document.getElementById('det-estado').value;
  try {
    await cambiarEstadoPermiso(detalleIndex, nuevoEstado);
    const b = document.getElementById('det-badge');
    b.className   = 'badge ' + (nuevoEstado === 'Aprobado' ? 'approved' : nuevoEstado === 'Pendiente' ? 'pending' : 'rejected');
    b.textContent = '● ' + nuevoEstado;
    await actualizarEstadisticas();
    await actualizarBadgeHoy();
  } catch (e) { alert('Error al cambiar estado'); }
}

function volverDesdeDetalle() {
  const titles = {
    'dashboard':      'Dashboard',
    'permisos-hoy':   'Permisos de Hoy',
    'nuevo-permiso':  'Nuevo Permiso',
    'todos-permisos': 'Todos los Permisos',
    'nuevo-alumno':   'Agregar Alumno',
  };
  const sideMap = { 'dashboard':0, 'permisos-hoy':1, 'nuevo-permiso':2, 'todos-permisos':3, 'nuevo-alumno':4 };

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + anteriorScreen);
  if (target) target.classList.add('active');
  document.querySelectorAll('.sidebar-item').forEach((s, i) => s.classList.toggle('active', i === (sideMap[anteriorScreen] ?? 0)));
  document.getElementById('nav-section-title').textContent = titles[anteriorScreen] || 'Dashboard';

  if (anteriorScreen === 'dashboard')      { actualizarEstadisticas(); renderTablaDashboard(); }
  if (anteriorScreen === 'permisos-hoy')   renderTablaHoy();
  if (anteriorScreen === 'todos-permisos') renderTabla();
}

// ── AUTOCOMPLETE DNI / NOMBRE ────────────────────
let debounceTimer = null;
async function onDniInput(val) {
  const ac = document.getElementById('autocomplete');
  if (val.length < 2) { ac.style.display = 'none'; return; }
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    try {
      const matches = (await cargarAlumnos(val)).map(adaptarAlumno);
      if (!matches.length) { ac.style.display = 'none'; return; }
      ac.innerHTML = matches.map(a => `
        <div class="autocomplete-item" onclick="selAlumno('${a.dni}')">
          <span class="ac-code">${a.dni}</span>
          <span class="ac-name">${a.ape}, ${a.nom}</span>
          <span class="ac-info">${a.grado} ${a.sec}</span>
        </div>`).join('');
      ac.style.display = 'block';
    } catch { ac.style.display = 'none'; }
  }, 300);
}

function buscarDni() {
  onDniInput(document.getElementById('dni-input').value);
}

async function selAlumno(dni) {
  const raw = await buscarAlumnoPorDni(dni);
  if (!raw) return;
  const a = adaptarAlumno(raw);
  document.getElementById('dni-input').value = a.dni;
  document.getElementById('autocomplete').style.display = 'none';
  document.getElementById('f-ape').value = a.ape;
  document.getElementById('f-nom').value = a.nom;
  document.getElementById('f-gra').value = a.grado;
  document.getElementById('f-sec').value = a.sec;
  document.getElementById('inf-ape').textContent = a.ape;
  document.getElementById('inf-nom').textContent = a.nom;
  document.getElementById('inf-gra').textContent = a.grado;
  document.getElementById('inf-sec').textContent = a.sec;
  document.getElementById('info-alumno').style.display = 'block';
  // Guardar grado_id y alumno_id para el permiso
  document.getElementById('f-alumno-id').value = raw.id || '';
}

// ── SELECTORES DEL FORMULARIO ─────────────────────
async function cargarSelectoresFormulario() {
  try {
    const [profesores, motivos] = await Promise.all([cargarProfesores(), cargarMotivos()]);

    const selProf = document.getElementById('f-pro');
    if (selProf && selProf.tagName === 'SELECT') {
      selProf.innerHTML = '<option value="">Seleccionar profesor...</option>' +
        profesores.map(p => `<option value="${p.nombre_completo}" data-id="${p.id}">${p.nombre_completo}</option>`).join('');
    }

    const selMot = document.getElementById('f-mot');
    if (selMot && selMot.tagName === 'SELECT') {
      selMot.innerHTML = '<option value="">Seleccionar motivo...</option>' +
        motivos.map(m => `<option value="${m.nombre}" data-id="${m.id}">${m.nombre}</option>`).join('');
    }
  } catch (e) { console.warn('No se pudieron cargar catálogos:', e); }
}

// ── NUEVO PERMISO ─────────────────────────────────
function limpiarForm() {
  ['dni-input','f-ape','f-nom','f-desc','f-alumno-id'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('f-fec').value = getFechaHoyInput();
  const mot = document.getElementById('f-mot');
  if (mot) mot.tagName === 'SELECT' ? (mot.selectedIndex = 0) : (mot.value = '');
  const pro = document.getElementById('f-pro');
  if (pro) pro.tagName === 'SELECT' ? (pro.selectedIndex = 0) : (pro.value = '');
  const gra = document.getElementById('f-gra');
  if (gra) gra.tagName === 'SELECT' ? (gra.selectedIndex = 0) : (gra.value = '');
  const sec = document.getElementById('f-sec');
  if (sec) sec.tagName === 'SELECT' ? (sec.selectedIndex = 0) : (sec.value = '');
  document.getElementById('info-alumno').style.display = 'none';
}

async function guardarPermiso() {
  const motEl  = document.getElementById('f-mot');
  const proEl  = document.getElementById('f-pro');
  const mot    = motEl.value.trim();
  const pro    = proEl.value.trim();
  const ape    = document.getElementById('f-ape').value.trim();
  const nom    = document.getElementById('f-nom').value.trim();
  const fec    = document.getElementById('f-fec').value;
  const dni    = document.getElementById('dni-input').value.trim() || '00000000';
  const grado  = document.getElementById('f-gra').value;
  const sec    = document.getElementById('f-sec').value;
  const desc   = document.getElementById('f-desc').value.trim();
  const alumnoId = document.getElementById('f-alumno-id')?.value || null;

  if (!ape || !nom || !mot || !pro || !fec) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }

  // Obtener los IDs de los selects si son SELECT
  let motivo_id = null, profesor_id = null;
  if (motEl.tagName === 'SELECT') {
    const opt = motEl.options[motEl.selectedIndex];
    motivo_id = opt?.dataset?.id || null;
  }
  if (proEl.tagName === 'SELECT') {
    const opt = proEl.options[proEl.selectedIndex];
    profesor_id = opt?.dataset?.id || null;
  }

  const datos = {
    alumno_id:        alumnoId || null,
    motivo_id:        motivo_id,
    profesor_id:      profesor_id,
    dni_alumno:       dni,
    apellidos_alumno: ape,
    nombres_alumno:   nom,
    grado,
    seccion:          sec,
    motivo_texto:     mot,
    profesor_texto:   pro,
    fecha:            fec,
    hora:             getHoraActual(),
    descripcion:      desc || null,
  };

  try {
    await crearPermiso(datos);
    await actualizarBadgeHoy();
    document.getElementById('success-msg').textContent =
      `Permiso de ${ape}, ${nom} registrado correctamente.`;
    document.getElementById('success-overlay').style.display = 'flex';
    limpiarForm();
  } catch (e) {
    alert('Error al guardar: ' + e.message);
  }
}

function closeSuccess() {
  document.getElementById('success-overlay').style.display = 'none';
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-todos-permisos').classList.add('active');
  document.querySelectorAll('.sidebar-item').forEach((s, i) => s.classList.toggle('active', i === 3));
  document.getElementById('nav-section-title').textContent = 'Todos los Permisos';
  renderTabla();
}

// ── ELIMINAR PERMISO ──────────────────────────────
function confirmarEliminar() {
  document.getElementById('confirm-delete-overlay').style.display = 'flex';
}
function cancelarEliminar() {
  document.getElementById('confirm-delete-overlay').style.display = 'none';
}
async function ejecutarEliminar() {
  if (!detalleIndex) return;
  try {
    await eliminarPermiso(detalleIndex);
    detalleIndex = -1;
    document.getElementById('confirm-delete-overlay').style.display = 'none';
    await actualizarBadgeHoy();
    await actualizarEstadisticas();
    volverDesdeDetalle();
  } catch (e) { alert('Error al eliminar: ' + e.message); }
}

// ── GESTIÓN DE ALUMNOS ────────────────────────────
function limpiarFormAlumno() {
  ['al-dni','al-ape','al-nom'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const gra = document.getElementById('al-gra');
  if (gra) gra.selectedIndex = 0;
  const sec = document.getElementById('al-sec');
  if (sec) sec.selectedIndex = 0;
}

async function guardarAlumno() {
  const dni  = document.getElementById('al-dni').value.trim();
  const ape  = document.getElementById('al-ape').value.trim();
  const nom  = document.getElementById('al-nom').value.trim();
  const gra  = document.getElementById('al-gra').value;
  const sec  = document.getElementById('al-sec').value;

  if (!dni || !ape || !nom || !gra || !sec) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }

  try {
    // Buscar el grado_id correspondiente
    const grados = await cargarGrados();
    const gradoObj = grados.find(g => g.nombre === gra && g.seccion === sec);
    await crearAlumno({ dni, apellidos: ape, nombres: nom, grado_id: gradoObj?.id || null });

    document.getElementById('success-msg').textContent = `Alumno ${ape}, ${nom} registrado correctamente.`;
    document.getElementById('success-overlay').style.display = 'flex';
    limpiarFormAlumno();
    renderTablaAlumnos();
  } catch (e) {
    alert('Error: ' + e.message);
  }
}

async function renderTablaAlumnos() {
  const tbody = document.getElementById('tabla-alumnos');
  if (!tbody) return;
  try {
    const lista = (await cargarAlumnos()).map(adaptarAlumno);
    if (!lista.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--text-3)">No hay alumnos registrados</td></tr>';
      return;
    }
    tbody.innerHTML = lista.map(a => `
      <tr>
        <td class="dni-mono">${a.dni}</td>
        <td><b>${a.ape}</b></td>
        <td>${a.nom}</td>
        <td>${a.grado} ${a.sec}</td>
        <td><button class="view-btn" style="color:#ef4444;" onclick="eliminarAlumnoUI(${a.id})">Eliminar</button></td>
      </tr>`).join('');
  } catch (e) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-3)">Error al cargar alumnos</td></tr>';
  }
}

async function eliminarAlumnoUI(id) {
  if (!confirm('¿Está seguro de eliminar este alumno? Los permisos registrados no se eliminarán.')) return;
  try {
    await eliminarAlumnoApi(id);
    renderTablaAlumnos();
  } catch (e) { alert('Error al eliminar: ' + e.message); }
}

// ── EXPORTAR ──────────────────────────────────────
async function limpiarTodosLosDatos() {
  alert('Para limpiar datos, use directamente la base de datos o contacte al administrador.');
}
