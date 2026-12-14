# GNP Heavy Equipment — Frontend

Aplikasi web **CV Giri Nusa Persada** untuk layanan penyewaan alat berat (Forklift, Mobile Crane, Excavator) di area Semarang, Jawa Tengah, dan DIY.

## Fitur Utama

### 1. Website Publik (`/`)
- **Katalog Armada:** Daftar unit milik GNP & Unit Rekanan lengkap dengan kapasitas dan estimasi tarif per shift.
- **Simulasi Kebutuhan:** Kalkulator estimasi unit dan biaya berdasarkan tonase & durasi sewa.
- **Formulir Pengajuan Sewa:** Pengajuan sewa online dengan pembuatan kode booking otomatis (`GNP-XXXXXXXX`).
- **Cek Status Pengajuan:** Pelacakan progres pengajuan secara *real-time* menggunakan kode booking.

### 2. Dashboard Internal (`/admin`)
- **Autentikasi RBAC:** Login terpisah untuk **Admin Operasional** dan **Owner / Pimpinan** (Laravel Sanctum).
- **Overview Dashboard:** Ringkasan KPI (Total Pengajuan, Menunggu Pemeriksaan, Menunggu Approval Owner, Unit Aktif/Tersedia).
- **Admin Panel:** Verifikasi & ubah status pengajuan, manajemen armada (CRUD unit GNP & rekanan), jadwal & kalender sewa, serta database pelanggan.
- **Owner Panel:** Pemeriksaan pengajuan, penetapan harga final (*Base Price* + *Mob-Demob*), dan keputusan *Approve* / *Reject*.

## Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS + Lucide Icons
- **Backend API:** Laravel Sanctum (`gnp-backend`)

## Cara Menjalankan (Lokal)

```bash
# 1. Masuk ke folder frontend
cd landingpage

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka `http://localhost:3000` untuk website publik dan `http://localhost:3000/admin` untuk dashboard internal.
