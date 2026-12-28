<?php
declare(strict_types=1);

/**
 * Bootstrap bersama untuk seluruh endpoint API cPanel Tiyan Massage.
 * Menangani konfigurasi, koneksi SQLite, cookie sesi bertanda HMAC, dan utilitas keamanan.
 */

const TIYAN_SESSION_COOKIE = 'tiyan_admin_session';

function tiyan_send_json(array $payload, int $status = 200): never {
	if (!headers_sent()) {
		http_response_code($status);
		header('Content-Type: application/json; charset=utf-8');
		header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
		header('X-Content-Type-Options: nosniff');
		header('X-Robots-Tag: noindex, nofollow');
	}
	echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	exit;
}

function tiyan_detect_home_data_dir(): ?string {
	$docRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
	if (is_string($docRoot) && preg_match('#^(/home\d*/[^/]+)#', $docRoot, $m) === 1) {
		return $m[1] . '/tiyan-admin-data';
	}
	if (function_exists('posix_geteuid') && function_exists('posix_getpwuid')) {
		$info = @posix_getpwuid(posix_geteuid());
		if (is_array($info) && is_string($info['dir'] ?? null) && $info['dir'] !== '') {
			return rtrim($info['dir'], '/') . '/tiyan-admin-data';
		}
	}
	if (is_string($docRoot) && $docRoot !== '') {
		$parentDir = dirname(rtrim($docRoot, "/\\"));
		if ($parentDir !== '' && $parentDir !== DIRECTORY_SEPARATOR && strtolower(basename($parentDir)) !== 'public_html') {
			return $parentDir . DIRECTORY_SEPARATOR . 'tiyan-admin-data';
		}
	}
	return null;
}

function tiyan_resolve_config_paths(): array {
	$paths = [];
	$envPath = getenv('TIYAN_ADMIN_CONFIG');
	if (is_string($envPath) && trim($envPath) !== '') {
		$paths[] = trim($envPath);
	}

	$homeDataDir = tiyan_detect_home_data_dir();
	if ($homeDataDir !== null) {
		$paths[] = $homeDataDir . DIRECTORY_SEPARATOR . 'config.php';
	}

	// Fallback relatif terhadap public/api/lib -> ../private/config.php
	$paths[] = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'private' . DIRECTORY_SEPARATOR . 'config.php';

	return array_values(array_unique($paths));
}

function tiyan_load_config(): ?array {
	static $loaded = false;
	static $config = null;

	if ($loaded) {
		return $config;
	}
	$loaded = true;

	foreach (tiyan_resolve_config_paths() as $path) {
		if (is_file($path) && is_readable($path)) {
			$data = require $path;
			if (is_array($data)) {
				$config = $data;
				break;
			}
		}
	}

	if ($config !== null) {
		$tz = is_string($config['timezone'] ?? null) && $config['timezone'] !== ''
			? $config['timezone']
			: 'Asia/Jakarta';
		date_default_timezone_set($tz);
	} else {
		date_default_timezone_set('Asia/Jakarta');
	}

	return $config;
}

function tiyan_is_config_ready(?array $config): bool {
	if (!is_array($config)) {
		return false;
	}
	$secret = (string) ($config['app_secret'] ?? '');
	if (strlen($secret) < 24 || str_contains($secret, 'GANTI_DENGAN')) {
		return false;
	}
	$admins = $config['admins'] ?? [];
	if (!is_array($admins) || count($admins) === 0) {
		return false;
	}
	foreach ($admins as $admin) {
		$u = (string) ($admin['username'] ?? '');
		$h = (string) ($admin['password_hash'] ?? '');
		if ($u !== '' && strlen($h) >= 20 && !str_contains($h, 'GANTI_DENGAN')) {
			return true;
		}
	}
	return false;
}

function tiyan_resolve_db_path(?array $config): string {
	if (is_array($config) && is_string($config['db_path'] ?? null) && trim($config['db_path']) !== '') {
		return trim($config['db_path']);
	}

	$homeDataDir = tiyan_detect_home_data_dir();
	if ($homeDataDir !== null && is_dir($homeDataDir) && is_writable($homeDataDir)) {
		return $homeDataDir . DIRECTORY_SEPARATOR . 'analytics.sqlite';
	}

	return dirname(__DIR__) . DIRECTORY_SEPARATOR . 'private' . DIRECTORY_SEPARATOR . 'analytics.sqlite';
}

function tiyan_get_db(?array $config = null): PDO {
	static $pdo = null;
	if ($pdo instanceof PDO) {
		return $pdo;
	}

	if (!extension_loaded('pdo_sqlite')) {
		throw new RuntimeException('Ekstensi PHP pdo_sqlite belum aktif di cPanel.');
	}

	$dbPath = tiyan_resolve_db_path($config ?? tiyan_load_config());
	$dir = dirname($dbPath);
	if (!is_dir($dir)) {
		if (!@mkdir($dir, 0750, true) && !is_dir($dir)) {
			throw new RuntimeException('Direktori database tidak dapat dibuat.');
		}
	}

	$pdo = new PDO('sqlite:' . $dbPath, null, null, [
		PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
		PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
	]);

	$pdo->exec('PRAGMA journal_mode = WAL');
	$pdo->exec('PRAGMA busy_timeout = 5000');

	$pdo->exec(
		'CREATE TABLE IF NOT EXISTS events (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			event_type TEXT NOT NULL,
			event_date TEXT NOT NULL,
			created_at INTEGER NOT NULL,
			path TEXT NOT NULL DEFAULT "/",
			referrer_host TEXT NOT NULL DEFAULT "",
			source_group TEXT NOT NULL DEFAULT "Langsung",
			device TEXT NOT NULL DEFAULT "desktop",
			branch TEXT NOT NULL DEFAULT "",
			placement TEXT NOT NULL DEFAULT "",
			meta TEXT NOT NULL DEFAULT "",
			visitor_hash TEXT NOT NULL DEFAULT ""
		)'
	);
	$pdo->exec('CREATE INDEX IF NOT EXISTS idx_events_date_type ON events (event_date, event_type)');
	$pdo->exec('CREATE INDEX IF NOT EXISTS idx_events_visitor ON events (event_date, visitor_hash)');

	$pdo->exec(
		'CREATE TABLE IF NOT EXISTS login_attempts (
			attempt_key TEXT PRIMARY KEY,
			attempts INTEGER NOT NULL DEFAULT 0,
			locked_until INTEGER NOT NULL DEFAULT 0,
			updated_at INTEGER NOT NULL
		)'
	);

	return $pdo;
}

