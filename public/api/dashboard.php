<?php
declare(strict_types=1);

require_once __DIR__ . '/lib/bootstrap.php';

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
if ($method !== 'GET') {
	tiyan_send_json(['error' => 'Metode tidak didukung.'], 405);
}

$config = tiyan_load_config();
if (!tiyan_is_config_ready($config) || !is_array($config)) {
	tiyan_send_json(['error' => 'Konfigurasi server belum siap.'], 503);
}

$session = tiyan_current_session($config);
if ($session === null) {
	tiyan_send_json(['error' => 'Sesi tidak valid. Silakan masuk kembali.'], 401);
}

$rangeParam = (string) ($_GET['range'] ?? '28d');
$days = match ($rangeParam) {
	'7d' => 7,
	'90d' => 90,
	default => 28,
};
$rangeKey = $days . 'd';

$endDate = date('Y-m-d');
$startDate = date('Y-m-d', strtotime('-' . ($days - 1) . ' days'));
$prevEndDate = date('Y-m-d', strtotime('-' . $days . ' days'));
$prevStartDate = date('Y-m-d', strtotime('-' . (($days * 2) - 1) . ' days'));

try {
	$pdo = tiyan_get_db($config);

	// 1. Ringkasan periode aktif & pembanding periode sebelumnya
	$sumStmt = $pdo->prepare(
		'SELECT
			SUM(CASE WHEN event_type = "pageview" THEN 1 ELSE 0 END) AS pageviews,
			COUNT(DISTINCT CASE WHEN event_type = "pageview" THEN visitor_hash END) AS unique_visitors,
			SUM(CASE WHEN event_type = "wa_click" THEN 1 ELSE 0 END) AS wa_clicks,
			SUM(CASE WHEN event_type = "maps_click" THEN 1 ELSE 0 END) AS maps_clicks
		 FROM events
		 WHERE event_date BETWEEN :start AND :end'
	);
	$sumStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$curr = $sumStmt->fetch() ?: [];

	$sumStmt->execute([':start' => $prevStartDate, ':end' => $prevEndDate]);
	$prev = $sumStmt->fetch() ?: [];

	$pageviews = (int) ($curr['pageviews'] ?? 0);
	$uniqueVisitors = (int) ($curr['unique_visitors'] ?? 0);
	$waClicks = (int) ($curr['wa_clicks'] ?? 0);
	$mapsClicks = (int) ($curr['maps_clicks'] ?? 0);
	$conversionRate = $uniqueVisitors > 0 ? round(($waClicks / $uniqueVisitors) * 100, 1) : 0.0;

	// 2. Deret harian (lengkapi semua tanggal agar grafik tidak bolong)
	$dailyStmt = $pdo->prepare(
		'SELECT
			event_date,
			SUM(CASE WHEN event_type = "pageview" THEN 1 ELSE 0 END) AS pageviews,
			COUNT(DISTINCT CASE WHEN event_type = "pageview" THEN visitor_hash END) AS unique_visitors,
			SUM(CASE WHEN event_type = "wa_click" THEN 1 ELSE 0 END) AS wa_clicks,
			SUM(CASE WHEN event_type = "maps_click" THEN 1 ELSE 0 END) AS maps_clicks
		 FROM events
		 WHERE event_date BETWEEN :start AND :end
		 GROUP BY event_date
		 ORDER BY event_date ASC'
	);
	$dailyStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$dailyMap = [];
	foreach ($dailyStmt->fetchAll() as $row) {
		$dailyMap[(string) $row['event_date']] = [
			'pageviews' => (int) $row['pageviews'],
			'uniqueVisitors' => (int) $row['unique_visitors'],
			'waClicks' => (int) $row['wa_clicks'],
			'mapsClicks' => (int) $row['maps_clicks'],
		];
	}

	$daily = [];
	for ($i = $days - 1; $i >= 0; $i--) {
		$d = date('Y-m-d', strtotime("-{$i} days"));
		$entry = $dailyMap[$d] ?? ['pageviews' => 0, 'uniqueVisitors' => 0, 'waClicks' => 0, 'mapsClicks' => 0];
		$daily[] = [
			'date' => $d,
			'pageviews' => $entry['pageviews'],
			'uniqueVisitors' => $entry['uniqueVisitors'],
			'waClicks' => $entry['waClicks'],
			'mapsClicks' => $entry['mapsClicks'],
		];
	}

	// 3. Klik WhatsApp & Google Maps per cabang
	$branchStmt = $pdo->prepare(
		'SELECT event_type, branch, COUNT(*) AS total
		 FROM events
		 WHERE event_type IN ("wa_click", "maps_click") AND event_date BETWEEN :start AND :end
		 GROUP BY event_type, branch'
	);
	$branchStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$waBranch = ['cabang-1' => 0, 'cabang-2' => 0];
	$mapsBranch = ['cabang-1' => 0, 'cabang-2' => 0];
	foreach ($branchStmt->fetchAll() as $row) {
		$type = (string) $row['event_type'];
		$b = (string) $row['branch'];
		if ($type === 'wa_click' && isset($waBranch[$b])) {
			$waBranch[$b] = (int) $row['total'];
		} elseif ($type === 'maps_click' && isset($mapsBranch[$b])) {
			$mapsBranch[$b] = (int) $row['total'];
		}
	}

	// 4. Lokasi tombol WhatsApp yang paling banyak diklik
	$placementLabels = [
		'floating-wa' => 'Tombol WhatsApp Melayang',
		'booking-slip' => 'Slip Susun Pesan Booking',
		'lokasi' => 'Panel Cabang & Peta',
		'keunggulan' => 'Kartu Foto Cabang',
		'footer' => 'Footer Website',
		'lainnya' => 'Tautan Lainnya',
	];
	$placeStmt = $pdo->prepare(
		'SELECT COALESCE(NULLIF(placement, ""), "lainnya") AS placement, COUNT(*) AS total
		 FROM events
		 WHERE event_type = "wa_click" AND event_date BETWEEN :start AND :end
		 GROUP BY placement
		 ORDER BY total DESC
		 LIMIT 8'
	);
	$placeStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$waByPlacement = array_map(static function (array $row) use ($placementLabels): array {
		$key = (string) $row['placement'];
		return [
			'key' => $key,
			'label' => $placementLabels[$key] ?? $key,
			'clicks' => (int) $row['total'],
		];
	}, $placeStmt->fetchAll());

	// 5. Layanan yang dipilih saat klik WA dari slip booking
	$serviceStmt = $pdo->prepare(
		'SELECT meta AS service, COUNT(*) AS total
		 FROM events
		 WHERE event_type = "wa_click" AND meta != "" AND event_date BETWEEN :start AND :end
		 GROUP BY meta
		 ORDER BY total DESC
		 LIMIT 8'
	);
	$serviceStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$topServices = array_map(static fn (array $row): array => [
		'service' => (string) $row['service'],
		'clicks' => (int) $row['total'],
	], $serviceStmt->fetchAll());

	// 6. Sumber pengunjung (pageview)
	$srcStmt = $pdo->prepare(
		'SELECT source_group, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS visitors
		 FROM events
		 WHERE event_type = "pageview" AND event_date BETWEEN :start AND :end
		 GROUP BY source_group
		 ORDER BY visitors DESC, views DESC
		 LIMIT 8'
	);
	$srcStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$sources = array_map(static fn (array $row): array => [
		'source' => (string) $row['source_group'],
		'views' => (int) $row['views'],
		'visitors' => (int) $row['visitors'],
	], $srcStmt->fetchAll());

	// 7. Perangkat pengunjung (pageview)
	$devStmt = $pdo->prepare(
		'SELECT device, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS visitors
		 FROM events
		 WHERE event_type = "pageview" AND event_date BETWEEN :start AND :end
		 GROUP BY device
		 ORDER BY visitors DESC'
	);
	$devStmt->execute([':start' => $startDate, ':end' => $endDate]);
	$deviceLabels = ['mobile' => 'Ponsel', 'desktop' => 'Desktop', 'tablet' => 'Tablet'];
	$devices = array_map(static function (array $row) use ($deviceLabels): array {
		$key = (string) $row['device'];
		return [
			'key' => $key,
			'label' => $deviceLabels[$key] ?? ucfirst($key),
			'views' => (int) $row['views'],
			'visitors' => (int) $row['visitors'],
		];
	}, $devStmt->fetchAll());

	// 8. Tanggal data pertama tercatat
	$firstDate = $pdo->query('SELECT MIN(event_date) FROM events')->fetchColumn();

	tiyan_send_json([
		'generatedAt' => date(DATE_ATOM),
		'user' => [
			'username' => $session['username'],
			'displayName' => $session['displayName'],
		],
		'range' => [
			'key' => $rangeKey,
			'days' => $days,
			'startDate' => $startDate,
			'endDate' => $endDate,
		],
		'siteTraffic' => [
			'firstRecordedDate' => is_string($firstDate) && $firstDate !== '' ? $firstDate : null,
			'summary' => [
				'pageviews' => $pageviews,
				'uniqueVisitors' => $uniqueVisitors,
				'waClicks' => $waClicks,
				'mapsClicks' => $mapsClicks,
				'conversionRate' => $conversionRate,
				'prevPageviews' => (int) ($prev['pageviews'] ?? 0),
				'prevUniqueVisitors' => (int) ($prev['unique_visitors'] ?? 0),
				'prevWaClicks' => (int) ($prev['wa_clicks'] ?? 0),
				'prevMapsClicks' => (int) ($prev['maps_clicks'] ?? 0),
			],
			'daily' => $daily,
			'waByBranch' => [
				['id' => 'cabang-1', 'label' => 'Cabang 1 · Grafika Barat', 'clicks' => $waBranch['cabang-1']],
				['id' => 'cabang-2', 'label' => 'Cabang 2 · Jatingaleh', 'clicks' => $waBranch['cabang-2']],
			],
			'mapsByBranch' => [
				['id' => 'cabang-1', 'label' => 'Grafika Barat', 'clicks' => $mapsBranch['cabang-1']],
				['id' => 'cabang-2', 'label' => 'Jatingaleh', 'clicks' => $mapsBranch['cabang-2']],
			],
			'waByPlacement' => $waByPlacement,
			'topServices' => $topServices,
			'sources' => $sources,
			'devices' => $devices,
		],
	]);
} catch (Throwable $e) {
	tiyan_send_json([
		'error' => 'Gagal memuat data dashboard: ' . $e->getMessage(),
	], 500);
}
