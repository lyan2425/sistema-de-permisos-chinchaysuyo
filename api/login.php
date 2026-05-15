<?php
/**
 * API de Autenticación
 * PermisosApp Chinchaysuyo
 */

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// Routing según método y acción
switch ($method) {
    case 'POST':
        handlePost($action);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Método no permitido']);
}

// =============================================
// POST - Login
// =============================================
function handlePost($action) {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($action === 'login') {
        $usuario = $input['usuario'] ?? '';
        $password = $input['password'] ?? '';
        
        if (empty($usuario) || empty($password)) {
            http_response_code(400);
            echo json_encode(['error' => 'Usuario y contraseña requeridos']);
            return;
        }
        
        // Buscar usuario
        $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE usuario = ?");
        $stmt->execute([$usuario]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password'])) {
            // Generar token simple (en producción usar JWT)
            $token = bin2hex(random_bytes(32));
            
            echo json_encode([
                'success' => true,
                'token' => $token,
                'usuario' => $user['usuario'],
                'rol' => $user['rol']
            ]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Credenciales inválidas']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Acción no válida']);
    }
}