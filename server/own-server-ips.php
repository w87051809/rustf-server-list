<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    http_response_code(405);
    header('Allow: GET');
    echo '{"addresses":[]}';
    exit;
}

$records = @dns_get_record('2ust.cn', DNS_A | DNS_AAAA);
$addresses = [];
foreach ($records ?: [] as $record) {
    $ip = $record['ip'] ?? $record['ipv6'] ?? '';
    if (filter_var($ip, FILTER_VALIDATE_IP)) {
        $addresses[] = strtolower($ip);
    }
}

if (!$addresses) {
    http_response_code(503);
}
echo json_encode(['addresses' => array_values(array_unique($addresses))]);
