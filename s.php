<?php
// Счётчик без cookie: не пишет адрес, браузер и ничего, по чему можно узнать человека. Только «какая страница, откуда, что нажали».
// Отчёт отдаёт тому, кто знает ключ: здесь лежит только его отпечаток. Данные хранит выше папки сайта, из браузера их не открыть.
const OTPECHATOK = '4ba4f9fdd55dad6c869ca56708ff9bca8773339cf9e5166ce3a9dc5a2e40d35e';
const SOBYTIYA = ['zahod', 'stranica', 'telegram', 'pochta', 'zayavka', 'hochu'];
header('Cache-Control: no-store'); header('X-Robots-Tag: noindex');
$papka = getenv('STATISTIKA') ?: dirname(__DIR__) . '/statistika';
function konec($kod) { http_response_code($kod); exit; }
function p($k, $re) { $v = $_POST[$k] ?? ''; return is_string($v) && preg_match($re, $v) ? $v : ''; }
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $svoy = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
    if (!$svoy || strcasecmp($svoy, explode(':', $_SERVER['HTTP_HOST'] ?? '')[0])) konec(403);
    if (preg_match('~bot|crawl|spider|slurp|preview|headless|lighthouse~i', $_SERVER['HTTP_USER_AGENT'] ?? 'bot')) konec(204);
    $s = p('s', '~^[a-z]{4,10}$~'); $gde = p('p', '~^/[a-z0-9/_-]{0,60}$~D');
    if (!in_array($s, SOBYTIYA, true) || $gde === '') konec(422);
    if (!is_dir($papka) && !@mkdir($papka, 0700, true)) konec(500);
    $f = $papka . '/' . gmdate('Y-m', time() + 10800) . '.jsonl';
    if (is_file($f) && filesize($f) > 20000000) konec(507); // чтобы никто не забил диск
    $z = json_encode(['t' => time(), 's' => $s, 'p' => $gde, 'r' => p('r', '~^[a-z0-9.-]{1,60}$~D'), 'k' => p('k', '~^[a-z0-9-]{1,24}$~D'), 'd' => p('d', '~^[mk]$~D')]);
    konec(file_put_contents($f, $z . "\n", FILE_APPEND | LOCK_EX) === false ? 500 : 204);
}
if (!hash_equals(OTPECHATOK, hash('sha256', $_SERVER['HTTP_X_KEY'] ?? ''))) konec(404);
$s_ = max(0, (int)($_GET['s'] ?? 0)); $vse = [];
foreach (glob($papka . '/*.jsonl') ?: [] as $f) {
    if (strtotime(basename($f, '.jsonl') . '-01') + 33 * 86400 < $s_) continue;
    foreach (file($f, FILE_IGNORE_NEW_LINES) as $l) { $x = json_decode($l, true); if ($x && $x['t'] > $s_) $vse[] = $x; }
}
header('Content-Type: application/json'); echo json_encode(['seychas' => time(), 'sobytiya' => array_slice($vse, -20000)]);
