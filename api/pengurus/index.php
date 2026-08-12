<?php
// pengurus/index.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getConnection();

if ($method === 'GET') {
    try {
        $stmt = $db->query("SELECT * FROM pengurus ORDER BY created_at ASC");
        $pengurus = $stmt->fetchAll();
        echo json_encode(["data" => $pengurus]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Database error"]);
    }
} elseif ($method === 'POST') {
    $user = validateJWT();
    
    $nama = $_POST['nama'] ?? '';
    $jabatan = $_POST['jabatan'] ?? '';
    $periode = $_POST['periode'] ?? '';
    $deskripsi = $_POST['deskripsi'] ?? '';
    
    if (empty($nama) || empty($jabatan)) {
        http_response_code(400);
        echo json_encode(["error" => "Nama dan Jabatan wajib diisi"]);
        exit;
    }

    $image_url = null;
    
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
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Format file tidak didukung"]);
            exit;
        }
    }

    try {
        $stmt = $db->prepare("INSERT INTO pengurus (nama, jabatan, periode, deskripsi, image_url) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$nama, $jabatan, $periode, $deskripsi, $image_url]);
        http_response_code(201);
        echo json_encode(["message" => "Pengurus berhasil ditambahkan", "id" => $db->lastInsertId()]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal menyimpan data"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}
