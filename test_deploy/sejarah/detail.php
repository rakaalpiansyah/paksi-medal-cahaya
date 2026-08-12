<?php
// sejarah/detail.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getConnection();

$id = $_GET['id'] ?? null;
if (!$id) {
    http_response_code(400);
    echo json_encode(["error" => "ID sejarah tidak diberikan"]);
    exit;
}

if ($method === 'GET') {
    $stmt = $db->prepare("SELECT * FROM sejarah WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $data = $stmt->fetch();
    if ($data) {
        echo json_encode(["data" => $data]);
    } else {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
    }
} elseif ($method === 'PUT') {
    $user = validateJWT();
    
    $inputJSON = file_get_contents('php://input');
    $input = json_decode($inputJSON, true);
    
    $stmt = $db->prepare("SELECT * FROM sejarah WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }

    $tahun = $input['tahun'] ?? $existing['tahun'];
    $judul = $input['judul'] ?? $existing['judul'];
    $deskripsi = $input['deskripsi'] ?? $existing['deskripsi'];
    $icon = $input['icon'] ?? $existing['icon'];

    try {
        $stmt = $db->prepare("UPDATE sejarah SET tahun=?, judul=?, deskripsi=?, icon=? WHERE id=?");
        $stmt->execute([$tahun, $judul, $deskripsi, $icon, $id]);
        echo json_encode(["message" => "Data berhasil diupdate"]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal mengupdate data"]);
    }
} elseif ($method === 'DELETE') {
    $user = validateJWT();
    
    $stmt = $db->prepare("SELECT id FROM sejarah WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    if (!$stmt->fetch()) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM sejarah WHERE id=?");
        $stmt->execute([$id]);
        echo json_encode(["message" => "Data berhasil dihapus"]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal menghapus data"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}
