# UTS PAW2 — Frontend React + Backend JWT

Paket ini menggabungkan tiga bagian tugas dalam **satu aplikasi frontend React**:

- Kuis 2: Vite, konfigurasi environment, routing React, dan konsumsi data API.
- Kuis 3: form register dan form produk dengan validasi client-side serta nested state.
- Tugas 4: Axios, login JWT, penyimpanan/pengiriman token, halaman yang wajib login, CRUD produk, dan hapus khusus admin.

NPM `2428240087` ditampilkan di pojok kanan atas seluruh halaman, termasuk Login dan Register, agar terlihat pada screenshot browser.

## Isi paket

- `2428240087-frontend/` — proyek React + Vite yang dapat dijadikan repository GitHub `[NPM]-frontend`.
- `backend-uts-jwt/` — salinan backend Express/Mongoose dari ZIP yang diberikan, dengan tambahan autentikasi JWT dan role admin agar persyaratan Tugas 4 dapat dijalankan.

## 1. Jalankan backend

Buka terminal di folder `backend-uts-jwt`.

```bash
# Windows PowerShell
Copy-Item .env.example .env

npm install
```

Edit `.env` dan atur minimal:

```env
PORT=3000
DB_URI=mongodb+srv://ariefgunawans4a_db_user:<db_password>@cluster0.i9sszu2.mongodb.net/paw2?authSource=admin
JWT_SECRET=buat-string-acak-panjang-minimal-32-karakter
JWT_EXPIRES_IN=1d
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ganti-dengan-password-admin-yang-kuat
ADMIN_NAME=Administrator
CORS_ORIGIN=http://localhost:5173
```

Ganti `<db_password>` dengan password Database User Atlas. Jika password berisi karakter khusus, URL-encode password tersebut. Pastikan IP server diizinkan pada Network Access Atlas dan Database User memiliki akses ke database `paw2`. Jangan menyimpan URI yang berisi password pada frontend atau mengunggahnya ke GitHub. Jangan menggunakan nilai contoh `JWT_SECRET` atau password contoh untuk deployment.

Buat akun admin dari nilai `ADMIN_EMAIL` dan `ADMIN_PASSWORD`:

```bash
npm run create:admin
```

Kemudian jalankan backend:

```bash
npm run dev
```

Backend berjalan pada `http://localhost:3000`. Endpoint `/` menampilkan informasi API dalam JSON. Opsional, `node seed.js` menambahkan beberapa kategori dan produk contoh; script ini tidak menghapus data yang sudah ada.

## 2. Jalankan frontend

Buka terminal kedua di folder `2428240087-frontend`.

```bash
# Windows PowerShell
Copy-Item .env.example .env

npm install
npm run dev
```

Pastikan `.env` frontend berisi:

```env
VITE_API_URL=http://localhost:3000
VITE_STUDENT_NPM=2428240087
```

Buka URL Vite yang ditampilkan terminal, biasanya `http://localhost:5173`.

## 3. Alur pengujian

1. Buka Register dan buat akun biasa.
2. Login memakai akun tersebut. Frontend menyimpan JWT dan memanggil `/auth/me` saat aplikasi dibuka kembali.
3. Masuk ke Data Produk. Pengguna yang login dapat menambah dan mengedit produk.
4. Akun biasa tidak melihat tombol hapus; backend juga mengembalikan `403` bila role bukan admin.
5. Logout, kemudian login menggunakan `ADMIN_EMAIL` dan `ADMIN_PASSWORD` yang dibuat melalui `npm run create:admin`. Akun admin dapat menghapus produk.
6. Kategori dibaca dari `GET /kategori`; pemilihan kategori tersedia pada form produk. Admin dapat menambahkan kategori dari halaman Kategori.

## 4. Endpoint backend

| Method | Endpoint | Akses |
|---|---|---|
| POST | `/auth/register` | Publik |
| POST | `/auth/login` | Publik |
| GET | `/auth/me` | JWT |
| GET | `/produk` | Publik |
| GET | `/produk/:id` | Publik |
| POST | `/produk` | JWT |
| PUT | `/produk/:id` | JWT |
| DELETE | `/produk/:id` | JWT + role admin |
| GET | `/kategori` | Publik |
| POST | `/kategori` | JWT + role admin |

## 5. Screenshot dan GitHub

- NPM `2428240087` ditampilkan pada seluruh route frontend di pojok kanan atas.
- Ambil screenshot browser untuk bukti Login/Register, Dashboard, daftar produk, form produk, dan hasil role admin/user. Untuk aksi hapus, tampilkan akun admin.
- Buat repository GitHub terpisah bernama `2428240087-frontend`, lalu push **isi folder** `2428240087-frontend`, bukan folder backend.
- Jangan commit `.env`, `node_modules/`, atau `dist/`. File `.env.example` boleh disertakan.

Contoh perintah Git setelah membuat repository kosong di GitHub:

```bash
git init
git add .
git commit -m "feat: build React frontend for UTS PAW2"
git branch -M main
git remote add origin https://github.com/USERNAME/2428240087-frontend.git
git push -u origin main
```

## Catatan kompatibilitas backend

ZIP sumber yang diberikan memiliki CRUD produk dan API kategori, tetapi belum memiliki register, login, JWT, atau role admin. Pada paket ini, backend diperbarui supaya fitur frontend tersebut memiliki endpoint dan pemeriksaan akses di sisi server. Route mutasi produk menggunakan JWT; DELETE produk dan POST kategori memerlukan role `admin`.

Untuk deployment, backend harus dideploy dan frontend `VITE_API_URL` harus diarahkan ke URL backend tersebut. Tambahkan domain frontend ke `CORS_ORIGIN` backend. Jangan mengandalkan `localhost` untuk aplikasi yang sudah online.
