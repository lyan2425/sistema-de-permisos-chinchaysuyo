<?php
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestión de Permisos de Alumnos</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f4f6fb; }
        h1, h2 { color: #2f4f76; }
        .card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 20px; }
        label { display: block; margin-top: 12px; font-weight: 600; }
        input, select, textarea { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #cbd5e1; margin-top: 4px; }
        button { margin-top: 16px; padding: 10px 16px; border: none; border-radius: 6px; background: #3b82f6; color: white; cursor: pointer; }
        button:hover { background: #2563eb; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { padding: 12px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
        th { background: #e2e8f0; }
        .status-pendiente { color: #b45309; font-weight: 700; }
        .status-aprobado { color: #047857; font-weight: 700; }
        .small-button { padding: 6px 10px; font-size: 0.9rem; border-radius: 6px; border: none; cursor: pointer; }
        .approve { background: #10b981; color: white; }
        .delete { background: #ef4444; color: white; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Gestión de permisos de alumnos</h1>
        <p>Registra, aprueba y revisa permisos de alumnos usando PHP y la base de datos MySQL.</p>
    </div>

    <div class="card">
        <h2>Crear permiso de alumno</h2>
        <form id="permisoForm">
            <label for="idalumno">ID de alumno</label>
            <input type="number" id="idalumno" min="1" required>

            <label for="idmatricula">ID de matrícula</label>
            <input type="number" id="idmatricula" min="1" required>

            <label for="motivo">Motivo</label>
            <input type="text" id="motivo" placeholder="Motivo de salida" required>

            <label for="descripcion">Descripción</label>
            <textarea id="descripcion" rows="3" placeholder="Descripción del permiso"></textarea>

            <label for="fechahorasalida">Fecha y hora de salida</label>
            <input type="datetime-local" id="fechahorasalida" required>

            <label for="fechahoraretorno">Fecha y hora de retorno</label>
            <input type="datetime-local" id="fechahoraretorno" required>

            <label for="idautorizapermiso">ID de autoriza permiso</label>
            <input type="number" id="idautorizapermiso" min="1">

            <label for="idapoderadopermiso">ID de apoderado</label>
            <input type="number" id="idapoderadopermiso" min="1">

            <button type="submit">Crear permiso</button>
        </form>
    </div>

    <div class="card">
        <h2>Lista de permisos de alumnos</h2>
        <table id="permisosTable">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Alumno</th>
                    <th>Matrícula</th>
                    <th>Motivo</th>
                    <th>Salida</th>
                    <th>Retorno</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>

    <script>
        const permisoForm = document.getElementById('permisoForm');
        const permisosTableBody = document.querySelector('#permisosTable tbody');

        function formatDateTime(value) {
            if (!value) return '';
            const date = new Date(value);
            return date.toLocaleString('es-PE', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
        }

        async function loadPermisos() {
            try {
                const response = await fetch('permiso.php?action=list');
                const result = await response.json();
                if (!result.success) {
                    console.error(result.message || 'Error al cargar permisos');
                    return [];
                }
                return result.permisos || [];
            } catch (error) {
                console.error('Error:', error);
                return [];
            }
        }

        function renderTable() {
            loadPermisos().then(permisos => {
                permisosTableBody.innerHTML = '';
                
                if (permisos.length === 0) {
                    permisosTableBody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:#475569;">No hay permisos registrados.</td></tr>';
                    return;
                }

                permisos.forEach(permiso => {
                    const statusClass = permiso.estado === 'pendiente' ? 'status-pendiente' : 'status-aprobado';
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${permiso.idpermiso}</td>
                        <td>${permiso.idalumno}</td>
                        <td>${permiso.idmatricula}</td>
                        <td>${permiso.motivo || permiso.descripcion || ''}</td>
                        <td>${formatDateTime(permiso.fechahorasalida)}</td>
                        <td>${formatDateTime(permiso.fechahoraretorno)}</td>
                        <td><span class="${statusClass}">${permiso.estado}</span></td>
                        <td>
                            ${permiso.estado === 'pendiente' ? `<button class="small-button approve" onclick="approvePermiso(${permiso.idpermiso})">Aprobar</button>` : ''}
                            <button class="small-button delete" onclick="deletePermiso(${permiso.idpermiso})">Eliminar</button>
                        </td>
                    `;
                    permisosTableBody.appendChild(row);
                });
            });
        }

        async function approvePermiso(idpermiso) {
            try {
                const response = await fetch('permiso.php?action=approve', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ idpermiso })
                });
                const result = await response.json();
                if (result.success) {
                    alert('Permiso aprobado exitosamente');
                    renderTable();
                } else {
                    alert(result.message || 'Error al aprobar permiso');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al aprobar permiso');
            }
        }

        async function deletePermiso(idpermiso) {
            if (!confirm('¿Está seguro de eliminar este permiso?')) return;
            
            try {
                const response = await fetch('permiso.php?action=delete', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ idpermiso })
                });
                const result = await response.json();
                if (result.success) {
                    alert('Permiso eliminado exitosamente');
                    renderTable();
                } else {
                    alert(result.message || 'Error al eliminar permiso');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al eliminar permiso');
            }
        }

        permisoForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            try {
                const input = {
                    idalumno: document.getElementById('idalumno').value,
                    idmatricula: document.getElementById('idmatricula').value,
                    motivo: document.getElementById('motivo').value,
                    descripcion: document.getElementById('descripcion').value,
                    fechahorasalida: document.getElementById('fechahorasalida').value,
                    fechahoraretorno: document.getElementById('fechahoraretorno').value,
                    idautorizapermiso: document.getElementById('idautorizapermiso').value || null,
                    idapoderadopermiso: document.getElementById('idapoderadopermiso').value || null
                };

                const response = await fetch('permiso.php?action=create', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(input)
                });
                
                const result = await response.json();
                if (result.success) {
                    alert('Permiso de alumno creado exitosamente');
                    permisoForm.reset();
                    renderTable();
                } else {
                    alert(result.message || 'Error al crear permiso');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al crear permiso');
            }
        });

        window.addEventListener('load', renderTable);
    </script>
</body>
</html>
            const data = {
                idalumno: Number(document.getElementById('idalumno').value),
                idmatricula: Number(document.getElementById('idmatricula').value),
                motivo: document.getElementById('motivo').value.trim(),
                descripcion: document.getElementById('descripcion').value.trim(),
                fechahorasalida: document.getElementById('fechahorasalida').value,
                fechahoraretorno: document.getElementById('fechahoraretorno').value,
                idautorizapermiso: Number(document.getElementById('idautorizapermiso').value) || null,
                idapoderadopermiso: Number(document.getElementById('idapoderadopermiso').value) || null
            };
            const response = await fetch('permiso.php?action=create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if (!result.success) {
                alert(result.message || 'Error al crear permiso');
                return;
            }
            permisoForm.reset();
            await refreshPermisos();
        });

        refreshPermisos();
    </script>
</body>
</html>
