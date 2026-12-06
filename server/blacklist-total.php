<?php
declare(strict_types=1);

ini_set('display_errors', '0');

const BLACKLIST_SOURCE = 'https://rust.sbrust.com/index.php?action=blacklist_total';
const BLACKLIST_REFRESH_SECONDS = 10;

function upstreamTotal(): ?int
{
    if (!function_exists('curl_init')) {
        return null;
    }
    $curl = curl_init(BLACKLIST_SOURCE);
    if ($curl === false) {
        return null;
    }
    curl_setopt_array($curl, [
        CURLOPT_HTTPHEADER => ['Accept: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 2,
        CURLOPT_TIMEOUT => 4,
        CURLOPT_MAXFILESIZE => 4096,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
    ]);
    $body = curl_exec($curl);
    $status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($status !== 200 || !is_string($body)) {
        return null;
    }
    $result = json_decode($body, true);
    $total = $result['total'] ?? null;
    return ($result['ok'] ?? false) === true && is_int($total) && $total >= 0 ? $total : null;
}

function currentTotal(): array
{
    // Share one upstream request across visitors in each refresh interval.
    $path = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'rustf-blacklist-' . hash('sha256', __DIR__) . '.json';
    $cache = @fopen($path, 'c+');
    if (!$cache) {
        return ['total' => null];
    }
    try {
        if (!flock($cache, LOCK_EX)) {
            return ['total' => null];
        }
        $data = json_decode(stream_get_contents($cache, 4096), true);
        $state = is_array($data) ? $data : [];
        $now = time();
        if ($now - ($state['checkedAt'] ?? 0) < BLACKLIST_REFRESH_SECONDS) {
            return $state;
        }
        $total = upstreamTotal();
        $state = [
            'checkedAt' => $now,
            'total' => $total ?? ($state['total'] ?? null),
            'stale' => $total === null,
        ];
        rewind($cache);
        if (ftruncate($cache, 0)) {
            fwrite($cache, json_encode($state));
            fflush($cache);
        }
        return $state;
    } finally {
        fclose($cache);
    }
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    http_response_code(405);
    header('Allow: GET');
    echo '{"ok":false}';
    exit;
}

$state = currentTotal();
$total = $state['total'] ?? null;
if (!is_int($total) || $total < 0) {
    http_response_code(503);
    echo '{"ok":false}';
    exit;
}
echo json_encode(['ok' => true, 'total' => $total, 'stale' => $state['stale'] ?? false]);
