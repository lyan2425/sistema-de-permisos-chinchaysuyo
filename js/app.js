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
  if (name === 'nuevo-alumno') renderTablaAlumnos();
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

  // Configurar el selector de estado según el estado actual
  document.getElementById('det-estado').value = p.estado;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-detalle').classList.add('active');
  document.getElementById('nav-section-title').textContent = 'Detalle del Permiso';
}

// ---- CAMBIAR ESTADO DEL PERMISO ----
function cambiarEstadoPermiso() {
  if (detalleIndex < 0 || detalleIndex >= permisos.length) return;
  const nuevoEstado = document.getElementById('det-estado').value;
  permisos[detalleIndex].estado = nuevoEstado;
  guardarPermisos(permisos);
  
  // Intentar actualizar en backend si está disponible
  if (useBackend) {
    const permiso = permisos[detalleIndex];
    apiActualizarEstado(permiso.id, nuevoEstado).then(success => {
      if (!success) console.warn('No se pudo actualizar estado en backend');
    });
  }
  
  // Actualizar la visualización del badge en el detalle
  const b = document.getElementById('det-badge');
  b.className = 'badge ' + (nuevoEstado === 'Aprobado' ? 'approved' : nuevoEstado === 'Pendiente' ? 'pending' : 'rejected');
  b.textContent = '● ' + nuevoEstado;
  
  // Actualizar las estadísticas
  actualizarEstadisticas();
  actualizarBadgeHoy();
}

