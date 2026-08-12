<?php
// sejarah/index.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getConnection();

if ($method === 'GET') {
    try {
        $stmt = $db->query("SELECT * FROM sejarah ORDER BY tahun ASC, created_at ASC");
        $sejarah = $stmt->fetchAll();
        echo json_encode(["data" => $sejarah]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Database error"]);
    }
} elseif ($method === 'POST') {
    $user = validateJWT();
    
    // PHP native get JSON body or POST form data
    $inputJSON = file_get_contents('php://input');
    $input = json_decode($inputJSON, true);
    
    $tahun = $_POST['tahun'] ?? $input['tahun'] ?? '';
    $judul = $_POST['judul'] ?? $input['judul'] ?? '';
    $deskripsi = $_POST['deskripsi'] ?? $input['deskripsi'] ?? '';
    $icon = $_POST['icon'] ?? $input['icon'] ?? '📜';
    
    if (empty($tahun) || empty($judul)) {
        http_response_code(400);
        echo json_encode(["error" => "Tahun dan Judul wajib diisi"]);
        exit;
    }

    try {
        $stmt = $db->prepare("INSERT INTO sejarah (tahun, judul, deskripsi, icon) VALUES (?, ?, ?, ?)");
        $stmt->execute([$tahun, $judul, $deskripsi, $icon]);
        http_response_code(201);
        echo json_encode(["message" => "Sejarah berhasil ditambahkan", "id" => $db->lastInsertId()]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal menyimpan data"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}
