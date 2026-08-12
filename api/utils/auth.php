<?php
// utils/auth.php

require_once __DIR__ . '/../vendor/autoload.php';
use \Firebase\JWT\JWT;
use \Firebase\JWT\Key;

// Secret key untuk sign JWT. (Sebaiknya gunakan env variable di production)
define('JWT_SECRET', 'paksi-medal-super-secret-key-2026');
define('JWT_ALGO', 'HS256');

function generateJWT($userId, $username) {
    $issuedAt = time();
    $expirationTime = $issuedAt + (60 * 60 * 24);  // Valid 24 jam
    
    $payload = [
        'iat' => $issuedAt,
        'exp' => $expirationTime,
        'data' => [
            'id' => $userId,
            'username' => $username
        ]
    ];
    
    return JWT::encode($payload, JWT_SECRET, JWT_ALGO);
}

function validateJWT() {
    $authHeader = '';
    if (function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        $authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    }
    
    // Support untuk Nginx/FastCGI jika apache_request_headers tidak jalan
    if (empty($authHeader) && isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
    }

    if (!$authHeader || !preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
        http_response_code(401);
        echo json_encode(["error" => "Token tidak ditemukan"]);
        exit;
    }
    
    $jwt = $matches[1];
    
    try {
        $decoded = JWT::decode($jwt, new Key(JWT_SECRET, JWT_ALGO));
        return $decoded->data;
    } catch (Exception $e) {
        http_response_code(401);
        echo json_encode(["error" => "Token tidak valid atau kadaluarsa"]);
        exit;
    }
}
