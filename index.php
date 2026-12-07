<?php
session_start();

$petPresets = [
  'mumu' => ['name' => 'Mumu', 'icon' => '🐱'],
  'limu' => ['name' => 'Limu', 'icon' => '🐰'],
];

$roomPresets = [
  'default' => ['label' => '預設房間', 'file' => ''],
  'day'     => ['label' => '白天房間', 'file' => 'images/room/room_day.png'],
  'night'   => ['label' => '夜晚房間', 'file' => 'images/room/room_night.png'],
  'garden'  => ['label' => '花園房間', 'file' => 'images/room/room_garden.png'],
  'red'     => ['label' => '紅色房間', 'file' => 'images/room/room_red.png'],
  'pink'    => ['label' => '粉色房間', 'file' => 'images/room/room_pink.png'],
];

$todayStr = date('Y-m-d');

$default = [
  'coins'=>500, 'hunger'=>80, 'happiness'=>90, 'energy'=>75,
  'affinity'=>0,
  'affinities'=>['mumu'=>0, 'limu'=>0],
  'daysCount'=>1,
  'lastVisitDate'=>$todayStr,
  'petId'=>'mumu', 'petName'=>'Mumu',
  'petNames'=>['mumu'=>'Mumu', 'limu'=>'Limu'],
  'visitorId'=>'',
  'roomBg'=>'default',
  'theme'=>'', 'floor'=>'', 'rug'=>'',
  'left'=>'', 'right'=>'', 'hat'=>'', 'owned'=>['mumu', 'limu'], 'lastDaily'=>'',
  'lastLimuGameAt'=>0
];
if (!isset($_SESSION['pet_game'])) $_SESSION['pet_game'] = $default;
$state = &$_SESSION['pet_game'];

if (($state['petId'] ?? '') === 'poko') $state['petId'] = 'mumu';
if (($state['petId'] ?? '') === 'pipi') $state['petId'] = 'limu';
if (!isset($petPresets[$state['petId'] ?? ''])) $state['petId'] = 'mumu';

if (!isset($state['visitorId']) || !isset($petPresets[$state['visitorId']]) || $state['visitorId'] === $state['petId']) {
  $state['visitorId'] = '';
}

if (!isset($state['roomBg']) || !isset($roomPresets[$state['roomBg']])) $state['roomBg'] = 'default';
if (!isset($state['petNames']) || !is_array($state['petNames'])) {
  $state['petNames'] = $default['petNames'];
}
if (isset($state['petNames']['poko']) && !isset($state['petNames']['mumu'])) {
  $state['petNames']['mumu'] = ($state['petNames']['poko'] === 'Poko') ? 'Mumu' : $state['petNames']['poko'];
}
if (isset($state['petNames']['pipi']) && !isset($state['petNames']['limu'])) {
  $state['petNames']['limu'] = ($state['petNames']['pipi'] === 'Pipi') ? 'Limu' : $state['petNames']['pipi'];
}
$state['petNames'] = array_intersect_key($state['petNames'], $petPresets);

foreach ($petPresets as $pid => $info) {
  if (!isset($state['petNames'][$pid]) || $state['petNames'][$pid] === '') {
    $state['petNames'][$pid] = $info['name'];
  }
}
$state['petName'] = $state['petNames'][$state['petId']] ?? 'Mumu';
if (!isset($state['owned']) || !is_array($state['owned'])) $state['owned'] = ['mumu', 'limu'];
if (!isset($state['lastLimuGameAt'])) $state['lastLimuGameAt'] = 0;

if (!isset($state['affinities']) || !is_array($state['affinities'])) {
  $state['affinities'] = ['mumu' => (int)($state['affinity'] ?? 0), 'limu' => 0];
}
foreach ($petPresets as $pid => $_) {
  $state['affinities'][$pid] = max(0, min(100, (int)($state['affinities'][$pid] ?? 0)));
}
$state['affinity'] = $state['affinities'][$state['petId']] ?? 0;

if (!isset($state['daysCount']) || (int)$state['daysCount'] < 1) $state['daysCount'] = 1;
if (!isset($state['lastVisitDate']) || $state['lastVisitDate'] === '') $state['lastVisitDate'] = $todayStr;

function clampStat($n) { return max(0, min(100, (int)$n)); }

function syncDays(&$st) {
  $nowDate = date('Y-m-d');
  $lastDate = (string)($st['lastVisitDate'] ?? $nowDate);
  if ($lastDate !== $nowDate) {
    $d1 = DateTime::createFromFormat('Y-m-d', $lastDate);
    $d2 = DateTime::createFromFormat('Y-m-d', $nowDate);
    if ($d1 && $d2 && $d2 > $d1) {
      $diffDays = (int)$d1->diff($d2)->days;
      $st['daysCount'] = (int)($st['daysCount'] ?? 1) + max(1, $diffDays);
    }
    $st['lastVisitDate'] = $nowDate;
  }
}

function addAffinity(&$st, $delta, $petId = null) {
  $targetId = $petId ?: ($st['petId'] ?? 'mumu');
  if (!isset($st['affinities'][$targetId])) $st['affinities'][$targetId] = 0;
  $st['affinities'][$targetId] = clampStat((int)$st['affinities'][$targetId] + (int)$delta);
  if ($targetId === ($st['petId'] ?? 'mumu')) {
    $st['affinity'] = $st['affinities'][$targetId];
  }
}

function jsonResponse($data) {
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}

