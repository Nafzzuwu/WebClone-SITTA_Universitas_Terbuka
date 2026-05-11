# 📦 SITTA — Sistem Informasi Tracking Bahan Ajar
**Universitas Terbuka**

Aplikasi web berbasis HTML, CSS, dan JavaScript untuk memantau distribusi dan pengiriman bahan ajar di lingkungan Universitas Terbuka. Mendukung beberapa peran pengguna dengan fitur yang disesuaikan.

---

## ✨ Fitur Utama

### 🔐 Login & Autentikasi
- Login menggunakan email dan password
- Session management via `sessionStorage`
- Toggle tampilkan/sembunyikan password
- Modal **Lupa Password** (kirim permintaan ke admin)
- Modal **Daftar Akun** (permohonan ke admin)

### 🏠 Dashboard
- Greeting dinamis berdasarkan waktu (Pagi / Siang / Sore / Malam)
- Jam & tanggal real-time
- Stat cards: Total Bahan Ajar, DO Aktif, DO Selesai, Jumlah Pengguna
- Navigasi menu ke semua fitur
- Info lokasi pengguna

### 📚 Informasi Bahan Ajar
- Tampilan **Grid** dan **Tabel** (bisa toggle)
- Pencarian/filter berdasarkan nama, kode barang, atau kode lokasi
- Badge status stok: **Aman** (≥300) / **Terbatas** (≥150) / **Kritis** (<150)
- Ringkasan: total judul, total stok, jumlah stok aman
- **Tambah Stok** bahan ajar baru *(khusus Administrator)*
- **Hapus** bahan ajar *(khusus Administrator)*

### 🚚 Tracking Pengiriman
- Cari paket berdasarkan **Nomor Delivery Order (DO)**
- Progress bar visual pengiriman (5 tahap)
- Timeline riwayat perjalanan paket lengkap dengan waktu
- Status badge: Dalam Perjalanan / Dikirim / Proses
- Quick search dengan nomor contoh

---

## 👥 Role Pengguna

| Role | Akses |
|------|-------|
| **Administrator** | Semua fitur + tambah & hapus bahan ajar |
| **UPBJJ-UT** | Dashboard, stok (read-only), tracking |
| **Puslaba** | Dashboard, stok (read-only), tracking |
| **Fakultas** | Dashboard, stok (read-only), tracking |

> Akun default untuk preview: `admin@ut.ac.id` / `admin123`

---

## 🗂️ Struktur Project

```
SITTA/
├── pages/
│   ├── index.html              # Halaman login
│   ├── dashboard.html          # Dashboard utama
│   ├── stok.html               # Informasi bahan ajar
│   └── tracking.html           # Tracking pengiriman
├── css/
│   ├── login_style.css
│   ├── dashboard_style.css
│   ├── stok_style.css
│   └── tracking_style.css
├── js/
│   ├── data.js                 # Data master (pengguna, bahan ajar, tracking)
│   ├── logic_login.js          # Logika login & modal
│   ├── dashboard_script.js     # Script dashboard
│   ├── stok_script.js          # Script halaman stok
│   └── tracking_script.js      # Script tracking pengiriman
└── assets/
    └── img/                    # Cover bahan ajar
```

---

## ⚙️ Cara Menjalankan

Tidak perlu instalasi apapun. Cukup buka langsung di browser:

**1. Clone repository**
```bash
git clone https://github.com/USERNAME/NAMA-REPO.git
cd NAMA-REPO
```

**2. Buka di browser**
```
Buka file: pages/index.html
```

> Direkomendasikan menggunakan **Live Server** di VS Code agar path asset (gambar cover) terbaca dengan benar.

---

## 🔑 Akun Demo

| Nama | Email | Password | Role |
|------|-------|----------|------|
| Admin SITTA | admin@ut.ac.id | admin123 | Administrator |
| Rina Wulandari | rina@ut.ac.id | rina123 | UPBJJ-UT |
| Agus Pranoto | agus@ut.ac.id | agus123 | UPBJJ-UT |
| Siti Marlina | siti@ut.ac.id | siti123 | Puslaba |
| Doni Setiawan | doni@ut.ac.id | doni123 | Fakultas |

---

## 🛠️ Tech Stack

| Teknologi | Keterangan |
|-----------|------------|
| HTML5 | Struktur halaman |
| CSS3 | Styling & animasi |
| Vanilla JavaScript | Logika aplikasi |
| Google Fonts | Playfair Display + DM Sans |
| sessionStorage | Manajemen sesi login |

---

## 🔢 Nomor DO untuk Testing Tracking

| Nomor DO | Status |
|----------|--------|
| `2023001234` | Dalam Perjalanan |
| `2023005678` | Dikirim (Selesai) |

---

## 🚧 Fitur dalam Pengembangan

- Monitoring Progress DO Bahan Ajar
- Rekap Bahan Ajar per periode
- Histori Transaksi Bahan Ajar
- Integrasi database backend
