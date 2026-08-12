<?php
// awards/detail.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getConnection();

// Deteksi ID dari query string (contoh: detail.php?id=1)
$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(["error" => "ID penghargaan tidak diberikan"]);
    exit;
}

if ($method === 'GET') {
    // PUBLIC: Ambil detail 1 penghargaan
    $stmt = $db->prepare("SELECT * FROM awards WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $award = $stmt->fetch();
    
    if ($award) {
        echo json_encode(["data" => $award]);
    } else {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
    }
} elseif ($method === 'POST') {
    // PROTECTED: Update data (Menggunakan POST karena upload file (multipart/form-data) susah via PUT di PHP Native)
    $user = validateJWT();
    
    // Cek keberadaan parameter _method=PUT dari frontend (optional convention)
    $isUpdate = isset($_POST['_method']) && strtoupper($_POST['_method']) === 'PUT';
    if (!$isUpdate) {
        http_response_code(405);
        echo json_encode(["error" => "Method POST hanya untuk upload (gunakan _method=PUT di body)"]);
        exit;
    }
    
    // Ambil data existing
    $stmt = $db->prepare("SELECT * FROM awards WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }

    $title = $_POST['title'] ?? $existing['title'];
    $recipient = $_POST['recipient'] ?? $existing['recipient'];
    $category = $_POST['category'] ?? $existing['category'];
    $date_won = $_POST['date_won'] ?? $existing['date_won'];
    $description = $_POST['description'] ?? $existing['description'];
    
    $image_url = $existing['image_url']; // default ke foto lama
    
    // Handle File Upload
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        
        $fileExt = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $allowedExts = ['jpg', 'jpeg', 'png', 'webp'];
        
        if (in_array($fileExt, $allowedExts)) {
            $newFileName = uniqid('award_') . '.' . $fileExt;
            $destPath = $uploadDir . $newFileName;
            
            if (move_uploaded_file($_FILES['image']['tmp_name'], $destPath)) {
                $image_url = '/uploads/' . $newFileName;
                
                // Hapus foto lama jika ada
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
        $stmt = $db->prepare("UPDATE awards SET title=?, recipient=?, category=?, date_won=?, image_url=?, description=? WHERE id=?");
        $stmt->execute([$title, $recipient, $category, $date_won, $image_url, $description, $id]);
        
        echo json_encode(["message" => "Data berhasil diupdate"]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal mengupdate data"]);
    }
} elseif ($method === 'DELETE') {
    // PROTECTED: Delete data
    $user = validateJWT();
    
    $stmt = $db->prepare("SELECT image_url FROM awards WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    
    if (!$existing) {
        http_response_code(404);
        echo json_encode(["error" => "Data tidak ditemukan"]);
        exit;
    }
    
    // Hapus file foto
    if ($existing['image_url']) {
        $oldPath = __DIR__ . '/..' . $existing['image_url'];
        if (file_exists($oldPath)) unlink($oldPath);
    }
    
    try {
        $stmt = $db->prepare("DELETE FROM awards WHERE id=?");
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
