<?php
// pengurus/detail.php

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
    echo json_encode(["error" => "ID pengurus tidak diberikan"]);
    exit;
}

if ($method === 'GET') {
    $stmt = $db->prepare("SELECT * FROM pengurus WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $data = $stmt->fetch();
    if ($data) {
        echo json_encode(["data" => $data]);
    } else {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
    }
} elseif ($method === 'POST') {
    $user = validateJWT();
    $isUpdate = isset($_POST['_method']) && strtoupper($_POST['_method']) === 'PUT';
    if (!$isUpdate) {
        http_response_code(405);
        echo json_encode(["error" => "Method POST hanya untuk upload (gunakan _method=PUT di body)"]);
        exit;
    }
    
    $stmt = $db->prepare("SELECT * FROM pengurus WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }

    $nama = $_POST['nama'] ?? $existing['nama'];
    $jabatan = $_POST['jabatan'] ?? $existing['jabatan'];
    $periode = $_POST['periode'] ?? $existing['periode'];
    $deskripsi = $_POST['deskripsi'] ?? $existing['deskripsi'];
    $image_url = $existing['image_url'];
    
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);
        
        $fileExt = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
        
        if (in_array($fileExt, $allowedExts)) {
            $newFileName = uniqid('pengurus_') . '.' . $fileExt;
            $destPath = $uploadDir . $newFileName;
            
            if (move_uploaded_file($_FILES['image']['tmp_name'], $destPath)) {
                $image_url = '/uploads/' . $newFileName;
                if ($existing['image_url']) {
                    $oldPath = __DIR__ . '/..' . $existing['image_url'];
                    if (file_exists($oldPath)) unlink($oldPath);
                }
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Format file tidak didukung"]);
            exit;
        }
    }

    try {
        $stmt = $db->prepare("UPDATE pengurus SET nama=?, jabatan=?, periode=?, deskripsi=?, image_url=? WHERE id=?");
        $stmt->execute([$nama, $jabatan, $periode, $deskripsi, $image_url, $id]);
        echo json_encode(["message" => "Data berhasil diupdate"]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal mengupdate data"]);
    }
} elseif ($method === 'DELETE') {
    $user = validateJWT();
    $stmt = $db->prepare("SELECT image_url FROM pengurus WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }
    
    if ($existing['image_url']) {
        $oldPath = __DIR__ . '/..' . $existing['image_url'];
        if (file_exists($oldPath)) unlink($oldPath);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM pengurus WHERE id=?");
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
