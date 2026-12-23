# 2428240087-frontend

Frontend tugas UTS PAW2 yang menggabungkan Kuis 2 (Vite), Kuis 3 (form dan validasi), dan Tugas 4 (Axios + JWT) dalam satu aplikasi React.

## Fitur

- React + Vite dan React Router.
- Konfigurasi backend melalui `VITE_API_URL` pada `.env`.
- Login dan register dengan validasi client-side.
- Nested state pada form register dan properti `spesifikasi` produk.
- Axios mengirim JWT sebagai `Authorization: Bearer <token>`.
- Route Dashboard, Produk, dan Kategori memerlukan login.
- CRUD produk: lihat, tambah, edit, dan hapus khusus admin.
- NPM `2428240087` selalu ditampilkan pada pojok kanan atas.

## Menjalankan

Jalankan backend JWT terlebih dahulu. Panduan backend tersedia pada folder `backend-uts-jwt` di paket lengkap.

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Isi `.env`:

```env
VITE_API_URL=http://localhost:3000
VITE_STUDENT_NPM=2428240087
```

Frontend biasanya tersedia pada `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Konfigurasi GitHub

Repository yang disarankan: `2428240087-frontend`. Upload isi folder ini saja. Jangan upload `.env`, `node_modules/`, atau `dist/`; `.env.example` boleh ikut di-commit.

Backend harus menyediakan endpoint `/auth/register`, `/auth/login`, `/auth/me`, `/produk`, dan `/kategori`. DELETE `/produk/:id` harus memvalidasi JWT serta role `admin` di sisi backend.