syncDays($state);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['form_rename'])) {
  $rawName = trim((string)($_POST['pet_name'] ?? ''));
  $cleanName = mb_substr($rawName, 0, 12, 'UTF-8');
  if ($cleanName !== '') {
    $curId = $state['petId'];
    $state['petNames'][$curId] = $cleanName;
    $state['petName'] = $cleanName;
  }
  header('Location: ' . $_SERVER['PHP_SELF']);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  syncDays($state);
  $input = json_decode(file_get_contents('php://input'), true) ?? [];
  $action = $input['action'] ?? '';
  $message = '完成';
  switch ($action) {
    case 'rename':
      $rawName = trim((string)($input['name'] ?? ''));
      $cleanName = mb_substr($rawName, 0, 12, 'UTF-8');
      if ($cleanName === '') jsonResponse(['ok'=>false,'message'=>'名字不能為空']);
      $curId = $state['petId'];
      $state['petNames'][$curId] = $cleanName;
      $state['petName'] = $cleanName;
      $message = '已更新名字';
      break;
    case 'select_pet':
      $targetId = preg_replace('/[^a-z0-9_-]/i', '', (string)($input['petId'] ?? ''));
      if (!isset($petPresets[$targetId])) jsonResponse(['ok'=>false,'message'=>'找不到這隻寵物']);
      if (!in_array($targetId, $state['owned'], true)) {
        $state['owned'][] = $targetId;
      }
      $state['petId'] = $targetId;
      $state['petName'] = $state['petNames'][$targetId] ?? $petPresets[$targetId]['name'];
      $state['affinity'] = $state['affinities'][$targetId] ?? 0;
      if (($state['visitorId'] ?? '') === $targetId) {
        $state['visitorId'] = '';
      }
      $message = '已切換寵物';
      break;
    case 'invite_pet':
      $guestId = preg_replace('/[^a-z0-9_-]/i', '', (string)($input['guestId'] ?? ''));
      if (!isset($petPresets[$guestId])) jsonResponse(['ok'=>false,'message'=>'找不到這隻好友']);
      if ($guestId === $state['petId']) jsonResponse(['ok'=>false,'message'=>'不能邀請自己喔']);
      $state['visitorId'] = $guestId;
      $state['happiness'] = clampStat($state['happiness'] + 5);
      addAffinity($state, 3);
      addAffinity($state, 3, $guestId);
      $guestName = $state['petNames'][$guestId] ?? $petPresets[$guestId]['name'];
      $message = "已邀請 {$guestName} 來房間玩！（好感度 +3）";
      break;
    case 'dismiss_visitor':
      $state['visitorId'] = '';
      $message = '好友已回家囉';
      break;
    case 'interact_visitor':
      if (($state['visitorId'] ?? '') === '') jsonResponse(['ok'=>false,'message'=>'目前沒有訪客']);
      $state['happiness'] = clampStat($state['happiness'] + 4);
      addAffinity($state, 4);
      addAffinity($state, 4, $state['visitorId']);
      $guestName = $state['petNames'][$state['visitorId']] ?? $petPresets[$state['visitorId']]['name'];
      $message = "和 {$guestName} 一起玩得很開心！（好感度 +4）";
      break;
    case 'select_room':
      $targetRoom = preg_replace('/[^a-z0-9_-]/i', '', (string)($input['roomBg'] ?? ''));
      if (!isset($roomPresets[$targetRoom])) jsonResponse(['ok'=>false,'message'=>'找不到這個布景']);
      $state['roomBg'] = $targetRoom;
      $message = '已切換房間布景';
      break;
    case 'pet':
      $state['happiness'] = clampStat($state['happiness'] + 8);
      $state['energy'] = clampStat($state['energy'] - 2);
      addAffinity($state, 5);
      $message = '摸摸完成（好感度 +5）';
      break;
    case 'feed':
      if ($state['coins'] < 8) jsonResponse(['ok'=>false,'message'=>'金幣不足']);
      $state['coins'] -= 8;
      $state['hunger'] = clampStat($state['hunger'] + 22);
      $state['happiness'] = clampStat($state['happiness'] + 4);
      addAffinity($state, 4);
      $message = '餵食完成（好感度 +4）';
      break;
    case 'water':
      $state['energy'] = clampStat($state['energy'] + 12);
      $state['happiness'] = clampStat($state['happiness'] + 2);
      addAffinity($state, 2);
      $message = '已喝水（好感度 +2）';
      break;
    case 'rest':
      $state['energy'] = clampStat($state['energy'] + 25);
      $state['happiness'] = clampStat($state['happiness'] + 3);
      addAffinity($state, 3);
      $message = '休息完成（好感度 +3）';
      break;
    case 'daily':
      $today = date('Y-m-d');
      if ($state['lastDaily'] === $today) jsonResponse(['ok'=>false,'message'=>'今日已領取']);
      $state['lastDaily'] = $today;
      $state['coins'] += 30;
      addAffinity($state, 6);
      $message = '獲得 30 金幣與好感度 +6';
      break;
    case 'limu_game_start':
      $state['lastLimuGameAt'] = time();
      $message = 'Limu 想玩小遊戲！';
      break;
    case 'limu_game_result':
      $won = !empty($input['won']);
      $state['lastLimuGameAt'] = time();
      if ($won) {
        $reward = 20;
        $state['coins'] = (int)$state['coins'] + $reward;
        $state['happiness'] = clampStat($state['happiness'] + 10);
        addAffinity($state, 8, 'limu');
        $message = "猜對了！獲得 {$reward} 金幣與好感度 +8";
      } else {
        $state['happiness'] = clampStat($state['happiness'] + 2);
        addAffinity($state, 2, 'limu');
        $message = '猜錯了，下次再試一次！（好感度 +2）';
      }
      break;
    case 'buy':
      $item = $input['item'] ?? [];
      $id = preg_replace('/[^a-z0-9_-]/i', '', $item['id'] ?? '');
      $price = max(0, (int)($item['price'] ?? 0));
      $type = $item['type'] ?? '';
      $value = $item['value'] ?? '';
      $foodTypes = ['food','drink'];
      $allowed = ['theme','floor','hat','food','drink'];
      if (!in_array($type, $allowed, true)) jsonResponse(['ok'=>false,'message'=>'無效的物品']);
      $isFood = in_array($type, $foodTypes, true);
      if (!$isFood && in_array($id, $state['owned'], true)) {
        if ($type === 'hat') $state['hat'] = ($state['hat'] === $value) ? '' : $value;
        else $state[$type] = $value;
        addAffinity($state, 1);
        $message = '已套用';
        break;
      }
      if ($state['coins'] < $price) jsonResponse(['ok'=>false,'message'=>'金幣不足']);
      $state['coins'] -= $price;
      if (!$isFood) $state['owned'][] = $id;
      if ($type === 'food') {
        $state['hunger'] = clampStat($state['hunger'] + (int)($item['amount'] ?? 20));
        $state['happiness'] = clampStat($state['happiness'] + 5);
        addAffinity($state, 3);
      } elseif ($type === 'drink') {
        $state['energy'] = clampStat($state['energy'] + (int)($item['amount'] ?? 15));
        $state['happiness'] = clampStat($state['happiness'] + 3);
        addAffinity($state, 2);
      } elseif ($type === 'hat') {
        $state['hat'] = $value;
        addAffinity($state, 3);
      } else {
        $state[$type] = $value;
        addAffinity($state, 2);
      }
      $message = $isFood ? '已使用（好感度提升）' : '已購買（好感度提升）';
      break;
    case 'random':
      $state['theme'] = ['', 'theme-lavender', 'theme-peach'][array_rand(['a','b','c'])];
      $state['floor'] = ['', 'floor-wood', 'floor-stone'][array_rand(['a','b','c'])];
      $message = '已隨機切換色調';
      break;
    case 'tick':
      $state['hunger'] = clampStat($state['hunger'] - 1);
      $state['energy'] = clampStat($state['energy'] - 1);
      if ($state['hunger'] < 30) $state['happiness'] = clampStat($state['happiness'] - 1);
      $message = '狀態已更新';
      break;
    default:
      jsonResponse(['ok'=>false,'message'=>'找不到這個操作']);
  }
  jsonResponse(['ok'=>true,'message'=>$message,'state'=>$state]);
}
$state = $_SESSION['pet_game'];
$initialRoomSrc = $roomPresets[$state['roomBg']]['file'] ?? '';
$isCustomRoom = ($state['roomBg'] !== 'default');
$initialDeskSrc = 'images/room/' . htmlspecialchars($state['petId'], ENT_QUOTES, 'UTF-8') . 'desk.png';
$hasVisitor = ($state['visitorId'] !== '' && isset($petPresets[$state['visitorId']]));
$initialVisitorName = $hasVisitor ? ($state['petNames'][$state['visitorId']] ?? $petPresets[$state['visitorId']]['name']) : '';
?>
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f6f5ef">
  <title>My Little Space — 桌寵小日常</title>
  <link rel="stylesheet" href="assets/css/style.css">
  <style>
    .days-pill {
      background: #edf2e9;
      border: 1px solid #d5e0cf;
      border-radius: 30px;
      padding: 9px 14px;
      color: #5d7259;
      font-weight: 700;
    }
    .affinity-meter i {
      background: #e3a6b4 !important;
    }
    .affinity-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
      font-size: 10px;
      color: #8c9489;
    }
    .affinity-rank {
      color: #8b5d69;
      background: #faeff2;
      border: 1px solid #ecd6dc;
      border-radius: 10px;
      padding: 2px 8px;
      font-weight: 600;
    }
    .rename-form {
      display: flex;
      gap: 6px;
      margin-top: 8px;
      align-items: center;
    }
    .rename-form input {
      font: inherit;
      font-size: 12px;
      padding: 5px 8px;
      border: 1px solid #d5ddd0;
      border-radius: 8px;
      background: #fff;
      color: #343b35;
      width: 120px;
    }
    .rename-form button {
      border: 1px solid #dce4d8;
      background: #edf2e9;
      color: #61755e;
      border-radius: 8px;
      padding: 5px 10px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }
    .pet-selector-card { padding: 18px 22px; }
    .pet-selector-list {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-top: 12px;
    }
    .pet-pick-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1px solid #eeeee7;
      background: #fffefa;
      color: #343b35;
      border-radius: 11px;
      padding: 8px 10px;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .pet-pick-btn.active {
      background: #e9efe5;
      border-color: #b5c6ac;
      font-weight: 600;
    }
    .pet-pick-btn span.tag {
      font-size: 10px;
      color: #71856f;
    }
    .invite-controls {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      flex-wrap: wrap;
    }
    .invite-btn {
      flex: 1;
      min-width: 120px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1px solid #dce4d8;
      background: #f5f8f2;
      color: #465a43;
      border-radius: 11px;
      padding: 9px 12px;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s;
    }
    .invite-btn:hover {
      background: #e9efe5;
      border-color: #b5c6ac;
    }
    .invite-btn.visiting {
      background: #e9efe5;
      border-color: #9cb391;
    }
    .invite-leave-btn {
      border: 1px solid #e6dcd8;
      background: #fdf7f5;
      color: #8a5a50;
      border-radius: 11px;
      padding: 9px 12px;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .invite-leave-btn:hover {
      background: #f7eae6;
    }
    .room-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
      display: none;
    }
    .room-bg-img.active {
      display: block;
    }
    .room-scene {
      overflow: hidden;
      user-select: none;
    }
    .room-scene .floor,
    .room-scene .pet-wrap,
    .room-scene .visitor-wrap,
    .room-scene .room-desk,
    .room-scene .desk-gif-stage,
    .room-scene .room-caption {
      position: absolute;
    }
    .room-scene.custom-room .floor {
      display: none !important;
    }

    /* 人物移動與貼近陰影設定 */
    .room-scene .pet-wrap {
      left: 36%;
      bottom: 36px;
      margin-top: 0;
      height: auto;
      z-index: 4;
      cursor: grab;
      touch-action: none;
      will-change: left, bottom;
    }
    .room-scene .pet-wrap.dragging {
      cursor: grabbing;
      z-index: 8;
    }
    .room-scene .pet-wrap.hidden-for-desk {
      opacity: 0;
      pointer-events: none;
    }
    .room-scene .pet-shadow {
      position: relative;
      bottom: 0;
      order: 2;
      margin-top: -10px;
      width: 108px;
      height: 18px;
      transition: opacity 0.15s ease;
    }
    .room-scene .pet-wrap.dragging .pet-shadow {
      opacity: 0;
      visibility: hidden;
    }
    .room-scene .pet-image-wrap {
      order: 1;
      margin-top: 0;
      width: 146px;
      height: 128px;
      cursor: grab;
    }
    .room-scene .pet-image {
      object-fit: contain;
      object-position: bottom center;
    }
    .room-scene .pet-wrap.dragging .pet-image-wrap {
      cursor: grabbing;
      animation: none;
    }
    .room-scene .pet-name {
      order: 3;
      margin-top: 6px;
    }
    .room-scene .speech-bubble {
      top: -28px;
      right: -56px;
    }

    /* 受邀訪客人物樣式 */
    .room-scene .visitor-wrap {
      left: 62%;
      bottom: 42px;
      transform: translateX(-50%);
      width: 140px;
      display: none;
      flex-direction: column;
      align-items: center;
      z-index: 3;
      cursor: pointer;
      will-change: left;
    }
    .room-scene .visitor-wrap.active {
      display: flex;
    }
    .room-scene .visitor-image-wrap {
      position: relative;
      width: 136px;
      height: 120px;
      display: grid;
      place-items: center;
      animation: bob 3.2s ease-in-out infinite;
    }
    .room-scene .visitor-image {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom center;
      display: block;
    }
    .room-scene .visitor-shadow {
      margin-top: -10px;
      width: 98px;
      height: 16px;
      border-radius: 50%;
      background: #737e6b22;
    }
    .room-scene .visitor-name {
      font-size: 11px;
      font-weight: 700;
      color: #5b6d58;
      margin-top: 5px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .room-scene .visitor-badge {
      font-size: 9px;
      background: #edf2e9;
      border: 1px solid #d5e0cf;
      color: #5d7259;
      border-radius: 8px;
      padding: 1px 5px;
    }
    .room-scene .visitor-bubble {
      position: absolute;
      top: -26px;
      left: 50%;
      transform: translateX(-50%);
      background: #fffefa;
      border: 1px solid #e6ece2;
      color: #4f614d;
      padding: 5px 9px;
      border-radius: 10px;
      font-size: 10px;
      box-shadow: 0 4px 12px #0000000c;
      white-space: nowrap;
      z-index: 6;
    }

    /* 右下角桌子物件：與人物同比例 (146px × 128px) */
    .room-desk {
      right: 22px;
      bottom: 58px;
      width: 146px;
      height: 128px;
      z-index: 3;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      pointer-events: none;
      user-select: none;
    }
    .room-desk.desk-hidden {
      display: none;
    }
    .room-desk img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom center;
      display: block;
    }
    .room-desk-fallback {
      font-size: 86px;
      line-height: 1;
      display: none;
    }
    .room-desk.fallback .room-desk-fallback {
      display: block;
    }

    /* 觸碰桌子後取代桌子的 GIF 舞台：與人物及桌子同比例 (146px × 128px) */
    .desk-gif-stage {
      right: 22px;
      bottom: 58px;
      width: 146px;
      height: 128px;
      z-index: 5;
      display: none;
      align-items: flex-end;
      justify-content: center;
      pointer-events: none;
    }
    .desk-gif-stage.active {
      display: flex;
    }
    .desk-gif-stage img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom center;
      display: block;
    }

    .welcome-actions {
      display: flex;
      gap: 10px;
      align-items: center;
      flex-wrap: wrap;
    }
    .game-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      background: #e9efe5;
      border: 1px solid #cbd8c5;
      color: #4f644c;
      border-radius: 30px;
      padding: 11px 16px;
      font-size: 12px;
      font-weight: 600;
      transition: background 0.2s, transform 0.2s;
    }
    .game-link-btn:hover {
      background: #dce6d6;
      transform: translateY(-1px);
    }

    /* 參照附件手繪草圖風格的 Limu 互動小遊戲彈窗 */
    .guess-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(36, 42, 37, 0.45);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 100;
    }
    .guess-modal-backdrop.show {
      display: flex;
    }
    .guess-window {
      position: relative;
      width: 100%;
      max-width: 400px;
      background: #fffefa;
      color: #222622;
      border: 3px solid #222622;
      border-radius: 26px 30px 24px 28px;
      box-shadow: 6px 8px 0 #222622;
      padding: 18px 22px 24px;
    }
    .guess-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 18px;
      min-height: 36px;
    }
    .guess-title {
      flex: 1;
      text-align: center;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 2px;
      padding-left: 28px;
    }
    .guess-close-btn {
      width: 32px;
      height: 32px;
      border: 2.5px solid #222622;
      border-radius: 10px;
      background: #fffefa;
      color: #222622;
      font-size: 18px;
      font-weight: 700;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .guess-close-btn:hover {
      background: #f1efe6;
    }
    .guess-boxes {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 18px;
    }
    .guess-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .guess-box-btn {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      border: 2.5px solid #222622;
      border-radius: 22px 25px 20px 24px;
      background: #f9f8f2;
      padding: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: transform 0.14s ease, background 0.14s ease;
    }
    .guess-box-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      background: #f2f5ef;
    }
    .guess-box-btn:disabled {
      cursor: default;
    }
    .guess-box-btn img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    .guess-box-label {
      position: absolute;
      bottom: 8px;
      right: 10px;
      font-size: 13px;
      font-weight: 700;
      background: rgba(255, 254, 250, 0.88);
      border: 1.5px solid #222622;
      border-radius: 8px;
      padding: 1px 7px;
      pointer-events: none;
    }
    .guess-bar {
      width: 78%;
      height: 24px;
      background: #1c1f1c;
      border-radius: 4px;
    }
    .guess-replay-btn {
      margin: 18px auto 0;
      display: none;
      border: 2px solid #222622;
      background: #e9efe5;
      color: #222622;
      border-radius: 12px;
      padding: 7px 16px;
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .guess-replay-btn.show {
      display: block;
    }

    @media (max-width: 560px) {
      .room-scene .pet-image-wrap {
        width: 130px;
        height: 120px;
      }
      .room-desk {
        right: 12px;
        bottom: 46px;
        width: 130px;
        height: 120px;
      }
      .desk-gif-stage {
        right: 12px;
        bottom: 46px;
        width: 130px;
        height: 120px;
      }
      .room-scene .visitor-wrap {
        width: 112px;
        bottom: 34px;
      }
      .room-scene .visitor-image-wrap {
        width: 112px;
        height: 98px;
      }
      .guess-boxes {
        gap: 12px;
      }
    }
  </style>
</head>
<body>
<div class="app-shell">
  <header class="topbar">
    <a class="brand" href="#"><span class="brand-mark">✳</span><span>my little <b>space</b></span></a>
    <div class="topbar-right">
      <span class="date-label"><?= htmlspecialchars(date('n月j日 · D'), ENT_QUOTES, 'UTF-8') ?></span>
      <div class="days-pill">🗓️ 已陪伴 <span id="daysCount"><?= (int)$state['daysCount'] ?></span> 天</div>
      <a class="game-link-btn" href="2048.php" style="padding: 8px 14px;">🎮 玩 2048 賺金幣</a>
      <div class="coin-pill">✦ <span id="coinCount"><?= (int)$state['coins'] ?></span></div>
    </div>
  </header>
  <main>
    <section class="welcome-row">
      <div>
        <p class="eyebrow">YOUR LITTLE CORNER</p>
        <h1>桌寵小遊戲<span>☁</span></h1>
        <p class="subheading">拖曳移動位置；點擊或按「摸摸」進行互動。</p>
      </div>
      <div class="welcome-actions">
        <a class="game-link-btn" href="2048.php">✦ 前往 2048 小遊戲</a>
        <button class="quiet-button" id="dailyBtn">每日簽到 <span>＋</span></button>
      </div>
    </section>
    <section class="dashboard">
      <div class="room-panel panel">
        <div class="panel-heading room-heading">
          <div><p class="eyebrow">MY ROOM</p><h2>房間</h2></div>
          <button class="icon-button" id="randomRoomBtn" title="隨機色調">✧</button>
        </div>
        <div class="room-scene <?= htmlspecialchars(trim($state['theme'].' '.$state['floor'].($isCustomRoom ? ' custom-room' : '')), ENT_QUOTES, 'UTF-8') ?>" id="roomScene">
          <img
            class="room-bg-img<?= ($isCustomRoom && $initialRoomSrc !== '') ? ' active' : '' ?>"
            id="roomBgImg"
            src="<?= ($isCustomRoom && $initialRoomSrc !== '') ? htmlspecialchars($initialRoomSrc, ENT_QUOTES, 'UTF-8') : '' ?>"
            alt="房間布景"
          >
          <div class="floor"></div>

          <!-- 右下角桌子物件 (limudesk.png / mumudesk.png) -->
          <div class="room-desk" id="roomDesk">
            <img
              id="deskImg"
              src="<?= $initialDeskSrc ?>"
              alt="桌子"
            >
            <span class="room-desk-fallback" aria-hidden="true">🪑</span>
          </div>

          <!-- 觸碰桌子後取代桌子的 GIF 舞台 -->
          <div class="desk-gif-stage" id="deskGifStage">
            <img id="deskGifImg" src="" alt="桌子互動動畫">
          </div>

          <!-- 受邀來房間作客的 Limu / Mumu -->
          <div class="visitor-wrap<?= $hasVisitor ? ' active' : '' ?>" id="visitorWrap" role="button" tabindex="0" aria-label="與訪客互動">
            <div class="visitor-bubble" id="visitorBubble">來找你玩囉！</div>
            <div class="visitor-image-wrap">
              <img
                class="visitor-image"
                id="visitorImage"
                src="<?= $hasVisitor ? ('images/pet/' . htmlspecialchars($state['visitorId'], ENT_QUOTES, 'UTF-8') . 'left.gif') : '' ?>"
                alt="訪客寵物"
              >
            </div>
            <div class="visitor-shadow"></div>
            <div class="visitor-name">
              <span id="visitorNameDisplay"><?= htmlspecialchars($initialVisitorName, ENT_QUOTES, 'UTF-8') ?></span>
              <span class="visitor-badge">訪客</span>
            </div>
          </div>

          <!-- 主人寵物人物 -->
          <div class="pet-wrap" id="petWrap">
            <div class="pet-image-wrap" id="pet" role="button" tabindex="0" aria-label="拖曳移動或點擊摸摸">
              <?php if ($state['hat']): ?><span class="hat"><?= htmlspecialchars($state['hat'], ENT_QUOTES, 'UTF-8') ?></span><?php endif; ?>
              <img class="pet-image loaded" id="petImage" src="images/pet/<?= htmlspecialchars($state['petId'], ENT_QUOTES, 'UTF-8') ?>right.gif" alt="寵物">
            </div>
            <div class="pet-shadow"></div>
            <div class="pet-name" id="petNameDisplay"><?= htmlspecialchars($state['petName'], ENT_QUOTES, 'UTF-8') ?></div>
            <div class="speech-bubble" id="speechBubble">散步中</div>
          </div>

          <div class="room-caption"><span>✦</span> my little space</div>
        </div>
        <div class="room-toolbar">
          <div><span class="online-dot"></span><span id="roomMessage">散步中</span></div>
          <button class="text-button" data-tab="decorate">佈置 <span>↗</span></button>
        </div>
      </div>
      <aside class="side-column">
        <section class="panel pet-card">
          <div class="panel-heading">
            <div><p class="eyebrow">STATUS</p><h2>狀態</h2></div>
            <span class="status-tag" id="moodTag">正常</span>
          </div>
          <div class="pet-card-intro">
            <div class="mini-pet">🐾</div>
            <div>
              <h3 id="petCardName" style="margin:0 0 4px;"><?= htmlspecialchars($state['petName'], ENT_QUOTES, 'UTF-8') ?></h3>
              <form class="rename-form" method="POST" action="">
                <input type="text" name="pet_name" maxlength="12" value="<?= htmlspecialchars($state['petName'], ENT_QUOTES, 'UTF-8') ?>" placeholder="新名字">
                <button type="submit" name="form_rename" value="1">改名</button>
              </form>
            </div>
          </div>
          <div class="stat-list">
            <div class="stat-row"><div class="stat-label">🍓 飽食</div><div class="meter"><i id="hungerBar" style="width:<?= (int)$state['hunger'] ?>%"></i></div><b id="hungerValue"><?= (int)$state['hunger'] ?>%</b></div>
            <div class="stat-row"><div class="stat-label">♡ 心情</div><div class="meter mood-meter"><i id="happinessBar" style="width:<?= (int)$state['happiness'] ?>%"></i></div><b id="happinessValue"><?= (int)$state['happiness'] ?>%</b></div>
            <div class="stat-row"><div class="stat-label">☼ 體力</div><div class="meter energy-meter"><i id="energyBar" style="width:<?= (int)$state['energy'] ?>%"></i></div><b id="energyValue"><?= (int)$state['energy'] ?>%</b></div>
            <div>
              <div class="stat-row"><div class="stat-label">💞 好感度</div><div class="meter affinity-meter"><i id="affinityBar" style="width:<?= (int)$state['affinity'] ?>%"></i></div><b id="affinityValue"><?= (int)$state['affinity'] ?>%</b></div>
              <div class="affinity-meta">
                <span>累積 <strong id="cardDaysCount"><?= (int)$state['daysCount'] ?></strong> 天</span>
                <span class="affinity-rank" id="affinityRank">初識</span>
              </div>
            </div>
          </div>
          <div class="interaction-grid">
            <button class="action-button primary" id="petBtn"><span>♡</span>摸摸</button>
            <button class="action-button" id="feedBtn"><span>🍓</span>餵食</button>
            <button class="action-button" id="waterBtn"><span>💧</span>喝水</button>
            <button class="action-button" id="restBtn"><span>☾</span>休息</button>
          </div>
        </section>

        <section class="panel pet-selector-card">
          <div class="panel-heading">
            <div><p class="eyebrow">PETS</p><h2>寵物清單</h2></div>
            <span class="tiny-sparkle">✦</span>
          </div>
          <div class="pet-selector-list" id="petSelectorList"></div>
        </section>

        <section class="panel pet-selector-card">
          <div class="panel-heading">
            <div><p class="eyebrow">INVITE</p><h2>邀請好友來房間</h2></div>
            <span class="tiny-sparkle">♡</span>
          </div>
          <div class="invite-controls" id="inviteControls"></div>
        </section>

        <section class="panel pet-selector-card">
          <div class="panel-heading">
            <div><p class="eyebrow">ROOMS</p><h2>房間布景</h2></div>
            <span class="tiny-sparkle">✦</span>
          </div>
          <div class="pet-selector-list" id="roomSelectorList"></div>
        </section>
      </aside>
    </section>
    <section class="bottom-section">
      <div class="section-title"><div><p class="eyebrow">ITEMS</p><h2>物品與佈置</h2></div><p>點擊購買或切換</p></div>
      <div class="tabs">
        <button class="tab active" data-tab="decorate">房間色調</button>
        <button class="tab" data-tab="wardrobe">配件</button>
        <button class="tab" data-tab="shop">食物</button>
      </div>
      <div class="tab-content panel" id="tabContent"></div>
    </section>
  </main>
  <footer><span>MY LITTLE SPACE</span><span>PHP DESKTOP PET GAME</span></footer>
</div>

<!-- 參照附件手繪草圖樣式的 Limu 互動小遊戲視窗 -->
<div class="guess-modal-backdrop" id="guessModal" role="dialog" aria-modal="true" aria-labelledby="guessTitle">
  <div class="guess-window">
    <div class="guess-header">
      <div class="guess-title" id="guessTitle">猜猜看 1 還是 2</div>
      <button type="button" class="guess-close-btn" id="guessCloseBtn" aria-label="關閉">×</button>
    </div>
    <div class="guess-boxes">
      <div class="guess-slot">
        <button type="button" class="guess-box-btn" id="guessBox1" data-box="1">
          <img id="guessImg1" src="" alt="框框 1">
          <span class="guess-box-label">1</span>
        </button>
        <div class="guess-bar"></div>
      </div>
      <div class="guess-slot">
        <button type="button" class="guess-box-btn" id="guessBox2" data-box="2">
          <img id="guessImg2" src="" alt="框框 2">
          <span class="guess-box-label">2</span>
        </button>
        <div class="guess-bar"></div>
      </div>
    </div>
    <button type="button" class="guess-replay-btn" id="guessReplayBtn">再玩一次</button>
  </div>
</div>

<div class="toast" id="toast" role="status"></div>

<script>
window.GAME_STATE = <?= json_encode($state, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;

const DEFAULT_IMAGES = {
  idle: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><ellipse cx="66" cy="120" rx="8" ry="5" fill="#e9c4b8"/><ellipse cx="134" cy="120" rx="8" ry="5" fill="#e9c4b8"/><path d="M94 118 Q100 124 106 118" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/></svg>`),
  happy: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="110" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><path d="M73 105 Q80 96 87 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 105 Q120 96 127 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><ellipse cx="66" cy="116" rx="9" ry="6" fill="#e6a89c"/><ellipse cx="134" cy="116" rx="9" ry="6" fill="#e6a89c"/><path d="M92 114 Q100 126 108 114 Z" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><text x="148" y="65" font-size="22" fill="#d48c84">♥</text></svg>`),
  eat: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="8" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><circle cx="100" cy="142" r="12" fill="#e06d6d"/><path d="M95 130 L100 125 L105 130" fill="none" stroke="#71856f" stroke-width="3"/></svg>`),
  drink: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="7" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><path d="M145 92 Q155 104 145 112 Q135 104 145 92 Z" fill="#8ec5e8" stroke="#343b35" stroke-width="2.5"/></svg>`),
  sleep: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="122" rx="62" ry="46" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="82" r="16" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="82" r="16" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><path d="M73 116 L87 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 116 L127 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M95 126 Q100 130 105 126" fill="none" stroke="#343b35" stroke-width="3" stroke-linecap="round"/><text x="142" y="75" font-size="18" fill="#71856f" font-weight="bold">zZ</text></svg>`)
};

const state = window.GAME_STATE;
if (!state.petNames || typeof state.petNames !== "object") {
  state.petNames = { mumu: "Mumu", limu: "Limu" };
}
if (!state.affinities || typeof state.affinities !== "object") {
  state.affinities = { mumu: Number(state.affinity || 0), limu: 0 };
}
if (!state.daysCount) state.daysCount = 1;
if (!state.roomBg) state.roomBg = "default";
if (!state.lastLimuGameAt) state.lastLimuGameAt = 0;
if (!state.visitorId) state.visitorId = "";

const $ = id => document.getElementById(id);
let toastTimer, petImageTimer, visitorBubbleTimer;

const petList = [
  { id: "mumu", name: "Mumu", icon: "🐱" },
  { id: "limu", name: "Limu", icon: "🐰" }
];

const roomList = [
  { id: "default", name: "預設房間", icon: "🏠" },
  { id: "day",     name: "白天房間", icon: "☀️" },
  { id: "night",   name: "夜晚房間", icon: "🌙" },
  { id: "garden",  name: "花園房間", icon: "🌿" },
  { id: "red",     name: "紅色房間", icon: "🟥" },
  { id: "pink",    name: "粉色房間", icon: "🩷" }
];

const catalog = {
  decorate: [
    {id:"lavender",name:"淡紫牆面",visual:"💜",price:35,type:"theme",value:"theme-lavender",desc:"牆色切換"},
    {id:"peach",name:"暖米牆面",visual:"🍑",price:35,type:"theme",value:"theme-peach",desc:"牆色切換"},
    {id:"wood",name:"木地板",visual:"🪵",price:25,type:"floor",value:"floor-wood",desc:"地板材質"},
    {id:"stone",name:"灰地板",visual:"◻️",price:25,type:"floor",value:"floor-stone",desc:"地板材質"}
  ],
  wardrobe: [
    {id:"bow",name:"蝴蝶結",visual:"🎀",price:20,type:"hat",value:"🎀",desc:"頭飾"},
    {id:"crown",name:"皇冠",visual:"👑",price:45,type:"hat",value:"👑",desc:"頭飾"},
    {id:"flowerhat",name:"小花",visual:"🌼",price:25,type:"hat",value:"🌼",desc:"頭飾"},
    {id:"beret",name:"帽子",visual:"🧢",price:35,type:"hat",value:"🧢",desc:"頭飾"}
  ],
  shop: [
    {id:"snack",name:"蛋糕",visual:"🍰",price:12,type:"food",amount:25,desc:"飽食 +25"},
    {id:"berry",name:"莓果",visual:"🍓",price:8,type:"food",amount:18,desc:"飽食 +18"},
    {id:"milk",name:"牛奶",visual:"🥛",price:10,type:"drink",amount:20,desc:"體力 +20"},
    {id:"cookie",name:"餅乾",visual:"🍪",price:15,type:"food",amount:30,desc:"飽食 +30"}
  ]
};

function getAffinityRank(score) {
  const n = Number(score || 0);
  if (n >= 85) return "靈魂夥伴";
  if (n >= 60) return "摯友";
  if (n >= 35) return "默契";
  if (n >= 15) return "熟絡";
  return "初識";
}

// ===== 主人寵物走動 & 滑鼠拖曳（移動與摸摸完全區隔） & 桌子碰撞事件 & Limu 小遊戲 =====
let petPosPercent = 36;
let petBottomPx = 36;
let petTargetPercent = 65;
let petFacing = "right";
let isMoving = false;
let isBusyAction = false;
let isDeskReplacing = false;
let isLimuGameActive = false;

// 拖曳與點擊區隔狀態
let isPointerDownOnPet = false;
let isDraggingPet = false;
let dragMovedDistance = 0;
let dragStartX = 0;
let dragStartY = 0;
let dragOriginLeftPx = 0;
let dragOriginBottomPx = 36;
let suppressNextPetClickUntil = 0;

let walkPauseTimer = null;
let deskReplaceTimer = null;
let deskCooldownUntil = 0;
let wasTouchingDesk = false;

// ===== 受邀訪客獨立走動與人物互相觸碰互動變數 =====
let visitorPosPercent = 64;
let visitorTargetPercent = 28;
let visitorFacing = "left";
let visitorIsMoving = false;
let isMutualInteracting = false;
let visitorPauseTimer = null;
let mutualInteractTimer = null;
let mutualCooldownUntil = 0;
let wasTouchingPet = false;

const DRAG_THRESHOLD_PX = 10;
const DESK_TRIGGER_CHANCE = 0.55;
const DESK_REPLACE_DURATION = 1000;
const DESK_COOLDOWN_MS = 5000;
const LIMU_GAME_INTERVAL_SEC = 3 * 3600;
const MUTUAL_INTERACT_DURATION = 2000;
const MUTUAL_COOLDOWN_MS = 4500;

function getNormalRoomStatusText() {
  if (state.visitorId && state.petNames[state.visitorId]) {
    return `與 ${state.petNames[state.visitorId]} 一起散步中`;
  }
  return state.happiness > 65 ? "散步中" : "需要照顧";
}

function resetDeskStatusToNormal() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting) return;
  const normalText = getNormalRoomStatusText();
  $("speechBubble").textContent = state.happiness > 65 ? "散步中" : "需要照顧";
  $("roomMessage").textContent = normalText;
}

function setImgWithFallback(imgEl, candidates, fallbackSrc) {
  if (!imgEl || !candidates.length) return;
  let idx = 0;
  function tryNext() {
    if (idx >= candidates.length) {
      imgEl.onerror = null;
      if (fallbackSrc) imgEl.src = fallbackSrc;
      return;
    }
    const nextUrl = candidates[idx++];
    imgEl.onerror = tryNext;
    imgEl.src = nextUrl;
  }
  tryNext();
}

function applyInteractPng(imgEl, charId) {
  if (!imgEl || !charId) return;
  const candidates = [
    `images/pet/${charId}interact.png`,
    `images/pet/${charId}_interact.png`,
    `images/pet/${charId}happy.gif`,
    `images/pet/${charId}_happy.png`
  ];
  imgEl.dataset.currentSrc = candidates[0];
  setImgWithFallback(imgEl, candidates, DEFAULT_IMAGES.happy);
}

function updateDeskImage() {
  const deskEl = $("roomDesk");
  const deskImg = $("deskImg");
  if (!deskEl || !deskImg) return;
  const prefix = state.petId || "mumu";
  const primaryPath = `images/room/${prefix}desk.png`;

  deskEl.classList.remove("fallback");
  deskImg.style.display = "block";
  deskImg.onerror = () => {
    deskImg.style.display = "none";
    deskEl.classList.add("fallback");
  };
  deskImg.src = primaryPath;
}

function applyWalkGif() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting) return;
  const img = $("petImage");
  if (!img) return;
  const prefix = state.petId || "mumu";
  const filePath = `images/pet/${prefix}${petFacing}.gif`;

  if (!img.dataset.currentSrc || img.dataset.currentSrc !== filePath) {
    img.dataset.currentSrc = filePath;
    img.onerror = () => {
      img.onerror = null;
      img.src = DEFAULT_IMAGES.idle;
    };
    img.src = filePath;
  }
}

function applyVisitorWalkGif() {
  const guestId = state.visitorId || "";
  if (!guestId) return;
  if (isMutualInteracting) {
    applyInteractPng($("visitorImage"), guestId);
    return;
  }
  const img = $("visitorImage");
  if (!img) return;
  const filePath = `images/pet/${guestId}${visitorFacing}.gif`;

  if (!img.dataset.currentSrc || img.dataset.currentSrc !== filePath) {
    img.dataset.currentSrc = filePath;
    img.onerror = () => {
      img.onerror = null;
      img.src = DEFAULT_IMAGES.idle;
    };
    img.src = filePath;
  }
}

function pickNextVisitorTarget() {
  if (!state.visitorId || isMutualInteracting) return;
  let next = 18 + Math.random() * 58;
  if (Math.abs(next - visitorPosPercent) < 14) {
    next = visitorPosPercent > 50 ? 20 + Math.random() * 18 : 58 + Math.random() * 16;
  }
  visitorTargetPercent = next;
  visitorFacing = visitorTargetPercent < visitorPosPercent ? "left" : "right";
  visitorIsMoving = true;
  applyVisitorWalkGif();
}

function triggerMutualInteraction() {
  const guestId = state.visitorId || "";
  const hostId = state.petId || "mumu";
  if (!guestId || isMutualInteracting || isDeskReplacing || isLimuGameActive || isBusyAction) return;

  isMutualInteracting = true;
  isMoving = false;
  visitorIsMoving = false;
  clearTimeout(walkPauseTimer);
  clearTimeout(visitorPauseTimer);
  clearTimeout(mutualInteractTimer);

  const guestName = state.petNames[guestId] || guestId;
  const hostName = state.petName || hostId;

  applyInteractPng($("petImage"), hostId);
  applyInteractPng($("visitorImage"), guestId);

  $("speechBubble").textContent = `和 ${guestName} 互動中♡`;
  $("visitorBubble").textContent = `和 ${hostName} 互動中♡`;
  $("roomMessage").textContent = `${hostName} 與 ${guestName} 正在互動`;

  mutualCooldownUntil = Date.now() + MUTUAL_INTERACT_DURATION + MUTUAL_COOLDOWN_MS;

  mutualInteractTimer = setTimeout(() => {
    isMutualInteracting = false;
    $("petImage").dataset.currentSrc = "";
    $("visitorImage").dataset.currentSrc = "";
    $("visitorBubble").textContent = "來找你玩囉！";

    if (!isDraggingPet && !isDeskReplacing && !isLimuGameActive && !isBusyAction) {
      applyWalkGif();
      resetDeskStatusToNormal();
      petTargetPercent = petPosPercent > 50 ? 22 + Math.random() * 18 : 64 + Math.random() * 16;
      petFacing = petTargetPercent < petPosPercent ? "left" : "right";
      isMoving = true;
      applyWalkGif();
    }

    if (state.visitorId) {
      applyVisitorWalkGif();
      visitorTargetPercent = visitorPosPercent > 50 ? 24 + Math.random() * 18 : 62 + Math.random() * 16;
      visitorFacing = visitorTargetPercent < visitorPosPercent ? "left" : "right";
      visitorIsMoving = true;
      applyVisitorWalkGif();
    }
  }, MUTUAL_INTERACT_DURATION);
}

function checkMutualTouch() {
  if (!state.visitorId || isMutualInteracting || isDeskReplacing || isLimuGameActive || isBusyAction) return;
  const petEl = $("pet");
  const visitorEl = $("visitorWrap");
  if (!petEl || !visitorEl || !visitorEl.classList.contains("active")) return;

  const pRect = petEl.getBoundingClientRect();
  const vRect = visitorEl.getBoundingClientRect();

  const horizontalOverlap = (pRect.right - 24) >= (vRect.left + 24) && (pRect.left + 24) <= (vRect.right - 24);
  const verticalOverlap = (pRect.bottom - 10) >= (vRect.top + 20) && (pRect.top + 20) <= (vRect.bottom + 10);
  const touching = horizontalOverlap && verticalOverlap;

  if (touching && !wasTouchingPet && Date.now() >= mutualCooldownUntil) {
    wasTouchingPet = true;
    triggerMutualInteraction();
  } else if (!touching) {
    wasTouchingPet = false;
  }
}

function applyDragMoveImage() {
  const img = $("petImage");
  if (!img) return;
  const prefix = state.petId || "mumu";
  const movePath = `images/pet/${prefix}move.png`;
  if (img.dataset.currentSrc !== movePath) {
    img.dataset.currentSrc = movePath;
    setImgWithFallback(
      img,
      [movePath, `images/pet/${prefix}_move.png`],
      DEFAULT_IMAGES.happy
    );
  }
}

function preparePetPointerDown(clientX, clientY) {
  if (isDeskReplacing || isLimuGameActive) return;
  const scene = $("roomScene");
  const wrap = $("petWrap");
  if (!scene || !wrap) return;

  const sceneRect = scene.getBoundingClientRect();
  const wrapRect = wrap.getBoundingClientRect();

  isPointerDownOnPet = true;
  isDraggingPet = false;
  dragMovedDistance = 0;
  dragStartX = clientX;
  dragStartY = clientY;
  dragOriginLeftPx = (wrapRect.left + wrapRect.width / 2) - sceneRect.left;
  dragOriginBottomPx = sceneRect.bottom - wrapRect.bottom;
}

function enterMoveMode() {
  if (isDraggingPet) return;
  const wrap = $("petWrap");
  if (!wrap) return;

  isDraggingPet = true;
  isMutualInteracting = false;
  isBusyAction = false;
  isMoving = false;
  clearTimeout(walkPauseTimer);
  clearTimeout(petImageTimer);
  clearTimeout(mutualInteractTimer);
  $("pet")?.classList.remove("petted", "sleeping");

  wrap.classList.add("dragging");
  applyDragMoveImage();
  if (state.visitorId) {
    $("visitorImage").dataset.currentSrc = "";
    applyVisitorWalkGif();
  }
  $("speechBubble").textContent = "移動中";
  $("roomMessage").textContent = "移動角色中（放開後不觸發摸摸）";
}

function updatePetPointerMove(clientX, clientY) {
  if (!isPointerDownOnPet || isDeskReplacing || isLimuGameActive) return;
  const scene = $("roomScene");
  const wrap = $("petWrap");
  if (!scene || !wrap) return;

  const dx = clientX - dragStartX;
  const dy = clientY - dragStartY;
  dragMovedDistance = Math.hypot(dx, dy);

  if (!isDraggingPet && dragMovedDistance >= DRAG_THRESHOLD_PX) {
    enterMoveMode();
  }
  if (!isDraggingPet) return;

  const sceneRect = scene.getBoundingClientRect();
  const minX = 48;
  const maxX = Math.max(minX + 10, sceneRect.width - 48);
  const minY = 20;
  const maxY = Math.max(minY + 10, sceneRect.height - 135);

  const nextLeftPx = Math.min(maxX, Math.max(minX, dragOriginLeftPx + dx));
  const nextBottomPx = Math.min(maxY, Math.max(minY, dragOriginBottomPx - dy));

  if (Math.abs(dx) > 2) {
    petFacing = dx < 0 ? "left" : "right";
  }

  petPosPercent = (nextLeftPx / sceneRect.width) * 100;
  petBottomPx = nextBottomPx;

  wrap.style.left = `${nextLeftPx.toFixed(1)}px`;
  wrap.style.bottom = `${nextBottomPx.toFixed(1)}px`;

  checkDeskCollision();
  checkMutualTouch();
}

function finishPetPointer() {
  if (!isPointerDownOnPet) return;
  const wasMovingMode = isDraggingPet;
  isPointerDownOnPet = false;
  isDraggingPet = false;

  const wrap = $("petWrap");
  if (wrap) wrap.classList.remove("dragging");

  if (wasMovingMode) {
    suppressNextPetClickUntil = Date.now() + 260;
    if (isDeskReplacing || isLimuGameActive || isMutualInteracting) return;

    isBusyAction = false;
    $("petImage").dataset.currentSrc = "";
    applyWalkGif();
    resetDeskStatusToNormal();
    toast("已移動位置");

    clearTimeout(walkPauseTimer);
    walkPauseTimer = setTimeout(() => {
      if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) {
        pickNextWalkTarget();
      }
    }, 800);
    return false;
  }
  return true;
}

async function performPetAction() {
  if (isLimuGameActive) {
    openGuessModal();
    return;
  }
  if (isDraggingPet) return;
  if (await request("pet")) {
    setPetImage("happy", 1600);
    $("pet").classList.add("petted");
    $("speechBubble").textContent = "摸摸中♡";
    setTimeout(() => {
      $("pet").classList.remove("petted");
      if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal();
    }, 1600);
  }
}

function triggerDeskCollisionGif() {
  const deskEl = $("roomDesk");
  const stageEl = $("deskGifStage");
  const stageImg = $("deskGifImg");
  const petWrap = $("petWrap");
  if (!deskEl || !stageEl || !stageImg || !petWrap) return;

  isDeskReplacing = true;
  isMutualInteracting = false;
  isMoving = false;
  clearTimeout(walkPauseTimer);
  clearTimeout(deskReplaceTimer);
  clearTimeout(mutualInteractTimer);

  const prefix = state.petId || "mumu";
  const variant = Math.random() < 0.5 ? "desk1" : "desk2";
  const gifPath = `images/pet/${prefix}${variant}.gif`;

  deskEl.classList.add("desk-hidden");
  petWrap.classList.add("hidden-for-desk");
  stageEl.classList.add("active");

  stageImg.onerror = () => {
    stageImg.onerror = null;
    stageImg.src = DEFAULT_IMAGES.happy;
  };
  stageImg.src = gifPath;

  $("speechBubble").textContent = "桌子使用中";
  $("roomMessage").textContent = "桌子使用中";

  deskCooldownUntil = Date.now() + DESK_REPLACE_DURATION + DESK_COOLDOWN_MS;

  deskReplaceTimer = setTimeout(() => {
    stageEl.classList.remove("active");
    stageImg.removeAttribute("src");
    deskEl.classList.remove("desk-hidden");
    petWrap.classList.remove("hidden-for-desk");

    isDeskReplacing = false;
    $("petImage").dataset.currentSrc = "";
    applyWalkGif();
    resetDeskStatusToNormal();

    petTargetPercent = 20 + Math.random() * 28;
    petFacing = petTargetPercent < petPosPercent ? "left" : "right";
    isMoving = true;
    applyWalkGif();
  }, DESK_REPLACE_DURATION);
}

function checkDeskCollision() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive) return;
  const petEl = $("pet");
  const deskEl = $("roomDesk");
  if (!petEl || !deskEl) return;

  const pRect = petEl.getBoundingClientRect();
  const dRect = deskEl.getBoundingClientRect();

  const touching = (pRect.right - 20) >= (dRect.left + 12) && (pRect.left + 20) <= (dRect.right - 8);

  if (touching && !wasTouchingDesk && Date.now() >= deskCooldownUntil) {
    wasTouchingDesk = true;
    if (Math.random() < DESK_TRIGGER_CHANCE) {
      triggerDeskCollisionGif();
    } else {
      deskCooldownUntil = Date.now() + 2200;
    }
  } else if (!touching) {
    if (wasTouchingDesk) {
      wasTouchingDesk = false;
      resetDeskStatusToNormal();
    }
  }
}

function enterLimuGamePrompt() {
  if ((state.petId || "") !== "limu") return;
  if (isDeskReplacing || isLimuGameActive || isDraggingPet) return;

  isLimuGameActive = true;
  isMutualInteracting = false;
  isBusyAction = true;
  isMoving = false;
  clearTimeout(walkPauseTimer);
  clearTimeout(mutualInteractTimer);

  const img = $("petImage");
  if (img) {
    img.dataset.currentSrc = "limugame";
    setImgWithFallback(img, ["images/pet/limugame.png", "images/pet/game.png"], DEFAULT_IMAGES.happy);
  }
  $("speechBubble").textContent = "點我玩小遊戲！";
  $("roomMessage").textContent = "Limu 準備了小遊戲（點擊人物開始）";
  toast("Limu 準備了互動小遊戲，點擊人物開始！");
}

function checkLimuHourlyGame() {
  if ((state.petId || "") !== "limu") return;
  if (isLimuGameActive || isDeskReplacing || isBusyAction || isDraggingPet) return;

  const nowSec = Math.floor(Date.now() / 1000);
  const lastAt = Number(state.lastLimuGameAt || 0);
  if (lastAt === 0 || (nowSec - lastAt) >= LIMU_GAME_INTERVAL_SEC) {
    enterLimuGamePrompt();
  }
}

function openGuessModal() {
  const modal = $("guessModal");
  const titleEl = $("guessTitle");
  const box1 = $("guessBox1");
  const box2 = $("guessBox2");
  const img1 = $("guessImg1");
  const img2 = $("guessImg2");
  const replayBtn = $("guessReplayBtn");

  titleEl.textContent = "猜猜看 1 還是 2";
  box1.disabled = false;
  box2.disabled = false;
  replayBtn.classList.remove("show");

  setImgWithFallback(img1, ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);
  setImgWithFallback(img2, ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);

  modal.classList.add("show");
  request("limu_game_start");
}

function closeGuessModal() {
  $("guessModal").classList.remove("show");
  if (isLimuGameActive) {
    isLimuGameActive = false;
    isBusyAction = false;
    $("petImage").dataset.currentSrc = "";
    resetDeskStatusToNormal();
    applyWalkGif();
    pickNextWalkTarget();
  }
}

async function handleGuessPick(chosenBox) {
  const box1 = $("guessBox1");
  const box2 = $("guessBox2");
  const chosenImg = chosenBox === 1 ? $("guessImg1") : $("guessImg2");
  const titleEl = $("guessTitle");
  const replayBtn = $("guessReplayBtn");

  box1.disabled = true;
  box2.disabled = true;

  const isCorrect = Math.random() < 0.5;

  if (isCorrect) {
    titleEl.textContent = "猜對了！";
    setImgWithFallback(
      chosenImg,
      ["images/game/correct.png", "images/pet/correct.png"],
      DEFAULT_IMAGES.happy
    );
  } else {
    titleEl.textContent = "猜錯了！";
    setImgWithFallback(
      chosenImg,
      ["images/game/wrong.png", "images/pet/wrong.png"],
      DEFAULT_IMAGES.sleep
    );
  }

  replayBtn.classList.add("show");
  await request("limu_game_result", { won: isCorrect, box: chosenBox });
}

function pickNextWalkTarget() {
  let next = 18 + Math.random() * 64;
  if (Math.abs(next - petPosPercent) < 14) {
    next = petPosPercent > 50 ? 20 + Math.random() * 18 : 66 + Math.random() * 15;
  }
  petTargetPercent = next;
  petFacing = petTargetPercent < petPosPercent ? "left" : "right";
  isMoving = true;
  applyWalkGif();
}

function walkLoop() {
  const wrap = $("petWrap");
  if (wrap && !isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting && isMoving) {
    const diff = petTargetPercent - petPosPercent;
    const speed = 0.14;
    if (Math.abs(diff) <= speed) {
      petPosPercent = petTargetPercent;
      isMoving = false;
      clearTimeout(walkPauseTimer);
      walkPauseTimer = setTimeout(() => {
        if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) {
          pickNextWalkTarget();
        }
      }, 1400 + Math.random() * 1800);
    } else {
      petPosPercent += diff > 0 ? speed : -speed;
      petFacing = diff < 0 ? "left" : "right";
      applyWalkGif();
    }
    wrap.style.left = `${petPosPercent.toFixed(2)}%`;
    wrap.style.bottom = `${petBottomPx}px`;
    checkDeskCollision();
  }

  // 受邀訪客獨立散步動畫
  const vWrap = $("visitorWrap");
  if (vWrap && state.visitorId && !isMutualInteracting && visitorIsMoving) {
    const vDiff = visitorTargetPercent - visitorPosPercent;
    const vSpeed = 0.11;
    if (Math.abs(vDiff) <= vSpeed) {
      visitorPosPercent = visitorTargetPercent;
      visitorIsMoving = false;
      clearTimeout(visitorPauseTimer);
      visitorPauseTimer = setTimeout(() => {
        if (state.visitorId && !isMutualInteracting) pickNextVisitorTarget();
      }, 1600 + Math.random() * 2000);
    } else {
      visitorPosPercent += vDiff > 0 ? vSpeed : -vSpeed;
      visitorFacing = vDiff < 0 ? "left" : "right";
      applyVisitorWalkGif();
    }
    vWrap.style.left = `${visitorPosPercent.toFixed(2)}%`;
  }

  if (state.visitorId && !isDraggingPet) {
    checkMutualTouch();
  }

  requestAnimationFrame(walkLoop);
}

async function request(action, extra={}) {
  try {
    const response = await fetch(location.href, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({action, ...extra})
    });
    const data = await response.json();
    if (!data.ok) { toast(data.message); return false; }
    Object.assign(state, data.state);
    render();
    if (action !== "tick") toast(data.message);
    return true;
  } catch (err) {
    return false;
  }
}

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function setRoomBg() {
  const bgImg = $("roomBgImg");
  if (!bgImg) return;
  const roomKey = state.roomBg || "default";

  if (roomKey === "default") {
    bgImg.classList.remove("active");
    bgImg.removeAttribute("src");
    return;
  }

  const path = `images/room/room_${roomKey}.png`;
  bgImg.onload = () => {
    bgImg.classList.add("active");
  };
  bgImg.onerror = () => {
    bgImg.classList.remove("active");
  };
  bgImg.src = path;
}

function setPetImage(type = "idle", duration = 0) {
  const img = $("petImage");
  if (!img) return;
  const prefix = state.petId || "mumu";

  if (type === "idle") {
    isBusyAction = false;
    img.dataset.currentSrc = "";
    applyWalkGif();
    resetDeskStatusToNormal();
    return;
  }

  clearTimeout(deskReplaceTimer);
  clearTimeout(mutualInteractTimer);
  isDeskReplacing = false;
  isMutualInteracting = false;
  $("deskGifStage")?.classList.remove("active");
  $("roomDesk")?.classList.remove("desk-hidden");
  $("petWrap")?.classList.remove("hidden-for-desk");

  isBusyAction = true;
  const candidates = (type === "happy" || type === "eat")
    ? [`images/pet/${prefix}${type}.gif`, `images/pet/${prefix}_${type}.png`]
    : [`images/pet/${prefix}_${type}.png`];

  img.dataset.currentSrc = candidates[0];
  setImgWithFallback(img, candidates, DEFAULT_IMAGES[type] || DEFAULT_IMAGES.idle);

  if (duration > 0) {
    clearTimeout(petImageTimer);
    petImageTimer = setTimeout(() => {
      if (isDraggingPet) return;
      isBusyAction = false;
      img.dataset.currentSrc = "";
      applyWalkGif();
      resetDeskStatusToNormal();
      if (!isMoving) pickNextWalkTarget();
    }, duration);
  }
}

function selectPet(petObj) {
  const curId = state.petId || "mumu";
  state.petNames[curId] = state.petName;
  state.affinities[curId] = Number(state.affinity || 0);

  state.petId = petObj.id;
  state.petName = state.petNames[petObj.id] || petObj.name;
  state.affinity = Number(state.affinities[petObj.id] ?? 0);
  if (!Array.isArray(state.owned)) state.owned = [];
  if (!state.owned.includes(petObj.id)) state.owned.push(petObj.id);
  if (state.visitorId === petObj.id) state.visitorId = "";

  clearTimeout(deskReplaceTimer);
  clearTimeout(mutualInteractTimer);
  isDeskReplacing = false;
  isMutualInteracting = false;
  wasTouchingPet = false;
  isLimuGameActive = false;
  isBusyAction = false;
  isPointerDownOnPet = false;
  isDraggingPet = false;
  wasTouchingDesk = false;
  $("petWrap")?.classList.remove("dragging");
  $("guessModal")?.classList.remove("show");
  $("deskGifStage")?.classList.remove("active");
  $("roomDesk")?.classList.remove("desk-hidden");
  $("petWrap")?.classList.remove("hidden-for-desk");

  const img = $("petImage");
  if (img) img.dataset.currentSrc = "";
  render();
  resetDeskStatusToNormal();
  checkLimuHourlyGame();
  toast("已切換寵物");
  request("select_pet", { petId: petObj.id });
}

async function inviteFriend(guestId) {
  if (!guestId || guestId === state.petId) return;
  state.visitorId = guestId;
  isMutualInteracting = false;
  wasTouchingPet = false;
  visitorPosPercent = petPosPercent > 50 ? 26 : 68;
  const vWrap = $("visitorWrap");
  if (vWrap) vWrap.style.left = `${visitorPosPercent}%`;
  const vImg = $("visitorImage");
  if (vImg) vImg.dataset.currentSrc = "";
  render();
  pickNextVisitorTarget();
  await request("invite_pet", { guestId });
}

async function dismissVisitor() {
  state.visitorId = "";
  visitorIsMoving = false;
  isMutualInteracting = false;
  wasTouchingPet = false;
  clearTimeout(visitorPauseTimer);
  clearTimeout(mutualInteractTimer);
  $("petImage").dataset.currentSrc = "";
  render();
  resetDeskStatusToNormal();
  await request("dismiss_visitor");
}

function selectRoom(roomObj) {
  state.roomBg = roomObj.id;
  render();
  toast("已切換房間布景");
  request("select_room", { roomBg: roomObj.id });
}

function renderPetSelector() {
  const box = $("petSelectorList");
  if (!box) return;
  box.innerHTML = "";
  petList.forEach(pet => {
    const active = state.petId === pet.id;
    const savedName = state.petNames[pet.id] || pet.name;
    const aff = Number(state.affinities?.[pet.id] ?? (active ? state.affinity : 0) ?? 0);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pet-pick-btn" + (active ? " active" : "");
    btn.innerHTML = `<span>${pet.icon} ${savedName}</span><span class="tag">${active ? `♡ ${aff}%` : `♡ ${aff}% · 切換`}</span>`;
    btn.onclick = () => selectPet(pet);
    box.appendChild(btn);
  });
}

function renderInviteControls() {
  const box = $("inviteControls");
  if (!box) return;
  box.innerHTML = "";

  const friend = petList.find(p => p.id !== state.petId);
  if (!friend) return;

  const friendName = state.petNames[friend.id] || friend.name;
  const isVisiting = state.visitorId === friend.id;

  const inviteBtn = document.createElement("button");
  inviteBtn.type = "button";
  inviteBtn.className = "invite-btn" + (isVisiting ? " visiting" : "");
  inviteBtn.innerHTML = `<span>${friend.icon} 邀請 ${friendName}</span><span>${isVisiting ? "作客中" : "邀請 ✦"}</span>`;
  inviteBtn.onclick = () => {
    if (isVisiting) {
      $("visitorWrap")?.click();
    } else {
      inviteFriend(friend.id);
    }
  };
  box.appendChild(inviteBtn);

  if (isVisiting) {
    const leaveBtn = document.createElement("button");
    leaveBtn.type = "button";
    leaveBtn.className = "invite-leave-btn";
    leaveBtn.textContent = "請回家";
    leaveBtn.onclick = dismissVisitor;
    box.appendChild(leaveBtn);
  }
}

function renderVisitor() {
  const vWrap = $("visitorWrap");
  const vImg = $("visitorImage");
  const vName = $("visitorNameDisplay");
  if (!vWrap || !vImg || !vName) return;

  const guestId = state.visitorId || "";
  const preset = petList.find(p => p.id === guestId);

  if (!guestId || !preset || guestId === state.petId) {
    vWrap.classList.remove("active");
    return;
  }

  vWrap.classList.add("active");
  vName.textContent = state.petNames[guestId] || preset.name;
  applyVisitorWalkGif();
}

function renderRoomSelector() {
  const box = $("roomSelectorList");
  if (!box) return;
  box.innerHTML = "";
  roomList.forEach(room => {
    const active = state.roomBg === room.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pet-pick-btn" + (active ? " active" : "");
    btn.innerHTML = `<span>${room.icon} ${room.name}</span><span class="tag">${active ? "使用中" : "套用"}</span>`;
    btn.onclick = () => selectRoom(room);
    box.appendChild(btn);
  });
}

function render() {
  const curAff = Number(state.affinities?.[state.petId] ?? state.affinity ?? 0);
  state.affinity = curAff;
  const days = Number(state.daysCount || 1);

  $("coinCount").textContent = state.coins;
  if ($("daysCount")) $("daysCount").textContent = days;
  if ($("cardDaysCount")) $("cardDaysCount").textContent = days;
  $("petNameDisplay").textContent = state.petName;
  $("petCardName").textContent = state.petName;
  const nameInput = document.querySelector('input[name="pet_name"]');
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = state.petName;
  }

  ["hunger", "happiness", "energy"].forEach(k => {
    $(k + "Bar").style.width = state[k] + "%";
    $(k + "Value").textContent = state[k] + "%";
  });
  if ($("affinityBar")) $("affinityBar").style.width = curAff + "%";
  if ($("affinityValue")) $("affinityValue").textContent = curAff + "%";
  if ($("affinityRank")) $("affinityRank").textContent = getAffinityRank(curAff);

  $("moodTag").textContent = state.happiness > 65 ? "良好" : state.happiness > 35 ? "普通" : "偏低";
  if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) {
    resetDeskStatusToNormal();
  }

  const isCustomRoom = (state.roomBg && state.roomBg !== "default");
  const scene = $("roomScene");
  scene.className = "room-scene " + [state.theme, state.floor, isCustomRoom ? "custom-room" : ""].filter(Boolean).join(" ");

  $("pet").querySelector(".hat")?.remove();
  if (state.hat) {
    const hat = document.createElement("span");
    hat.className = "hat";
    hat.textContent = state.hat;
    $("pet").append(hat);
  }
  setRoomBg();
  updateDeskImage();
  if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) applyWalkGif();
  renderPetSelector();
  renderInviteControls();
  renderVisitor();
  renderRoomSelector();
}

function showTab(tab) {
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  const grid = document.createElement("div");
  grid.className = "item-grid";

  catalog[tab].forEach(item => {
    const owned = state.owned.includes(item.id);
    const food = ["food", "drink"].includes(item.type);
    const equipped = (item.type === "theme" && state.theme === item.value) ||
                     (item.type === "floor" && state.floor === item.value) ||
                     (item.type === "hat" && state.hat === item.value);

    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `<div class="item-visual">${item.visual}</div><strong>${item.name}</strong><small>${item.desc}</small>`;

    const btn = document.createElement("button");
    btn.textContent = food ? `${item.price} ✦` : owned ? (equipped ? "使用中" : "套用") : `${item.price} ✦`;
    btn.disabled = (!owned && state.coins < item.price);

    btn.onclick = async () => {
      if (await request("buy", {item})) {
        if (item.type === "food") {
          setPetImage("eat", 1600);
          $("speechBubble").textContent = "進食中";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
        } else if (item.type === "drink") {
          setPetImage("drink", 1400);
          $("speechBubble").textContent = "已喝水";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1400);
        }
        showTab(tab);
      }
    };
    card.append(btn);
    grid.append(card);
  });
  $("tabContent").replaceChildren(grid);
}

document.querySelectorAll(".tab,[data-tab]").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

// 摸摸按鈕（獨立摸摸入口）
$("petBtn").onclick = performPetAction;

// 滑鼠 / 觸控：位移 >= 10px 為「移動角色」，未超過 10px 的點擊為「摸摸」
$("petWrap").addEventListener("pointerdown", e => {
  if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
  e.preventDefault();
  $("petWrap").setPointerCapture?.(e.pointerId);
  preparePetPointerDown(e.clientX, e.clientY);
});

$("petWrap").addEventListener("pointermove", e => {
  if (!isPointerDownOnPet) return;
  e.preventDefault();
  updatePetPointerMove(e.clientX, e.clientY);
});

$("petWrap").addEventListener("pointerup", e => {
  if (!isPointerDownOnPet) return;
  e.preventDefault();
  const shouldPet = finishPetPointer();
  if (shouldPet) {
    performPetAction();
  }
});

$("petWrap").addEventListener("pointercancel", () => {
  finishPetPointer();
});

$("pet").addEventListener("click", e => {
  e.stopPropagation();
  if (Date.now() < suppressNextPetClickUntil) return;
  if (isPointerDownOnPet || isDraggingPet) return;
  performPetAction();
});

$("pet").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    performPetAction();
  }
});

// 點擊受邀訪客互動
$("visitorWrap").addEventListener("click", async () => {
  if (!state.visitorId) return;
  const lines = ["好喜歡你的房間！", "一起散步吧～", "今天天氣真好！", "謝謝你邀請我來！"];
  $("visitorBubble").textContent = lines[Math.floor(Math.random() * lines.length)];
  clearTimeout(visitorBubbleTimer);
  visitorBubbleTimer = setTimeout(() => {
    $("visitorBubble").textContent = "來找你玩囉！";
  }, 2500);
  await request("interact_visitor");
});

$("feedBtn").onclick = async () => {
  if (await request("feed")) {
    setPetImage("eat", 1600);
    $("speechBubble").textContent = "進食中";
    setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
  }
};

$("waterBtn").onclick = async () => {
  if (await request("water")) {
    setPetImage("drink", 1400);
    $("speechBubble").textContent = "已喝水";
    setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1400);
  }
};

$("restBtn").onclick = async () => {
  if (await request("rest")) {
    setPetImage("sleep", 3000);
    $("pet").classList.add("sleeping");
    $("speechBubble").textContent = "休息中";
    setTimeout(() => {
      $("pet").classList.remove("sleeping");
      if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal();
    }, 3000);
  }
};

$("guessCloseBtn").onclick = closeGuessModal;
$("guessBox1").onclick = () => handleGuessPick(1);
$("guessBox2").onclick = () => handleGuessPick(2);
$("guessReplayBtn").onclick = openGuessModal;

$("dailyBtn").onclick = () => request("daily");
$("randomRoomBtn").onclick = () => request("random");

setInterval(() => {
  request("tick");
  checkLimuHourlyGame();
}, 60000);

render();
showTab("decorate");
checkLimuHourlyGame();
pickNextWalkTarget();
if (state.visitorId) pickNextVisitorTarget();
requestAnimationFrame(walkLoop);
</script>
</body>
</html>