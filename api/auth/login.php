<?php
// auth/login.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

// Ambil input JSON dari request body
$input = json_decode(file_get_contents("php://input"), true);
$username = $input['username'] ?? '';
$password = $input['password'] ?? '';

if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode(["error" => "Username dan Password harus diisi"]);
    exit;
}

$db = getConnection();

$stmt = $db->prepare("SELECT id, username, password FROM users WHERE username = ? LIMIT 1");
$stmt->execute([$username]);
$user = $stmt->fetch();

if ($user && password_verify($password, $user['password'])) {
    // Generate Token
    $token = generateJWT($user['id'], $user['username']);
    
    echo json_encode([
        "message" => "Login berhasil",
        "token" => $token,
        "user" => [
            "id" => $user['id'],
            "username" => $user['username']
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode(["error" => "Username atau password salah"]);
}
