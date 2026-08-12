# 🥋 Paksi Medal Cahaya Siliwangi - Web Profile & Award Management

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

Website profil resmi untuk perguruan pencak silat **Paksi Medal Cahaya Siliwangi**. Sistem ini dirancang **responsif (mendukung penuh Desktop & Mobile)** untuk menampilkan informasi perguruan kepada publik secara elegan, serta dilengkapi dengan **Admin Panel** terproteksi untuk mengelola (CRUD) data medali, prestasi, dan penghargaan.

</div>

---

## 📑 Daftar Isi
- [✨ Fitur Utama](#-fitur-utama)
- [🛠️ Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [🗄️ Skema Database (MySQL)](#️-skema-database-mysql)
- [📡 Desain API Endpoints](#-desain-api-endpoints)

---

## ✨ Fitur Utama

### 🌐 Halaman Publik (Public Facing)
Sistem antarmuka yang dirancang dengan pendekatan *Mobile-First*, memastikan tampilan rapi dan proporsional di perangkat Mobile, Tablet, maupun Desktop.

- 🏠 **Beranda (Home):** Menyajikan informasi singkat, visi, dan misi perguruan.
- 📖 **Tentang Kami (About):** Memuat sejarah, filosofi, dan struktur organisasi Paksi Medal Cahaya Siliwangi.
- 🏆 **Galeri Prestasi:** Etalase interaktif medali dan penghargaan yang telah diraih oleh atlet/siswa.
- 📞 **Kontak (Contact):** Informasi lokasi tempat latihan (integrasi Google Maps) dan narahubung.

### 🔒 Panel Admin (Protected Route)
Sistem manajemen konten (CMS) internal dengan tingkat keamanan yang terjamin.

- 🔑 **Autentikasi (Login):** Sistem login khusus pengurus/admin menggunakan enkripsi JWT (*JSON Web Token*).
- 📊 **Dashboard Prestasi:** Halaman pusat manajemen data penghargaan dengan antarmuka yang intuitif.
- ⚙️ **CRUD Medali & Penghargaan:**
  - `Create`: Menambahkan data medali baru (Nama kejuaraan, kategori, peraih, foto dokumentasi).
  - `Read`: Melihat, memfilter, dan mencari daftar seluruh penghargaan.
  - `Update`: Memperbarui informasi penghargaan yang sudah ada.
  - `Delete`: Menghapus data penghargaan yang tidak lagi relevan.

---

## 🛠️ Teknologi yang Digunakan

Arsitektur aplikasi dibangun dengan *stack* teknologi modern untuk menjamin performa tinggi dan kemudahan pemeliharaan:

| Bagian | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Frontend** | React.js (Vite) | Framework UI yang super cepat dan reaktif |
| **Styling** | Tailwind CSS | *Utility-first* CSS untuk jaminan desain responsif (*Mobile-first*) |
| **Routing** | React Router DOM | Navigasi halaman mulus tanpa *reload* (*Single Page Application*) |
| **Backend** | PHP (Laravel / Native) | API *Service* utama yang sangat didukung oleh web hosting cPanel murah |
| **Database** | MySQL | *Relational Database Management System* (RDBMS) handal |
| **Security** | JWT & Bcrypt | Keamanan autentikasi token dan enkripsi password |
| **HTTP Client** | Axios | Pengelolaan *request* data dari Frontend ke Backend secara efisien |

---

## 🗄️ Skema Database (MySQL)

Sistem ini membutuhkan minimal dua tabel utama dengan relasi struktural yang jelas:

### 1. Tabel `users` (Manajemen Akun Admin)
| Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | INT | `PK`, `AI` | *Primary Key*, *Auto Increment* |
| `username` | VARCHAR(50) | `UNIQUE` | Username unik untuk akses admin |
| `password` | VARCHAR(255)| | *Hashed password* menggunakan Bcrypt |
| `created_at` | TIMESTAMP | | Waktu pembuatan akun (Otomatis) |

### 2. Tabel `awards` (Manajemen Data Penghargaan)
| Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | INT | `PK`, `AI` | *Primary Key*, *Auto Increment* |
| `title` | VARCHAR(150) | | Nama kejuaraan / turnamen |
| `recipient` | VARCHAR(100) | | Nama peraih medali / atlet |
| `category` | ENUM | | Kategori (Contoh: Emas, Perak, Perunggu) |
| `date_won` | DATE | | Tanggal perolehan medali |
| `image_url` | VARCHAR(255) | `NULLABLE`| URL atau *path* foto dokumentasi medali |
| `description`| TEXT | `NULLABLE`| Deskripsi atau catatan tambahan tentang kejuaraan |
| `created_at` | TIMESTAMP | | Waktu data ditambahkan (Otomatis) |
| `updated_at` | TIMESTAMP | | Waktu data terakhir diperbarui (Otomatis) |

---

## 📡 Desain API Endpoints

Spesifikasi arsitektur REST API yang digunakan untuk menjembatani komunikasi data:

| Method | Endpoint | Fungsi | Akses Otorisasi |
| :---: | :--- | :--- | :---: |
| `POST` | `/api/auth/login` | Autentikasi admin & generate JWT token | 🟢 Publik |
| `GET` | `/api/awards` | Mengambil seluruh data penghargaan | 🟢 Publik |
| `GET` | `/api/awards/:id` | Mengambil detail spesifik satu penghargaan | 🟢 Publik |
| `POST` | `/api/awards` | Menambahkan data penghargaan baru | 🔴 Admin (JWT) |
| `PUT` | `/api/awards/:id` | Memperbarui data penghargaan yang ada | 🔴 Admin (JWT) |
| `DELETE`| `/api/awards/:id` | Menghapus data penghargaan | 🔴 Admin (JWT) |

<br>
<div align="center">
  <i>Dirancang dengan ❤️ untuk kemajuan Pencak Silat Indonesia</i>
</div>
