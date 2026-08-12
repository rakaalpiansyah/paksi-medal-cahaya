<?php
// utils/cors.php

function setCorsHeaders() {
    // Mengizinkan semua origin untuk development, ubah spesifik origin saat production
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
    
    // Jika request berupa OPTIONS (preflight), langsung kembalikan status 200
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}