function volverDesdeDetalle() {
  const titles = {
    'dashboard':       'Dashboard',
    'permisos-hoy':    'Permisos de Hoy',
    'nuevo-permiso':   'Nuevo Permiso',
    'todos-permisos':  'Todos los Permisos',
    'nuevo-alumno':    'Agregar Alumno'
  };
  const sideMap = {
    'dashboard':       0,
    'permisos-hoy':    1,
    'nuevo-permiso':   2,
    'todos-permisos':  3,
    'nuevo-alumno':    4,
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

// ---- BUSCAR POR DNI O NOMBRE ----
function onDniInput(val) {
  const ac = document.getElementById('autocomplete');
  if (val.length < 2) { ac.style.display = 'none'; return; }
  const searchLower = val.toLowerCase();
  const matches = alumnos.filter(a =>
    a.dni.includes(val) ||
    a.ape.toLowerCase().includes(searchLower) ||
    a.nom.toLowerCase().includes(searchLower) ||
    (a.ape + ' ' + a.nom).toLowerCase().includes(searchLower) ||
    (a.nom + ' ' + a.ape).toLowerCase().includes(searchLower)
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
  const dni = document.getElementById('dni-input').value.trim() || '00000000';
  const grado = document.getElementById('f-gra').value;
  const sec = document.getElementById('f-sec').value;

  if (!ape || !nom || !mot || !pro || !fec) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }

  // Si el alumno no existe, agregarlo automáticamente
  if (!alumnos.some(a => a.dni === dni)) {
    const nuevoAlumno = { dni, ape, nom, grado, sec };
    alumnos.push(nuevoAlumno);
    guardarAlumnos(alumnos);
  }

  const fechaFmt = fec.split('-').reverse().join('/');

  const nuevo = {
    id:     nextId++,
    dni:    dni,
    ape, nom,
    grado:  grado,
    sec:    sec,
    motivo: mot,
    fecha:  fechaFmt,
    prof:   pro,
    estado: 'Pendiente',
    desc:   document.getElementById('f-desc').value.trim(),
    hora:   getHoraActual()
  };

  permisos.unshift(nuevo);
  guardarPermisos(permisos);
  guardarNextId(nextId);
  
  // Intentar guardar en backend si está disponible
  if (useBackend) {
    apiCrearPermiso(nuevo).then(success => {
      if (!success) console.warn('No se pudo guardar en backend');
    });
  }
  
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
  
  const permisoAEliminar = permisos[detalleIndex];
  
  // Intentar eliminar en backend si está disponible
  if (useBackend && permisoAEliminar.id) {
    apiEliminarPermiso(permisoAEliminar.id).then(success => {
      if (!success) console.warn('No se pudo eliminar en backend');
    });
  }
  
  permisos.splice(detalleIndex, 1);
  guardarPermisos(permisos);
  detalleIndex = -1;
  document.getElementById('confirm-delete-overlay').style.display = 'none';
  actualizarBadgeHoy();
  actualizarEstadisticas();
  volverDesdeDetalle();
}

// ---- EDITAR PERMISO ----
let editMode = false;
let datosOriginales = {};

function habilitarEdicion() {
  if (detalleIndex < 0 || detalleIndex >= permisos.length) return;
  
  const p = permisos[detalleIndex];
  editMode = true;
  datosOriginales = { ...p };
  
  // Cambiar el contenido a campos editables
  document.getElementById('det-body').innerHTML = `
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">DNI</label>
      <input class="form-input" id="edit-dni" value="${p.dni}" style="font-family:var(--mono)">
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Apellidos *</label>
      <input class="form-input" id="edit-ape" value="${p.ape}" required>
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Nombres *</label>
      <input class="form-input" id="edit-nom" value="${p.nom}" required>
    </div>
    <div style="display:flex;gap:12px;margin-bottom:12px;">
      <div class="form-group" style="flex:1;">
        <label class="form-label">Grado</label>
        <select class="form-select" id="edit-gra">
          <option value="1°" ${p.grado === '1°' ? 'selected' : ''}>1°</option>
          <option value="2°" ${p.grado === '2°' ? 'selected' : ''}>2°</option>
          <option value="3°" ${p.grado === '3°' ? 'selected' : ''}>3°</option>
          <option value="4°" ${p.grado === '4°' ? 'selected' : ''}>4°</option>
          <option value="5°" ${p.grado === '5°' ? 'selected' : ''}>5°</option>
        </select>
      </div>
      <div class="form-group" style="flex:1;">
        <label class="form-label">Sección</label>
        <select class="form-select" id="edit-sec">
          <option value="A" ${p.sec === 'A' ? 'selected' : ''}>A</option>
          <option value="B" ${p.sec === 'B' ? 'selected' : ''}>B</option>
          <option value="C" ${p.sec === 'C' ? 'selected' : ''}>C</option>
          <option value="D" ${p.sec === 'D' ? 'selected' : ''}>D</option>
        </select>
      </div>
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Fecha</label>
      <input class="form-input" type="date" id="edit-fec" value="${p.fecha.split('/').reverse().join('-')}">
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Motivo *</label>
      <input class="form-input" id="edit-mot" value="${p.motivo}" required>
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Profesor responsable *</label>
      <input class="form-input" id="edit-prof" value="${p.prof}" required>
    </div>
    <div class="form-group" style="margin-bottom:12px;">
      <label class="form-label">Descripción</label>
      <textarea class="form-input" id="edit-desc" rows="3">${p.desc || ''}</textarea>
    </div>
  `;
  
  // Cambiar botones
  document.querySelector('#screen-detalle .card-body + div').innerHTML = `
    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <button class="btn btn-outline" onclick="cancelarEdicion()">Cancelar</button>
      <button class="btn btn-primary" onclick="guardarEdicion()">💾 Guardar cambios</button>
    </div>
  `;
}

function cancelarEdicion() {
  editMode = false;
  showDetail(detalleIndex);
}

function guardarEdicion() {
  if (detalleIndex < 0 || detalleIndex >= permisos.length) return;
  
  const ape = document.getElementById('edit-ape').value.trim();
  const nom = document.getElementById('edit-nom').value.trim();
  const mot = document.getElementById('edit-mot').value.trim();
  const prof = document.getElementById('edit-prof').value.trim();
  
  if (!ape || !nom || !mot || !prof) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }
  
  const p = permisos[detalleIndex];
  p.dni = document.getElementById('edit-dni').value.trim();
  p.ape = ape;
  p.nom = nom;
  p.grado = document.getElementById('edit-gra').value;
  p.sec = document.getElementById('edit-sec').value;
  p.fecha = document.getElementById('edit-fec').value.split('-').reverse().join('/');
  p.motivo = mot;
  p.prof = prof;
  p.desc = document.getElementById('edit-desc').value.trim();
  
  guardarPermisos(permisos);
  
  // Intentar actualizar en backend si está disponible
  if (useBackend && p.id) {
    apiActualizarPermiso(p).then(success => {
      if (!success) console.warn('No se pudo actualizar en backend');
    });
  }
  
  editMode = false;
  showDetail(detalleIndex);
  actualizarEstadisticas();
  actualizarBadgeHoy();
  
  alert('✅ Permiso actualizado correctamente');
}

// ---- GESTIÓN DE ALUMNOS ----
function limpiarFormAlumno() {
  document.getElementById('al-dni').value = '';
  document.getElementById('al-ape').value = '';
  document.getElementById('al-nom').value = '';
  document.getElementById('al-gra').selectedIndex = 0;
  document.getElementById('al-sec').selectedIndex = 0;
}

function guardarAlumno() {
  const dni = document.getElementById('al-dni').value.trim();
  const ape = document.getElementById('al-ape').value.trim();
  const nom = document.getElementById('al-nom').value.trim();
  const gra = document.getElementById('al-gra').value;
  const sec = document.getElementById('al-sec').value;

  if (!dni || !ape || !nom || !gra || !sec) {
    alert('Por favor complete todos los campos obligatorios (*)');
    return;
  }

  // Verificar si el DNI ya existe
  if (alumnos.some(a => a.dni === dni)) {
    alert('Ya existe un alumno registrado con ese DNI.');
    return;
  }

  const nuevoAlumno = { dni, ape, nom, grado: gra, sec };
  alumnos.push(nuevoAlumno);
  guardarAlumnos(alumnos);

  document.getElementById('success-msg').textContent =
    `Alumno ${ape}, ${nom} registrado correctamente.`;
  document.getElementById('success-overlay').style.display = 'flex';

  limpiarFormAlumno();
  renderTablaAlumnos();
}

function renderTablaAlumnos() {
  const tbody = document.getElementById('tabla-alumnos');
  if (!tbody) return;
  if (!alumnos.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--text-3)">No hay alumnos registrados</td></tr>';
    return;
  }
  tbody.innerHTML = alumnos.map((a, i) => `
    <tr>
      <td class="dni-mono">${a.dni}</td>
      <td><b>${a.ape}</b></td>
      <td>${a.nom}</td>
      <td>${a.grado} ${a.sec}</td>
      <td><button class="view-btn" style="color:#ef4444;" onclick="eliminarAlumno(${i})">Eliminar</button></td>
    </tr>`).join('');
}

function eliminarAlumno(index) {
  if (!confirm('¿Está seguro de eliminar este alumno? Los permisos registrados no se eliminarán.')) {
    return;
  }
  alumnos.splice(index, 1);
  guardarAlumnos(alumnos);
  renderTablaAlumnos();
}
