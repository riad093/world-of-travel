<?php
// World of Travel — réception et gestion des demandes (réservations + voyages sur mesure)
// Actions (POST JSON) : add | list | update | delete
declare(strict_types=1);
require __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function out(int $code, array $body): void { http_response_code($code); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'POST only']);

$raw = file_get_contents('php://input', false, null, 0, 64000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) out(400, ['ok' => false, 'error' => 'Invalid JSON']);
$action = $in['action'] ?? '';

function load(): array {
  if (!is_file(WOT_DATA_FILE)) return [];
  $d = json_decode((string)file_get_contents(WOT_DATA_FILE), true);
  return is_array($d) ? $d : [];
}
function save(array $list): void {
  $dir = dirname(WOT_DATA_FILE);
  if (!is_dir($dir)) mkdir($dir, 0750, true);
  file_put_contents(WOT_DATA_FILE, json_encode(array_values($list), JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
}
function auth(array $in): void {
  if (!hash_equals(WOT_ADMIN_PASSWORD, (string)($in['password'] ?? ''))) { usleep(400000); out(401, ['ok' => false, 'error' => 'Unauthorized']); }
}
function clean($v, int $max = 2000) {
  if (is_array($v)) return array_slice(array_map(fn($x) => clean($x, 200), $v), 0, 20);
  if (is_bool($v) || is_int($v) || is_float($v)) return $v;
  return mb_substr(trim((string)$v), 0, $max);
}

$fields = ['ref','type','name','phone','email','wilaya','contactBy','notes','organization','destination','destinationId','country','city',
  'package','duration','departureCity','transport','hotel','date','returnDate','flexible','adults','children','infants','participants',
  'tripType','budget','services','estimatedTotal','lang'];

switch ($action) {
  case 'add':
    $r = $in['record'] ?? null;
    if (!is_array($r) || empty($r['name']) || empty($r['phone'])) out(422, ['ok' => false, 'error' => 'Missing name/phone']);
    $rec = [];
    foreach ($fields as $f) if (array_key_exists($f, $r)) $rec[$f] = clean($r[$f]);
    $rec['type'] = in_array($rec['type'] ?? '', ['booking', 'custom'], true) ? $rec['type'] : 'booking';
    $rec['id'] = bin2hex(random_bytes(6));
    $rec['status'] = 'new';
    $rec['createdAt'] = gmdate('c');
    $list = load();
    if (count($list) > 5000) out(507, ['ok' => false, 'error' => 'Storage full']);
    $list[] = $rec;
    save($list);
    out(200, ['ok' => true, 'id' => $rec['id']]);
  case 'list':
    auth($in);
    out(200, ['ok' => true, 'records' => load()]);
  case 'update':
    auth($in);
    $patch = $in['patch'] ?? [];
    $list = load(); $found = false;
    foreach ($list as &$x) if (($x['id'] ?? '') === ($in['id'] ?? null)) {
      if (isset($patch['status']) && in_array($patch['status'], ['new','contacted','quoted','confirmed','cancelled'], true)) $x['status'] = $patch['status'];
      if (isset($patch['adminNotes'])) $x['adminNotes'] = clean($patch['adminNotes'], 4000);
      $found = true;
    }
    unset($x);
    if (!$found) out(404, ['ok' => false, 'error' => 'Not found']);
    save($list);
    out(200, ['ok' => true]);
  case 'delete':
    auth($in);
    $list = array_filter(load(), fn($x) => ($x['id'] ?? '') !== ($in['id'] ?? null));
    save($list);
    out(200, ['ok' => true]);
  default:
    out(400, ['ok' => false, 'error' => 'Unknown action']);
}
