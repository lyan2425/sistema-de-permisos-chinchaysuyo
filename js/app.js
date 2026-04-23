// =============================================
//  PermisosApp — Lógica principal
// =============================================

let anteriorScreen = 'dashboard';

// ---- INICIALIZACIÓN ----
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('f-fec').value = getFechaHoyInput();
  document.getElementById('fecha-hoy-label').textContent =
    getFechaHoyLabel().charAt(0).toUpperCase() + getFechaHoyLabel().slice(1);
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

// ---- LOGIN / LOGOUT ----
function doLogin() {
  const pass = document.getElementById('login-pass').value;
  const err  = document.getElementById('login-error');
  const inp  = document.getElementById('login-pass');
  if (pass === PASSWORD) {
    document.getElementById('screen-login').style.display = 'none';
    const app = document.getElementById('screen-app');
    app.style.display = 'flex';
    err.style.display = 'none';
    actualizarEstadisticas();
    renderTablaDashboard();
    renderTablaHoy();
    renderTabla();
    actualizarBadgeHoy();
    document.getElementById('footer-date').textContent =
      getFechaHoyLabel().charAt(0).toUpperCase() + getFechaHoyLabel().slice(1);
  } else {
    err.style.display = 'block';
    inp.style.borderColor = '#ef4444';
    setTimeout(() => { inp.style.borderColor = ''; }, 1500);
  }
}

function doLogout() {
  document.getElementById('screen-app').style.display = 'none';
  document.getElementById('screen-login').style.display = 'flex';
  document.getElementById('login-pass').value = '';
}

// ---- NAVEGACIÓN ----
function showScreen(name, el, title) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + name);
  if (target) target.classList.add('active');

  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');

  document.getElementById('nav-section-title').textContent = title || name;

  if (name === 'todos-permisos') renderTabla();
  if (name === 'dashboard') { actualizarEstadisticas(); renderTablaDashboard(); }
  if (name === 'permisos-hoy') renderTablaHoy();
}

// ---- ESTADÍSTICAS ----
function actualizarEstadisticas() {
  const total     = permisos.length;
  const aprobados = permisos.filter(p => p.estado === 'Aprobado').length;
  const pendientes= permisos.filter(p => p.estado === 'Pendiente').length;
  const denegados = permisos.filter(p => p.estado === 'Denegado').length;
  const pct       = total ? Math.round((aprobados / total) * 100) : 0;

  setText('stat-total',     total);
  setText('stat-aprobados', aprobados);
  setText('stat-pendientes',pendientes);
  setText('stat-denegados', denegados);
  setText('stat-pct',       pct + '%');
}

function actualizarEstadisticasHoy() {
  const hoy = getFechaHoyInput().split('-').reverse().join('/');
  const permHoy = permisos.filter(p => p.fecha === hoy);
  setText('stat-hoy-total', permHoy.length);
  setText('stat-hoy-ap',    permHoy.filter(p => p.estado === 'Aprobado').length);
  setText('stat-hoy-pen',   permHoy.filter(p => p.estado === 'Pendiente').length);
}

function actualizarBadgeHoy() {
  const hoy = getFechaHoyInput().split('-').reverse().join('/');
  const n   = permisos.filter(p => p.fecha === hoy).length;
  setText('badge-hoy', n);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ---- TABLA DASHBOARD ----
function renderTablaDashboard() {
  const tbody = document.getElementById('tabla-dashboard');
  if (!tbody) return;
  const recientes = [...permisos].slice(0, 6);
  tbody.innerHTML = recientes.map((p, i) => `
    <tr>
      <td><b>${p.ape}</b>, ${p.nom}</td>
      <td>${p.grado} ${p.sec}</td>
      <td>${p.motivo}</td>
      <td>${p.fecha}</td>
      <td>${badgeHtml(p.estado)}</td>
      <td><button class="view-btn" onclick="showDetail(${permisos.indexOf(p)})">Ver</button></td>
    </tr>`).join('');
}

// ---- TABLA HOY ----
function renderTablaHoy() {
  actualizarEstadisticasHoy();
  const hoy   = getFechaHoyInput().split('-').reverse().join('/');
  const hoyPs = permisos.filter(p => p.fecha === hoy);
  const tbody = document.getElementById('tabla-hoy');
  if (!tbody) return;
  if (!hoyPs.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--text-3)">Sin permisos registrados hoy</td></tr>`;
    return;
  }
  tbody.innerHTML = hoyPs.map(p => `
    <tr>
      <td class="hora-mono">${p.hora}</td>
      <td><b>${p.ape}</b>, ${p.nom}</td>
      <td>${p.grado} ${p.sec}</td>
      <td>${p.motivo}</td>
      <td style="font-size:12px;color:var(--text-2)">${p.prof}</td>
      <td>${badgeHtml(p.estado)}</td>
      <td><button class="view-btn" onclick="showDetail(${permisos.indexOf(p)})">Ver</button></td>
    </tr>`).join('');
}

