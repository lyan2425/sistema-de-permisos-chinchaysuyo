<?php
/**
 * API de Alumnos - CRUD completo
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
// GET - Obtener alumnos
// =============================================
function handleGet($action) {
    global $pdo;
    
    if ($action === 'buscar') {
        // Buscar alumno por DNI
        $dni = $_GET['dni'] ?? '';
        $stmt = $pdo->prepare("SELECT * FROM alumnos WHERE dni = ?");
        $stmt->execute([$dni]);
        $result = $stmt->fetch();
        if ($result) {
            echo json_encode($result);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Alumno no encontrado']);
        }
    } elseif ($action === 'autocompletar') {
        // Búsqueda para autocompletar
        $q = $_GET['q'] ?? '';
        $stmt = $pdo->prepare("
            SELECT dni, ape, nom, grado, sec 
            FROM alumnos 
            WHERE ape LIKE ? OR nom LIKE ? OR dni LIKE ?
            LIMIT 10
        ");
        $search = "%$q%";
        $stmt->execute([$search, $search, $search]);
        echo json_encode($stmt->fetchAll());
    } else {
        // Todos los alumnos
        $stmt = $pdo->query("SELECT * FROM alumnos ORDER BY ape, nom");
        echo json_encode($stmt->fetchAll());
    }
}

// =============================================
// POST - Crear nuevo alumno
// =============================================
function handlePost($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'crear') {
        // Verificar si el DNI ya existe
        $check = $pdo->prepare("SELECT id FROM alumnos WHERE dni = ?");
        $check->execute([$input['dni'] ?? '']);
        if ($check->fetch()) {
            http_response_code(400);
            echo json_encode(['error' => 'El DNI ya está registrado']);
            return;
        }
        
        $stmt = $pdo->prepare("
            INSERT INTO alumnos (dni, ape, nom, grado, sec)
            VALUES (?, ?, ?, ?, ?)
        ");
        
        $result = $stmt->execute([
            $input['dni'] ?? '',
            $input['ape'] ?? '',
            $input['nom'] ?? '',
            $input['grado'] ?? '',
            $input['sec'] ?? ''
        ]);
        
        if ($result) {
            echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al crear alumno']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Acción no válida']);
    }
}

// =============================================
// PUT - Actualizar alumno
// =============================================
function handlePut($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'actualizar' && isset($input['dni'])) {
        $stmt = $pdo->prepare("
            UPDATE alumnos SET ape = ?, nom = ?, grado = ?, sec = ?
            WHERE dni = ?
        ");
        
        $result = $stmt->execute([
            $input['ape'] ?? '',
            $input['nom'] ?? '',
            $input['grado'] ?? '',
            $input['sec'] ?? '',
            $input['dni']
        ]);
        
        if ($result) {
            echo json_encode(['success' => true, 'message' => 'Alumno actualizado']);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al actualizar alumno']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Datos inválidos']);
    }
}

// =============================================
// DELETE - Eliminar alumno
// =============================================
function handleDelete($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'eliminar' && isset($input['dni'])) {
        $stmt = $pdo->prepare("DELETE FROM alumnos WHERE dni = ?");
        $result = $stmt->execute([$input['dni']]);
        
        if ($result) {
            echo json_encode(['success' => true, 'message' => 'Alumno eliminado']);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Error al eliminar alumno']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'DNI no proporcionado']);
    }
}