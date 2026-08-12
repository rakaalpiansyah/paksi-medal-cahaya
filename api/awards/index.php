<?php
// awards/index.php

require_once __DIR__ . '/../utils/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/auth.php';

setCorsHeaders();
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getConnection();

if ($method === 'GET') {
    // PUBLIC: Ambil semua data
    try {
        $stmt = $db->query("SELECT * FROM awards ORDER BY date_won DESC, created_at DESC");
        $awards = $stmt->fetchAll();
        echo json_encode(["data" => $awards]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Database error"]);
    }
} elseif ($method === 'POST') {
    // PROTECTED: Tambah data baru (dengan upload file)
    $user = validateJWT(); // Akan exit jika token tidak valid
    
    $title = $_POST['title'] ?? '';
    $recipient = $_POST['recipient'] ?? '';
    $category = $_POST['category'] ?? '';
    $date_won = $_POST['date_won'] ?? '';
    $description = $_POST['description'] ?? '';
    
    if (empty($title) || empty($recipient) || empty($category) || empty($date_won)) {
        http_response_code(400);
        echo json_encode(["error" => "Semua field wajib diisi kecuali deskripsi dan foto"]);
        exit;
    }

    $image_url = null;
    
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
                // Simpan path relatif ke DB agar mudah dibaca di frontend
                $image_url = '/uploads/' . $newFileName;
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Format file tidak didukung. Gunakan JPG, PNG, atau WEBP."]);
            exit;
        }
    }

    try {
        $stmt = $db->prepare("INSERT INTO awards (title, recipient, category, date_won, image_url, description) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $recipient, $category, $date_won, $image_url, $description]);
        
        http_response_code(201);
        echo json_encode(["message" => "Penghargaan berhasil ditambahkan", "id" => $db->lastInsertId()]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Gagal menyimpan data"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}