// ---- TABLA TODOS ----
function renderTabla() {
  const filtro = document.getElementById('filter-estado')?.value || '';
  const lista  = filtro ? permisos.filter(p => p.estado === filtro) : permisos;
  const tbody  = document.getElementById('tabla-todos');
  if (!tbody) return;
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
      <td>${p.fecha}</td>
      <td style="font-size:12px;color:var(--text-2)">${p.prof}</td>
      <td>${badgeHtml(p.estado)}</td>
      <td><button class="view-btn" onclick="showDetail(${permisos.indexOf(p)})">Ver</button></td>
    </tr>`).join('');
}

function badgeHtml(estado) {
  const cls = estado === 'Aprobado' ? 'approved' : estado === 'Pendiente' ? 'pending' : 'rejected';
  return `<span class="badge ${cls}">● ${estado}</span>`;
}

// ---- DETALLE ----
function showDetail(i) {
  anteriorScreen = document.querySelector('.screen.active').id.replace('screen-', '');
  const p = permisos[i];
  if (!p) return;
  detalleIndex = i;

  document.getElementById('det-titulo').textContent = p.ape + ', ' + p.nom;
  const b = document.getElementById('det-badge');
  b.className = 'badge ' + (p.estado === 'Aprobado' ? 'approved' : p.estado === 'Pendiente' ? 'pending' : 'rejected');
  b.textContent = '● ' + p.estado;

  document.getElementById('det-body').innerHTML = `
    <div class="detail-row"><div class="detail-key">DNI</div><div class="detail-val" style="font-family:var(--mono)">${p.dni}</div></div>
    <div class="detail-row"><div class="detail-key">Apellidos</div><div class="detail-val">${p.ape}</div></div>
    <div class="detail-row"><div class="detail-key">Nombres</div><div class="detail-val">${p.nom}</div></div>
    <div class="detail-row"><div class="detail-key">Grado y sección</div><div class="detail-val">${p.grado} ${p.sec}</div></div>
    <div class="detail-row"><div class="detail-key">Fecha</div><div class="detail-val">${p.fecha}</div></div>
    <div class="detail-row"><div class="detail-key">Hora de registro</div><div class="detail-val">${p.hora}</div></div>
    <div class="detail-row"><div class="detail-key">Motivo</div><div class="detail-val">${p.motivo}</div></div>
    <div class="detail-row"><div class="detail-key">Profesor responsable</div><div class="detail-val">${p.prof}</div></div>
    <div class="detail-row"><div class="detail-key">Descripción</div><div class="detail-val">${p.desc || '<span style="color:var(--text-3);font-style:italic">Sin descripción</span>'}</div></div>
    <div class="detail-row"><div class="detail-key">Estado</div><div class="detail-val">${badgeHtml(p.estado)}</div></div>
  `;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-detalle').classList.add('active');
  document.getElementById('nav-section-title').textContent = 'Detalle del Permiso';
}

function volverDesdeDetalle() {
  const titles = {
    'dashboard':       'Dashboard',
    'permisos-hoy':    'Permisos de Hoy',
    'nuevo-permiso':   'Nuevo Permiso',
    'todos-permisos':  'Todos los Permisos'
  };
  const sideMap = {
    'dashboard':       0,
    'permisos-hoy':    1,
    'nuevo-permiso':   2,
    'todos-permisos':  3,
  };

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + anteriorScreen);
  if (target) target.classList.add('active');

  const items = document.querySelectorAll('.sidebar-item');
  items.forEach((s, i) => s.classList.toggle('active', i === (sideMap[anteriorScreen] ?? 0)));

  document.getElementById('nav-section-title').textContent = titles[anteriorScreen] || 'Dashboard';

  // Re-renderizar la pantalla de destino para reflejar cambios
  if (anteriorScreen === 'dashboard')      { actualizarEstadisticas(); renderTablaDashboard(); }
  if (anteriorScreen === 'permisos-hoy')   { renderTablaHoy(); }
  if (anteriorScreen === 'todos-permisos') { renderTabla(); }
}

// ---- BUSCAR POR DNI ----
function onDniInput(val) {
  const ac = document.getElementById('autocomplete');
  if (val.length < 2) { ac.style.display = 'none'; return; }
  const matches = alumnos.filter(a =>
    a.dni.includes(val) ||
    (a.ape + ' ' + a.nom).toLowerCase().includes(val.toLowerCase())
  );
  if (!matches.length) { ac.style.display = 'none'; return; }
  ac.innerHTML = matches.map(a => `
    <div class="autocomplete-item" onclick="selAlumno('${a.dni}')">
      <span class="ac-code">${a.dni}</span>
      <span class="ac-name">${a.ape}, ${a.nom}</span>
      <span class="ac-info">${a.grado} ${a.sec}</span>
    </div>`).join('');
  ac.style.display = 'block';
}

function buscarDni() {
  onDniInput(document.getElementById('dni-input').value);
}

function selAlumno(dni) {
  const a = alumnos.find(x => x.dni === dni);
  if (!a) return;
  document.getElementById('dni-input').value   = a.dni;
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
}

// ---- NUEVO PERMISO ----
function limpiarForm() {
  ['dni-input', 'f-ape', 'f-nom', 'f-desc', 'f-mot', 'f-pro'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('f-fec').value = getFechaHoyInput();
  const gra = document.getElementById('f-gra');
  if (gra.tagName === 'SELECT') gra.selectedIndex = 0; else gra.value = '';
  const sec = document.getElementById('f-sec');
  if (sec.tagName === 'SELECT') sec.selectedIndex = 0; else sec.value = '';
  document.getElementById('info-alumno').style.display = 'none';
}

function guardarPermiso() {
  const mot = document.getElementById('f-mot').value.trim();
  const pro = document.getElementById('f-pro').value.trim();
  const ape = document.getElementById('f-ape').value.trim();
  const nom = document.getElementById('f-nom').value.trim();
  const fec = document.getElementById('f-fec').value;

  if (!ape || !nom || !mot || !pro || !fec) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }

  const fechaFmt = fec.split('-').reverse().join('/');

  const nuevo = {
    id:     nextId++,
    dni:    document.getElementById('dni-input').value || '00000000',
    ape, nom,
    grado:  document.getElementById('f-gra').value,
    sec:    document.getElementById('f-sec').value,
    motivo: mot,
    fecha:  fechaFmt,
    prof:   pro,
    estado: 'Pendiente',
    desc:   document.getElementById('f-desc').value.trim(),
    hora:   getHoraActual()
  };

  permisos.unshift(nuevo);
  actualizarBadgeHoy();

  document.getElementById('success-msg').textContent =
    `Permiso de ${ape}, ${nom} registrado correctamente.`;
  document.getElementById('success-overlay').style.display = 'flex';

  limpiarForm();
}

function closeSuccess() {
  document.getElementById('success-overlay').style.display = 'none';

  // Ir a Todos los permisos
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-todos-permisos').classList.add('active');
  document.querySelectorAll('.sidebar-item').forEach((s, i) => s.classList.toggle('active', i === 3));
  document.getElementById('nav-section-title').textContent = 'Todos los Permisos';
  renderTabla();
}

// ---- CAMBIAR ESTADO ----
function cambiarEstado(nuevoEstado) {
  if (detalleIndex < 0 || detalleIndex >= permisos.length) return;
  permisos[detalleIndex].estado = nuevoEstado;

  // Actualizar badge en el header del detalle
  const b = document.getElementById('det-badge');
  b.className = 'badge ' + (nuevoEstado === 'Aprobado' ? 'approved' : nuevoEstado === 'Pendiente' ? 'pending' : 'rejected');
  b.textContent = '● ' + nuevoEstado;

  // Actualizar la fila de estado dentro del det-body
  const rows = document.querySelectorAll('#det-body .detail-row');
  rows.forEach(row => {
    const key = row.querySelector('.detail-key');
    if (key && key.textContent === 'Estado') {
      row.querySelector('.detail-val').innerHTML = badgeHtml(nuevoEstado);
    }
  });

  actualizarEstadisticas();
  actualizarBadgeHoy();
}

// ---- ELIMINAR PERMISO ----
let detalleIndex = -1;

function confirmarEliminar() {
  document.getElementById('confirm-delete-overlay').style.display = 'flex';
}

function cancelarEliminar() {
  document.getElementById('confirm-delete-overlay').style.display = 'none';
}

function ejecutarEliminar() {
  if (detalleIndex < 0 || detalleIndex >= permisos.length) return;
  permisos.splice(detalleIndex, 1);
  detalleIndex = -1;
  document.getElementById('confirm-delete-overlay').style.display = 'none';
  actualizarBadgeHoy();
  actualizarEstadisticas();
  volverDesdeDetalle();
}
