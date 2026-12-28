<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/bootstrap.php';

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
if ($method !== 'POST') {
	tiyan_send_json(['error' => 'Metode tidak didukung.'], 405);
}

if (!tiyan_is_same_origin()) {
	tiyan_send_json(['error' => 'Origin tidak diizinkan.'], 403);
}

$ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|mediapartners|headless|lighthouse|pingdom|uptime|curl|wget|python-requests/i', $ua)) {
	http_response_code(204);
	exit;
}

$body = tiyan_read_json_body(2048);
$eventType = (string) ($body['type'] ?? '');
$allowedTypes = ['pageview', 'wa_click', 'maps_click'];
if (!in_array($eventType, $allowedTypes, true)) {
	tiyan_send_json(['error' => 'Tipe event tidak valid.'], 400);
}

$rawPath = (string) ($body['path'] ?? '/');
$parsedPath = parse_url($rawPath, PHP_URL_PATH);
$path = is_string($parsedPath) && $parsedPath !== '' ? substr($parsedPath, 0, 120) : '/';
if (str_starts_with($path, '/admin') || str_starts_with($path, '/api')) {
	http_response_code(204);
	exit;
}

function tiyan_detect_device(string $ua): string {
	if (preg_match('/ipad|tablet|playbook|silk|(android(?!.*mobi))/i', $ua)) {
		return 'tablet';
	}
	if (preg_match('/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i', $ua)) {
		return 'mobile';
	}
	return 'desktop';
}

function tiyan_classify_source(string $referrer, string $utmSource, string $selfHost): array {
	$utm = strtolower(trim($utmSource));
	$refHost = '';
	if ($referrer !== '') {
		$host = parse_url($referrer, PHP_URL_HOST);
		if (is_string($host)) {
			$refHost = strtolower(preg_replace('/^www\./', '', $host) ?? $host);
		}
	}

	$cleanSelf = strtolower(preg_replace('/^www\./', '', explode(':', $selfHost)[0]) ?? '');
	if ($refHost !== '' && $cleanSelf !== '' && $refHost === $cleanSelf) {
		$refHost = '';
	}

	$probe = $utm !== '' ? $utm : $refHost;
	if ($probe === '') {
		return ['', 'Langsung'];
	}
	if (str_contains($probe, 'google')) {
		return [$refHost !== '' ? $refHost : 'google', 'Google'];
	}
	if (str_contains($probe, 'instagram') || $probe === 'ig') {
		return [$refHost !== '' ? $refHost : 'instagram', 'Instagram'];
	}
	if (str_contains($probe, 'facebook') || str_contains($probe, 'fb.') || $probe === 'fb') {
		return [$refHost !== '' ? $refHost : 'facebook', 'Facebook'];
	}
	if (str_contains($probe, 'tiktok')) {
		return [$refHost !== '' ? $refHost : 'tiktok', 'TikTok'];
	}
	if (str_contains($probe, 'whatsapp') || str_contains($probe, 'wa.me') || $probe === 'wa') {
		return [$refHost !== '' ? $refHost : 'whatsapp', 'WhatsApp'];
	}
	if (str_contains($probe, 'bing') || str_contains($probe, 'yahoo') || str_contains($probe, 'duckduckgo')) {
		return [$refHost !== '' ? $refHost : $probe, 'Mesin Pencari Lain'];
	}
	return [substr($refHost !== '' ? $refHost : $probe, 0, 80), 'Situs Lain'];
}

$config = tiyan_load_config();
$referrer = substr(trim((string) ($body['referrer'] ?? '')), 0, 255);
$utmSource = substr(trim((string) ($body['utmSource'] ?? '')), 0, 60);
[$refHost, $sourceGroup] = tiyan_classify_source($referrer, $utmSource, (string) ($_SERVER['HTTP_HOST'] ?? ''));

$branch = substr(trim((string) ($body['branch'] ?? '')), 0, 32);
$allowedBranches = ['', 'cabang-1', 'cabang-2'];
if (!in_array($branch, $allowedBranches, true)) {
	$branch = '';
}

$placement = substr(preg_replace('/[^a-z0-9\-_]/i', '', (string) ($body['placement'] ?? '')) ?? '', 0, 40);
$meta = substr(trim((string) ($body['meta'] ?? '')), 0, 80);

$device = tiyan_detect_device($ua);
$now = time();
$today = date('Y-m-d', $now);

$salt = is_array($config) && is_string($config['app_secret'] ?? null) && $config['app_secret'] !== ''
	? (string) $config['app_secret']
	: __FILE__;
$visitorHash = substr(hash('sha256', $today . '|' . tiyan_client_ip() . '|' . $ua . '|' . $salt), 0, 24);

try {
	$pdo = tiyan_get_db($config);
	$stmt = $pdo->prepare(
		'INSERT INTO events (
			event_type, event_date, created_at, path, referrer_host, source_group,
			device, branch, placement, meta, visitor_hash
		) VALUES (
			:type, :date, :ts, :path, :ref, :src, :dev, :branch, :placement, :meta, :vh
		)'
	);
	$stmt->execute([
		':type' => $eventType,
		':date' => $today,
		':ts' => $now,
		':path' => $path,
		':ref' => $refHost,
		':src' => $sourceGroup,
		':dev' => $device,
		':branch' => $branch,
		':placement' => $placement,
		':meta' => $meta,
		':vh' => $visitorHash,
	]);

	http_response_code(204);
	exit;
} catch (Throwable) {
	// Gagal mencatat trafik tidak boleh mengganggu pengalaman pengunjung.
	http_response_code(204);
	exit;
}
