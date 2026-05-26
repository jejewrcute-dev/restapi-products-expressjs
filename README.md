# Products API

Simple REST API using Node.js, Express, and MySQL.

## Spesifikasi
- Database: `products_db`
- Tabel: `products` (id, name, price, stock, category)

## SQL: Membuat database dan tabel
```sql
CREATE DATABASE IF NOT EXISTS products_db;
USE products_db;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  price INT NOT NULL,
  stock INT NOT NULL,
  category TEXT
);
```

File SQL ada juga di `db.sql`.

## Instalasi
1. Pastikan MySQL berjalan. Aplikasi akan otomatis membuat database dan tabel jika belum ada saat server dijalankan.
2. Clone atau salin project ini.
3. Di folder project jalankan:

```bash
npm install
```

## Menjalankan server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`.

## Endpoints

1. GET `/api/products` — menampilkan semua produk
2. POST `/api/products` — menambah produk baru
3. PUT `/api/products/:id` — mengupdate harga dan stok berdasarkan ID
4. DELETE `/api/products/:id` — menghapus produk berdasarkan ID

### Contoh request body (POST)
```json
{
  "name": "Sample Product",
  "price": 100000,
  "stock": 10,
  "category": "Electronics"
}
```

### Contoh request body (PUT)
```json
{
  "price": 120000,
  "stock": 8
}
```

## Testing dengan Postman
- GET: `http://localhost:3000/api/products` (GET)
- POST: `http://localhost:3000/api/products` (POST) — pilih `Body` → `raw` → `JSON` → isi JSON contoh di atas
- Catatan: Saat server dijalankan pertama kali, database `products_db` dan tabel `products` akan dibuat otomatis jika belum ada.

## Konfigurasi environment
- Anda bisa mengubah koneksi database menggunakan file `.env` (file ini masuk `.gitignore`).
- Salin `.env.example` menjadi `.env` lalu sesuaikan nilai:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=products_db
```

Contoh menjalankan dengan env di PowerShell:

```powershell
$env:DB_HOST='localhost'; $env:DB_USER='root'; $env:DB_PASSWORD='yourpass'; $env:DB_NAME='products_db'; npm run dev
```
- PUT: `http://localhost:3000/api/products/1` (PUT) — body JSON untuk `price`/`stock`
- DELETE: `http://localhost:3000/api/products/1` (DELETE)

Response akan berupa JSON dengan format rapi, mis. `{ "success": true, "data": [...] }`.
