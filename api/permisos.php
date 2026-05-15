<?php
/**
 * API de Permisos - CRUD completo
 * PermisosApp Chinchaysuyo
 */

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// Routing según método y acción
switch ($method) {
    case 'GET':
        handleGet($action);
        break;
    case 'POST':
        handlePost($action);
        break;
    case 'PUT':
        handlePut($action);
        break;
    case 'DELETE':
        handleDelete($action);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Método no permitido']);
}

// =============================================
// GET - Obtener permisos
// =============================================
function handleGet($action) {
    global $pdo;
    
    if ($action === 'hoy') {
        // Permisos de hoy
        $stmt = $pdo->prepare("SELECT * FROM permisos WHERE fecha = CURDATE() ORDER BY hora DESC");
        $stmt->execute();
        echo json_encode($stmt->fetchAll());
    } elseif ($action === 'estadisticas') {
        // Estadísticas para dashboard
        $stmt = $pdo->query("
            SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN estado = 'Pendiente' THEN 1 ELSE 0 END) as pendientes,
                SUM(CASE WHEN estado = 'Aprobado' THEN 1 ELSE 0 END) as aprobados,
                SUM(CASE WHEN estado = 'Denegado' THEN 1 ELSE 0 END) as denegados,
                SUM(CASE WHEN fecha = CURDATE() THEN 1 ELSE 0 END) as hoy
            FROM permisos
        ");
        echo json_encode($stmt->fetch());
    } elseif ($action === 'by-id') {
        // Obtener un permiso por ID
        $id = $_GET['id'] ?? 0;
        $stmt = $pdo->prepare("SELECT * FROM permisos WHERE id = ?");
        $stmt->execute([$id]);
        $result = $stmt->fetch();
        if ($result) {
            echo json_encode($result);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Permiso no encontrado']);
        }
    } else {
        // Todos los permisos
        $stmt = $pdo->query("SELECT * FROM permisos ORDER BY id DESC");
        echo json_encode($stmt->fetchAll());
    }
}

// =============================================
// POST - Crear nuevo permiso
// =============================================
function handlePost($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'crear') {
        $stmt = $pdo->prepare("
            INSERT INTO permisos (dni, ape, nom, grado, sec, motivo, fecha, prof, estado, descripcion, hora)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $result = $stmt->execute([
            $input['dni'] ?? '',
            $input['ape'] ?? '',
            $input['nom'] ?? '',
            $input['grado'] ?? '',
            $input['sec'] ?? '',
            $input['motivo'] ?? '',
            $input['fecha'] ?? date('Y-m-d'),
            $input['prof'] ?? '',
            $input['estado'] ?? 'Pendiente',
            $input['desc'] ?? '',
            $input['hora'] ?? date('H:i')
        ]);
        
        if ($result) {
            echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al crear permiso']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Acción no válida']);
    }
}

// =============================================
// PUT - Actualizar permiso (incluye editar)
// =============================================
function handlePut($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'actualizar' && isset($input['id'])) {
        $stmt = $pdo->prepare("
            UPDATE permisos SET 
                dni = ?, ape = ?, nom = ?, grado = ?, sec = ?,
                motivo = ?, fecha = ?, prof = ?, estado = ?, descripcion = ?, hora = ?
            WHERE id = ?
        ");
        
        $result = $stmt->execute([
            $input['dni'] ?? '',
            $input['ape'] ?? '',
            $input['nom'] ?? '',
            $input['grado'] ?? '',
            $input['sec'] ?? '',
            $input['motivo'] ?? '',
            $input['fecha'] ?? '',
            $input['prof'] ?? '',
            $input['estado'] ?? 'Pendiente',
            $input['desc'] ?? '',
            $input['hora'] ?? '',
            $input['id']
        ]);
        
        if ($result) {
            echo json_encode(['success' => true, 'message' => 'Permiso actualizado correctamente']);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al actualizar permiso']);
        }
    } elseif ($action === 'estado' && isset($input['id'])) {
        // Actualizar solo el estado (aprobar/denegar)
        $stmt = $pdo->prepare("UPDATE permisos SET estado = ? WHERE id = ?");
        $result = $stmt->execute([$input['estado'], $input['id']]);
        
        if ($result) {
            echo json_encode(['success' => true, 'message' => 'Estado actualizado']);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al actualizar estado']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Datos inválidos']);
    }
}

// =============================================
// DELETE - Eliminar permiso
// =============================================
function handleDelete($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'eliminar' && isset($input['id'])) {
        $stmt = $pdo->prepare("DELETE FROM permisos WHERE id = ?");
        $result = $stmt->execute([$input['id']]);
        
        if ($result) {
            echo json_encode(['success' => true, 'message' => 'Permiso eliminado']);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al eliminar permiso']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'ID no proporcionado']);
    }
}