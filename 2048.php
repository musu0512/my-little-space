<?php
session_start();

$default = [
  'coins'=>500, 'hunger'=>80, 'happiness'=>90, 'energy'=>75,
  'petId'=>'mochi', 'petName'=>'Mochi',
  'petNames'=>['mochi'=>'Mochi', 'poko'=>'Poko', 'pipi'=>'Pipi', 'lulu'=>'Lulu'],
  'roomBg'=>'default',
  'theme'=>'', 'floor'=>'', 'rug'=>'',
  'left'=>'🪴', 'right'=>'🛋️', 'hat'=>'', 'owned'=>['mochi'], 'lastDaily'=>''
];
if (!isset($_SESSION['pet_game'])) $_SESSION['pet_game'] = $default;
$state = &$_SESSION['pet_game'];
if (!isset($state['coins'])) $state['coins'] = 500;

function jsonResponse($data) {
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $raw = file_get_contents('php://input');
  $input = json_decode($raw ?: '', true) ?? [];
  $action = $input['action'] ?? '';

  if ($action === 'claim_2048') {
    $earned = max(0, min(100000, (int)($input['earned'] ?? 0)));
    if ($earned <= 0) {
      jsonResponse(['ok' => false, 'message' => '沒有可領取的金幣']);
    }
    $state['coins'] = (int)$state['coins'] + $earned;
    jsonResponse([
      'ok' => true,
      'message' => "獲得 {$earned} 金幣",
      'coins' => $state['coins']
    ]);
  }

  jsonResponse(['ok' => false, 'message' => '無效的操作']);
}
?>
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f6f5ef">
  <title>2048 賺金幣 — My Little Space</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #f6f5ef;
      color: #343b35;
      font-family: "DM Sans", "Noto Sans TC", sans-serif;
      font-size: 14px;
    }
    .shell {
      max-width: 680px;
      margin: 0 auto;
      padding: 18px 20px 48px;
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 14px;
      border-bottom: 1px solid #e6e5dc;
      gap: 12px;
    }
    .back-link {
      text-decoration: none;
      color: #61755e;
      background: #edf2e9;
      border: 1px solid #dce4d8;
      padding: 7px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }
    .coin-badge {
      background: #fffefa;
      border: 1px solid #e6e5dc;
      border-radius: 20px;
      padding: 7px 14px;
      color: #9a8654;
      font-weight: 700;
      font-size: 13px;
    }
    h1 {
      margin: 18px 0 6px;
      font-size: 26px;
      font-weight: 700;
    }
    .sub {
      margin: 0 0 18px;
      color: #7c847a;
      font-size: 13px;
    }
    .card {
      background: #fffefa;
      border: 1px solid #e8e7de;
      border-radius: 18px;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(61, 73, 59, 0.05);
    }
    .hud {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }
    .stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .pill {
      background: #f3f2ea;
      border: 1px solid #e6e5dc;
      border-radius: 12px;
      padding: 7px 12px;
      font-size: 12px;
      color: #5d665b;
    }
    .pill b {
      color: #343b35;
      margin-left: 4px;
    }
    .btn {
      border: 1px solid #dce4d8;
      background: #edf2e9;
      color: #566b53;
      border-radius: 20px;
      padding: 8px 15px;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn:hover { background: #e0e8db; }

    /* 外框置中並固定等比例正方形 */
    .board-wrap {
      position: relative;
      width: 100%;
      max-width: 440px;
      aspect-ratio: 1 / 1;
      margin: 0 auto;
      background: #e6e4d8;
      border: 1px solid #d8d5c7;
      border-radius: 16px;
      padding: 12px;
      touch-action: none;
      user-select: none;
    }
    .grid {
      display: grid;
      width: 100%;
      height: 100%;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-template-rows: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    .cell {
      position: relative;
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      min-width: 0;
      min-height: 0;
      border-radius: 12px;
      background: #f5f4ee;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: clamp(18px, 4vw, 28px);
      font-weight: 700;
      line-height: 1;
      color: #343b35;
      overflow: hidden;
    }
    .cell.pop {
      animation: popIn 0.16s ease;
    }
    @keyframes popIn {
      0% { transform: scale(0.92); }
      60% { transform: scale(1.08); }
      100% { transform: scale(1); }
    }
    /* 預留數字圖片路徑：images/2048/tile_{數字}.png */
    .tile-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: none;
      z-index: 2;
    }
    .tile-img.loaded { display: block; }
    .tile-num {
      position: relative;
      z-index: 1;
      white-space: nowrap;
    }
    .tile-img.loaded + .tile-num { display: none; }

    .tile-2    { background: #fffefa; color: #535c52; }
    .tile-4    { background: #efeadd; color: #535c52; }
    .tile-8    { background: #e6dec8; color: #4c4738; }
    .tile-16   { background: #e5d1b8; color: #4a3b2c; }
    .tile-32   { background: #e4bfa9; color: #4d2f27; }
    .tile-64   { background: #dfaba0; color: #fffefa; }
    .tile-128  { background: #d6c192; color: #fffefa; font-size: clamp(16px, 3.4vw, 24px); }
    .tile-256  { background: #cbb17c; color: #fffefa; font-size: clamp(16px, 3.4vw, 24px); }
    .tile-512  { background: #bfa167; color: #fffefa; font-size: clamp(16px, 3.4vw, 24px); }
    .tile-1024 { background: #b18f52; color: #fffefa; font-size: clamp(14px, 2.8vw, 20px); }
    .tile-2048 { background: #71856f; color: #fffefa; font-size: clamp(14px, 2.8vw, 20px); }

    .pad {
      margin-top: 16px;
      display: grid;
      grid-template-columns: repeat(3, 56px);
      grid-template-rows: repeat(2, 44px);
      gap: 8px;
      justify-content: center;
    }
    .pad-btn {
      border: 1px solid #dce4d8;
      background: #edf2e9;
      color: #485b45;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    .pad-btn:active { background: #d6e2ce; }
    .pad-up    { grid-column: 2; grid-row: 1; }
    .pad-left  { grid-column: 1; grid-row: 2; }
    .pad-down  { grid-column: 2; grid-row: 2; }
    .pad-right { grid-column: 3; grid-row: 2; }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(246, 245, 239, 0.9);
      border-radius: 16px;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      z-index: 10;
      padding: 20px;
      text-align: center;
    }
    .overlay.show { display: flex; }

    .note {
      margin-top: 14px;
      font-size: 12px;
      color: #7c847a;
      line-height: 1.7;
    }
    code {
      background: #f1f0e8;
      padding: 2px 6px;
      border-radius: 6px;
      color: #343b35;
    }
    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translate(-50%, 16px);
      background: #39443a;
      color: #fff;
      padding: 10px 18px;
      border-radius: 24px;
      font-size: 12px;
      opacity: 0;
      pointer-events: none;
      transition: 0.2s;
      z-index: 50;
    }
    .toast.show {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  </style>
</head>
<body>
<div class="shell">
  <header class="top-bar">
    <a class="back-link" href="./index.php">← 返回房間</a>
    <div class="coin-badge">✦ <span id="coinCount"><?= (int)$state['coins'] ?></span></div>
  </header>

  <h1>2048 賺金幣 <span>✦</span></h1>
  <p class="sub">本回合每次合成新數字都會獲得金幣，獎勵依 1、5、10 以此類推遞增。</p>

  <section class="card">
    <div class="hud">
      <div class="stats">
        <div class="pill">分數<b id="scoreVal">0</b></div>
        <div class="pill">本回合合成<b id="mergeCountVal">0</b> 次</div>
        <div class="pill">下次獎勵<b id="nextRewardVal">+1 ✦</b></div>
        <div class="pill">本局已賺<b id="roundEarnedVal">0 ✦</b></div>
      </div>
      <button class="btn" id="restartBtn" type="button">新的一局</button>
    </div>

    <div class="board-wrap" id="boardWrap">
      <div class="grid" id="grid"></div>
      <div class="overlay" id="overBox">
        <strong style="font-size: 18px;">棋盤已滿，本局結束！</strong>
        <p id="overSummary" style="margin: 0; font-size: 13px; color: #5d665b;"></p>
        <button class="btn" id="againBtn" type="button">再玩一局</button>
      </div>
    </div>

    <div class="pad" aria-label="方向控制">
      <button class="pad-btn pad-up" data-dir="up" type="button">↑</button>
      <button class="pad-btn pad-left" data-dir="left" type="button">←</button>
      <button class="pad-btn pad-down" data-dir="down" type="button">↓</button>
      <button class="pad-btn pad-right" data-dir="right" type="button">→</button>
    </div>

    <div class="note">
      <div>可使用鍵盤 <code>方向鍵</code> / <code>WASD</code>、滑動棋盤，或點擊上方方向按鈕。</div>
      <div>數字圖示路徑：<code>images/2048/tile_{數字}.png</code>（例如 <code>tile_2.png</code>、<code>tile_4.png</code>、<code>tile_8.png</code> ...）。</div>
    </div>
  </section>
</div>
<div class="toast" id="toast" role="status"></div>

<script>
const SIZE = 4;
const TILE_IMG_DIR = "images/2048";

let grid = [];
let score = 0;
let mergeCount = 0;
let roundEarned = 0;
let gameOver = false;
let toastTimer = null;

const $ = id => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
}

// 第 0 次合成(第1次): 1, 第 1 次合成(第2次): 5, 第 2 次合成(第3次): 10...
function rewardForMergeIndex(idx) {
  if (idx <= 0) return 1;
  return (idx + 1) * 5 - 5;
}

function nextReward() {
  return rewardForMergeIndex(mergeCount);
}

function syncCoins(amount) {
  if (amount <= 0) return;
  const cur = parseInt($("coinCount").textContent || "0", 10) || 0;
  $("coinCount").textContent = cur + amount;

  fetch(location.href, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "claim_2048", earned: amount })
  })
    .then(r => r.json())
    .then(d => {
      if (d && d.ok && typeof d.coins === "number") {
        $("coinCount").textContent = d.coins;
      }
    })
    .catch(() => {});
}

function emptyGrid() {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
}

function emptyCells(g) {
  const list = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (g[r][c] === 0) list.push([r, c]);
    }
  }
  return list;
}

function addRandomTile(g) {
  const cells = emptyCells(g);
  if (!cells.length) return false;
  const [r, c] = cells[Math.floor(Math.random() * cells.length)];
  g[r][c] = Math.random() < 0.9 ? 2 : 4;
  return true;
}

function startGame() {
  grid = emptyGrid();
  score = 0;
  mergeCount = 0;
  roundEarned = 0;
  gameOver = false;
  $("overBox").classList.remove("show");
  addRandomTile(grid);
  addRandomTile(grid);
  render(new Set());
}

function buildCell(val, popped) {
  const div = document.createElement("div");
  div.className = "cell" + (val ? ` tile-${val}` : "") + (popped ? " pop" : "");
  if (!val) return div;

  const img = document.createElement("img");
  img.className = "tile-img";
  img.alt = String(val);
  img.onload = () => img.classList.add("loaded");
  img.onerror = () => img.classList.remove("loaded");
  img.src = `${TILE_IMG_DIR}/tile_${val}.png`;

  const span = document.createElement("span");
  span.className = "tile-num";
  span.textContent = val;

  div.append(img, span);
  return div;
}

function render(popSet) {
  $("scoreVal").textContent = score;
  $("mergeCountVal").textContent = mergeCount;
  $("nextRewardVal").textContent = `+${nextReward()} ✦`;
  $("roundEarnedVal").textContent = `${roundEarned} ✦`;

  const box = $("grid");
  box.innerHTML = "";
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      box.appendChild(buildCell(grid[r][c], popSet.has(`${r},${c}`)));
    }
  }
}

function processLine(line) {
  const nums = line.filter(n => n !== 0);
  const out = [];
  const mergedIndices = [];
  let lineScore = 0;
  let lineMerges = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
      const val = nums[i] * 2;
      mergedIndices.push(out.length);
      out.push(val);
      lineScore += val;
      lineMerges += 1;
      i += 1;
    } else {
      out.push(nums[i]);
    }
  }
  while (out.length < SIZE) out.push(0);
  const moved = out.some((v, idx) => v !== line[idx]);
  return { out, moved, lineScore, lineMerges, mergedIndices };
}

function canMove(g) {
  if (emptyCells(g).length > 0) return true;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const v = g[r][c];
      if (c + 1 < SIZE && g[r][c + 1] === v) return true;
      if (r + 1 < SIZE && g[r + 1][c] === v) return true;
    }
  }
  return false;
}

function move(dir) {
  if (gameOver) return;

  const next = emptyGrid();
  const popped = new Set();
  let movedAny = false;
  let gainedScore = 0;
  let gainedMerges = 0;

  if (dir === "left" || dir === "right") {
    for (let r = 0; r < SIZE; r++) {
      let arr = grid[r].slice();
      if (dir === "right") arr.reverse();
      const res = processLine(arr);
      if (res.moved) movedAny = true;
      gainedScore += res.lineScore;
      gainedMerges += res.lineMerges;

      res.mergedIndices.forEach(idx => {
        const col = dir === "right" ? (SIZE - 1 - idx) : idx;
        popped.add(`${r},${col}`);
      });

      let rowOut = res.out.slice();
      if (dir === "right") rowOut.reverse();
      next[r] = rowOut;
    }
  } else if (dir === "up" || dir === "down") {
    for (let c = 0; c < SIZE; c++) {
      let arr = [];
      for (let r = 0; r < SIZE; r++) arr.push(grid[r][c]);
      if (dir === "down") arr.reverse();
      const res = processLine(arr);
      if (res.moved) movedAny = true;
      gainedScore += res.lineScore;
      gainedMerges += res.lineMerges;

      res.mergedIndices.forEach(idx => {
        const row = dir === "down" ? (SIZE - 1 - idx) : idx;
        popped.add(`${row},${c}`);
      });

      let colOut = res.out.slice();
      if (dir === "down") colOut.reverse();
      for (let r = 0; r < SIZE; r++) next[r][c] = colOut[r];
    }
  }

  if (!movedAny) return;

  grid = next;
  score += gainedScore;

  let turnCoins = 0;
  for (let m = 0; m < gainedMerges; m++) {
    turnCoins += rewardForMergeIndex(mergeCount);
    mergeCount += 1;
  }
  roundEarned += turnCoins;

  addRandomTile(grid);
  render(popped);

  if (turnCoins > 0) {
    showToast(`合成 ${gainedMerges} 次，獲得 +${turnCoins} 金幣！`);
    syncCoins(turnCoins);
  }

  if (!canMove(grid)) {
    gameOver = true;
    $("overSummary").textContent = `總分 ${score} 分，本局共合成 ${mergeCount} 次，賺取 ${roundEarned} 金幣。`;
    $("overBox").classList.add("show");
  }
}

document.addEventListener("keydown", e => {
  const keyMap = {
    ArrowLeft: "left", a: "left", A: "left",
    ArrowRight: "right", d: "right", D: "right",
    ArrowUp: "up", w: "up", W: "up",
    ArrowDown: "down", s: "down", S: "down"
  };
  if (keyMap[e.key]) {
    e.preventDefault();
    move(keyMap[e.key]);
  }
});

document.querySelectorAll(".pad-btn[data-dir]").forEach(btn => {
  btn.addEventListener("click", () => move(btn.dataset.dir));
});

let sx = 0, sy = 0;
const wrap = $("boardWrap");
wrap.addEventListener("touchstart", e => {
  if (!e.touches.length) return;
  sx = e.touches[0].clientX;
  sy = e.touches[0].clientY;
}, { passive: true });

wrap.addEventListener("touchend", e => {
  if (!e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - sx;
  const dy = e.changedTouches[0].clientY - sy;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "right" : "left");
  else move(dy > 0 ? "down" : "up");
}, { passive: true });

$("restartBtn").addEventListener("click", startGame);
$("againBtn").addEventListener("click", startGame);

startGame();
</script>
</body>
</html>