function tiyan_is_https(): bool {
	if (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off') {
		return true;
	}
	if (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower((string) $_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https') {
		return true;
	}
	return (int) ($_SERVER['SERVER_PORT'] ?? 80) === 443;
}

function tiyan_client_ip(): string {
	$candidates = [
		$_SERVER['HTTP_CF_CONNECTING_IP'] ?? null,
		$_SERVER['REMOTE_ADDR'] ?? null,
	];
	foreach ($candidates as $ip) {
		if (is_string($ip) && filter_var(trim($ip), FILTER_VALIDATE_IP)) {
			return trim($ip);
		}
	}
	return '0.0.0.0';
}

function tiyan_is_same_origin(): bool {
	$host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
	if ($host === '') {
		return true;
	}
	$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
	if ($origin !== '') {
		$parsedHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
		$parsedPort = parse_url($origin, PHP_URL_PORT);
		$originAuthority = $parsedPort ? "{$parsedHost}:{$parsedPort}" : $parsedHost;
		return $originAuthority === $host || $parsedHost === explode(':', $host)[0];
	}
	$referer = (string) ($_SERVER['HTTP_REFERER'] ?? '');
	if ($referer !== '') {
		$parsedHost = strtolower((string) parse_url($referer, PHP_URL_HOST));
		return $parsedHost === explode(':', $host)[0];
	}
	return true;
}

function tiyan_base64url_encode(string $data): string {
	return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function tiyan_base64url_decode(string $data): string|false {
	$remainder = strlen($data) % 4;
	if ($remainder > 0) {
		$data .= str_repeat('=', 4 - $remainder);
	}
	return base64_decode(strtr($data, '-_', '+/'), true);
}

function tiyan_create_session_token(array $config, string $username, string $displayName): string {
	$ttl = max(900, (int) ($config['session_ttl'] ?? 43200));
	$now = time();
	$payload = [
		'u' => $username,
		'n' => $displayName,
		'iat' => $now,
		'exp' => $now + $ttl,
	];
	$encoded = tiyan_base64url_encode((string) json_encode($payload, JSON_UNESCAPED_UNICODE));
	$sig = hash_hmac('sha256', $encoded, (string) $config['app_secret'], true);
	return $encoded . '.' . tiyan_base64url_encode($sig);
}

function tiyan_verify_session_token(?array $config, string $token): ?array {
	if (!tiyan_is_config_ready($config)) {
		return null;
	}
	$parts = explode('.', $token, 2);
	if (count($parts) !== 2) {
		return null;
	}
	[$encoded, $sigB64] = $parts;
	$expected = tiyan_base64url_encode(hash_hmac('sha256', $encoded, (string) $config['app_secret'], true));
	if (!hash_equals($expected, $sigB64)) {
		return null;
	}
	$raw = tiyan_base64url_decode($encoded);
	if ($raw === false) {
		return null;
	}
	$payload = json_decode($raw, true);
	if (!is_array($payload)) {
		return null;
	}
	if ((int) ($payload['exp'] ?? 0) < time()) {
		return null;
	}
	$username = (string) ($payload['u'] ?? '');
	if ($username === '') {
		return null;
	}
	return [
		'username' => $username,
		'displayName' => (string) ($payload['n'] ?? $username),
		'exp' => (int) $payload['exp'],
	];
}

function tiyan_current_session(?array $config = null): ?array {
	$cfg = $config ?? tiyan_load_config();
	$token = $_COOKIE[TIYAN_SESSION_COOKIE] ?? '';
	if (!is_string($token) || $token === '') {
		return null;
	}
	return tiyan_verify_session_token($cfg, $token);
}

function tiyan_set_session_cookie(string $token, int $ttl): void {
	setcookie(TIYAN_SESSION_COOKIE, $token, [
		'expires' => time() + max(900, $ttl),
		'path' => '/',
		'secure' => tiyan_is_https(),
		'httponly' => true,
		'samesite' => 'Lax',
	]);
}

function tiyan_clear_session_cookie(): void {
	setcookie(TIYAN_SESSION_COOKIE, '', [
		'expires' => time() - 3600,
		'path' => '/',
		'secure' => tiyan_is_https(),
		'httponly' => true,
		'samesite' => 'Lax',
	]);
}

function tiyan_read_json_body(int $maxBytes = 8192): array {
	$raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
	if (!is_string($raw) || $raw === '' || strlen($raw) > $maxBytes) {
		return [];
	}
	$decoded = json_decode($raw, true);
	return is_array($decoded) ? $decoded : [];
}
