<?php
require 'db.php';
header('Content-Type: application/json; charset=UTF-8');

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? $_POST['action'] ?? null;

function sendJson($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    if ($method === 'GET' && $action === 'list') {
        $stmt = $pdo->query('SELECT idpermiso, idalumno, idmatricula, idmotivo, descripcion, fechahorasalida, fechahoraretorno, estado, idautorizapermiso, idapoderadopermiso FROM permisos ORDER BY idpermiso DESC');
        $permisos = $stmt->fetchAll();
        sendJson(['success' => true, 'permisos' => $permisos]);
    }

    if ($method === 'POST' && $action === 'create') {
        $input = json_decode(file_get_contents('php://input'), true);
        $idalumno = isset($input['idalumno']) ? intval($input['idalumno']) : null;
        $idmatricula = isset($input['idmatricula']) ? intval($input['idmatricula']) : null;
        $motivo = trim($input['motivo'] ?? '');
        $descripcion = trim($input['descripcion'] ?? '');
        $fechahorasalida = trim($input['fechahorasalida'] ?? '');
        $fechahoraretorno = trim($input['fechahoraretorno'] ?? '');
        $idautorizapermiso = isset($input['idautorizapermiso']) ? intval($input['idautorizapermiso']) : null;
        $idapoderadopermiso = isset($input['idapoderadopermiso']) ? intval($input['idapoderadopermiso']) : null;

        if (!$idalumno || !$idmatricula || !$motivo || !$fechahorasalida || !$fechahoraretorno) {
            sendJson(['success' => false, 'message' => 'Faltan datos obligatorios.'], 400);
        }

        $stmt = $pdo->prepare('INSERT INTO permisos (idalumno, idmatricula, idmotivo, motivo, descripcion, fechahorasalida, fechahoraretorno, idautorizapermiso, idapoderadopermiso, estado) VALUES (:idalumno, :idmatricula, NULL, :motivo, :descripcion, :fechahorasalida, :fechahoraretorno, :idautorizapermiso, :idapoderadopermiso, :estado)');
        $stmt->execute([
            ':idalumno' => $idalumno,
            ':idmatricula' => $idmatricula,
            ':motivo' => $motivo,
            ':descripcion' => $descripcion,
            ':fechahorasalida' => $fechahorasalida,
            ':fechahoraretorno' => $fechahoraretorno,
            ':idautorizapermiso' => $idautorizapermiso ?: null,
            ':idapoderadopermiso' => $idapoderadopermiso ?: null,
            ':estado' => 'pendiente'
        ]);

        $idpermiso = $pdo->lastInsertId();
        sendJson(['success' => true, 'message' => 'Permiso de alumno creado.', 'idpermiso' => $idpermiso]);
    }

    if ($method === 'POST' && $action === 'approve') {
        $input = json_decode(file_get_contents('php://input'), true);
        $idpermiso = isset($input['idpermiso']) ? intval($input['idpermiso']) : null;
        if (!$idpermiso) {
            sendJson(['success' => false, 'message' => 'ID de permiso inválido.'], 400);
        }
        $stmt = $pdo->prepare('UPDATE permisos SET estado = :estado WHERE idpermiso = :idpermiso');
        $stmt->execute([':estado' => 'aprobado', ':idpermiso' => $idpermiso]);
        sendJson(['success' => true, 'message' => 'Permiso aprobado.']);
    }

    if ($method === 'POST' && $action === 'delete') {
        $input = json_decode(file_get_contents('php://input'), true);
        $idpermiso = isset($input['idpermiso']) ? intval($input['idpermiso']) : null;
        if (!$idpermiso) {
            sendJson(['success' => false, 'message' => 'ID de permiso inválido.'], 400);
        }
        $stmt = $pdo->prepare('DELETE FROM permisos WHERE idpermiso = :idpermiso');
        $stmt->execute([':idpermiso' => $idpermiso]);
        sendJson(['success' => true, 'message' => 'Permiso eliminado.']);
    }

    sendJson(['success' => false, 'message' => 'Acción no válida.'], 400);
} catch (Exception $e) {
    sendJson(['success' => false, 'message' => 'Error del servidor.', 'error' => $e->getMessage()], 500);
}
