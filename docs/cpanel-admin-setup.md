# Panduan Aktifkan Panel Trafik Admin (CI/CD + cPanel)

Project ini sudah terhubung dengan GitHub Actions CI/CD ([deploy.yml](../.github/workflows/deploy.yml)) yang otomatis build Astro (`dist/`) dan menyinkronkannya ke folder domain `tiyanmassage.com` lewat SSH/`rsync --delete` setiap kali ada push/merge ke branch `main`.

Karena itu, file konfigurasi akun admin (`config.php`) dan database SQLite (`analytics.sqlite`) **disimpan di luar folder web** di `~/tiyan-admin-data/` (yaitu `/home/<USER_CPANEL>/tiyan-admin-data/`) agar:
- **Tidak pernah terhapus** saat CI/CD menjalankan `rsync --delete`.
- **Tidak pernah bisa diakses dari URL browser** (baik dari domain utama maupun addon domain `tiyanmassage.com`).

## Prasyarat cPanel

Pastikan PHP minimal **8.1** dengan ekstensi `pdo_sqlite` aktif (umumnya sudah aktif bawaan di cPanel).

---

## Langkah 1: Buat `app_secret` dan `password_hash`

Jalankan di terminal lokal (PowerShell / bash):

```bash
# 1. Buat app_secret acak (64 karakter hex)
php -r "echo bin2hex(random_bytes(32)) . PHP_EOL;"

# 2. Buat password_hash untuk akun login client
php -r "echo password_hash('GantiPasswordKuatClient', PASSWORD_DEFAULT) . PHP_EOL;"
```

---

## Langkah 2: Pilih Cara Pasang `config.php` (Otomatis via GitHub Secrets atau Manual 1x)

### Opsi A — Otomatis lewat GitHub Secrets *(Paling Praktis, tanpa buka cPanel)*

Tambahkan 3 secret berikut di **GitHub Repo > Settings > Secrets and variables > Actions**:
- `ADMIN_USERNAME` *(opsional, default: `admin`)*
- `ADMIN_PASSWORD_HASH` *(hasil `password_hash(...)` dari Langkah 1)*
- `ADMIN_APP_SECRET` *(hasil 64 karakter hex acak dari Langkah 1)*
- `ADMIN_DISPLAY_NAME` *(opsional, default: `Admin Tiyan Massage`)*

Saat branch ini di-merge ke `main`, workflow `deploy.yml` akan otomatis membuat `~/tiyan-admin-data/config.php` (permission `600`) di server hosting sekaligus mendeploy `dist/`!

### Opsi B — Buat Manual 1x di cPanel File Manager / SSH

Buat folder `/home/<USER_CPANEL>/tiyan-admin-data/` dan simpan `config.php` dari template [config.example.php](../public/api/config.example.php). Jika GitHub Secrets admin di atas tidak diisi, CI/CD tidak akan menyentuh `config.php` yang sudah Anda buat.

---

## Langkah 3: Merge ke `main`

Setelah merge `feat/admin-dashboard` -> `main` dan GitHub Actions selesai hijau:
- Buka `https://tiyanmassage.com/admin`
- Login dengan akun admin yang sudah disiapkan
- Trafik pengunjung, klik WhatsApp per cabang (Grafika Barat & Jatingaleh), klik Google Maps, sumber pengunjung, dan layanan favorit otomatis mulai tercatat real-time!
