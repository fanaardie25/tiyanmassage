<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/bootstrap.php';

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$config = tiyan_load_config();
$configured = tiyan_is_config_ready($config);

if ($method === 'GET') {
	if (!$configured) {
		tiyan_send_json([
			'authenticated' => false,
			'configured' => false,
			'message' => 'Konfigurasi server (config.php) belum dipasang di cPanel.',
		]);
	}

	$session = tiyan_current_session($config);
	if ($session === null) {
		tiyan_send_json([
			'authenticated' => false,
			'configured' => true,
		]);
	}

	tiyan_send_json([
		'authenticated' => true,
		'configured' => true,
		'user' => [
			'username' => $session['username'],
			'displayName' => $session['displayName'],
		],
	]);
}

if ($method !== 'POST') {
	tiyan_send_json(['error' => 'Metode tidak didukung.'], 405);
}

if (!tiyan_is_same_origin()) {
	tiyan_send_json(['error' => 'Permintaan lintas domain ditolak.'], 403);
}

$body = tiyan_read_json_body(4096);
$action = (string) ($body['action'] ?? 'login');

if ($action === 'logout') {
	tiyan_clear_session_cookie();
	tiyan_send_json(['ok' => true, 'authenticated' => false]);
}

if ($action !== 'login') {
	tiyan_send_json(['error' => 'Aksi tidak dikenali.'], 400);
}

if (!$configured || !is_array($config)) {
	tiyan_send_json([
		'error' => 'Konfigurasi admin belum dipasang di server. Buat file config.php terlebih dahulu sesuai panduan cPanel.',
		'configured' => false,
	], 503);
}

$username = trim((string) ($body['username'] ?? ''));
$password = (string) ($body['password'] ?? '');

if ($username === '' || $password === '') {
	tiyan_send_json(['error' => 'Nama pengguna dan kata sandi wajib diisi.'], 400);
}

$pdo = null;
$attemptKey = hash('sha256', tiyan_client_ip() . '|' . strtolower($username));
$now = time();

try {
	$pdo = tiyan_get_db($config);
	$stmt = $pdo->prepare('SELECT attempts, locked_until FROM login_attempts WHERE attempt_key = :k LIMIT 1');
	$stmt->execute([':k' => $attemptKey]);
	$attemptRow = $stmt->fetch();

	if ($attemptRow && (int) $attemptRow['locked_until'] > $now) {
		$waitMinutes = max(1, (int) ceil(((int) $attemptRow['locked_until'] - $now) / 60));
		tiyan_send_json([
			'error' => "Terlalu banyak percobaan masuk gagal. Coba lagi dalam {$waitMinutes} menit.",
		], 429);
	}
} catch (Throwable) {
	// Lanjutkan autentikasi walaupun SQLite rate-limit gagal inisialisasi
	$pdo = null;
}

$matchedAdmin = null;
foreach (($config['admins'] ?? []) as $admin) {
	if (!is_array($admin)) {
		continue;
	}
	$cfgUser = (string) ($admin['username'] ?? '');
	$cfgHash = (string) ($admin['password_hash'] ?? '');
	if ($cfgUser !== '' && hash_equals(strtolower($cfgUser), strtolower($username))) {
		if ($cfgHash !== '' && password_verify($password, $cfgHash)) {
			$matchedAdmin = $admin;
		}
		break;
	}
}

if ($matchedAdmin === null) {
	if ($pdo instanceof PDO) {
		try {
			$prevAttempts = isset($attemptRow['attempts']) ? (int) $attemptRow['attempts'] : 0;
			$nextAttempts = $prevAttempts + 1;
			$lockedUntil = $nextAttempts >= 5 ? $now + 900 : 0;
			if ($nextAttempts >= 5) {
				$nextAttempts = 0;
			}
			$up = $pdo->prepare(
				'INSERT INTO login_attempts (attempt_key, attempts, locked_until, updated_at)
				 VALUES (:k, :a, :l, :u)
				 ON CONFLICT(attempt_key) DO UPDATE SET
					attempts = excluded.attempts,
					locked_until = excluded.locked_until,
					updated_at = excluded.updated_at'
			);
			$up->execute([
				':k' => $attemptKey,
				':a' => $nextAttempts,
				':l' => $lockedUntil,
				':u' => $now,
			]);
		} catch (Throwable) {
			// Abaikan kegagalan penulisan counter
		}
	}

	usleep(250000);
	tiyan_send_json(['error' => 'Nama pengguna atau kata sandi tidak sesuai.'], 401);
}

if ($pdo instanceof PDO) {
	try {
		$del = $pdo->prepare('DELETE FROM login_attempts WHERE attempt_key = :k');
		$del->execute([':k' => $attemptKey]);
	} catch (Throwable) {
		// Abaikan
	}
}

$finalUser = (string) $matchedAdmin['username'];
$displayName = (string) ($matchedAdmin['display_name'] ?? $finalUser);
$ttl = max(900, (int) ($config['session_ttl'] ?? 43200));
$token = tiyan_create_session_token($config, $finalUser, $displayName);
tiyan_set_session_cookie($token, $ttl);

tiyan_send_json([
	'ok' => true,
	'authenticated' => true,
	'user' => [
		'username' => $finalUser,
		'displayName' => $displayName,
	],
]);
