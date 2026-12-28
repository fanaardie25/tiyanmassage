<?php
declare(strict_types=1);

/**
 * Template konfigurasi backend Admin Dashboard Tiyan Massage (cPanel).
 *
 * PENTING (KEAMANAN):
 * Simpan salinan file ini DI LUAR public_html agar tidak pernah bisa diakses via URL, misalnya:
 *   /home/USER_CPANEL/tiyan-admin-data/config.php
 *
 * Cara membuat password_hash di terminal / SSH cPanel:
 *   php -r "echo password_hash('PasswordKuatAnda', PASSWORD_DEFAULT) . PHP_EOL;"
 *
 * Cara membuat app_secret acak 64 karakter:
 *   php -r "echo bin2hex(random_bytes(32)) . PHP_EOL;"
 */

return [
	// Kunci rahasia acak minimal 32 karakter untuk menandatangani cookie sesi dan hash pengunjung harian.
	'app_secret' => 'GANTI_DENGAN_64_KARAKTER_ACAK_HEX',

	// Zona waktu laporan harian (Semarang = Asia/Jakarta / WIB).
	'timezone' => 'Asia/Jakarta',

	// Daftar akun admin yang diizinkan masuk ke /admin.
	'admins' => [
		[
			'username' => 'admin',
			// Ganti nilai di bawah dengan hasil password_hash('PasswordKuatAnda', PASSWORD_DEFAULT)
			'password_hash' => 'GANTI_DENGAN_HASIL_PASSWORD_HASH',
			'display_name' => 'Admin Tiyan Massage',
		],
	],

	// Lokasi file database SQLite (otomatis dibuat jika belum ada).
	// Disarankan di luar public_html, satu folder dengan config.php.
	'db_path' => __DIR__ . '/analytics.sqlite',

	// Durasi sesi login dalam detik (default 12 jam = 43200).
	'session_ttl' => 43200,
];
