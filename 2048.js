// 2048 賺金幣 — My Little Space (2048.js)
// 支援搭配 PHP 後端 (claim_2048) 或純前端 localStorage 同步金幣

const SIZE = 4;
const TILE_IMG_DIR = "images/2048";
const STORAGE_KEY_SHARED = "my_little_space_pet_state_v1";

let grid = [];
let score = 0;
let mergeCount = 0;
let roundEarned = 0;
let gameOver = false;
let toastTimer = null;

const $ = id => document.getElementById(id);

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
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
  const coinEl = $("coinCount");
  const cur = parseInt((coinEl && coinEl.textContent) || "0", 10) || 0;
  const updated = cur + amount;
  if (coinEl) coinEl.textContent = updated;

  // 同步寫入 localStorage 供純前端版本共用金幣
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SHARED) || "null");
    if (saved && typeof saved === "object") {
      saved.coins = (Number(saved.coins) || 0) + amount;
      localStorage.setItem(STORAGE_KEY_SHARED, JSON.stringify(saved));
    }
  } catch (e) {}

  fetch(location.href, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "claim_2048", earned: amount })
  })
    .then(r => r.json())
    .then(d => {
      if (d && d.ok && typeof d.coins === "number" && coinEl) {
        coinEl.textContent = d.coins;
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
  $("overBox")?.classList.remove("show");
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
  if ($("scoreVal")) $("scoreVal").textContent = score;
  if ($("mergeCountVal")) $("mergeCountVal").textContent = mergeCount;
  if ($("nextRewardVal")) $("nextRewardVal").textContent = `+${nextReward()} ✦`;
  if ($("roundEarnedVal")) $("roundEarnedVal").textContent = `${roundEarned} ✦`;

  const box = $("grid");
  if (!box) return;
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
    if ($("overSummary")) {
      $("overSummary").textContent = `總分 ${score} 分，本局共合成 ${mergeCount} 次，賺取 ${roundEarned} 金幣。`;
    }
    $("overBox")?.classList.add("show");
  }
}

function init2048Game() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SHARED) || "null");
    if (saved && typeof saved.coins === "number" && $("coinCount") && !$("coinCount").textContent.trim()) {
      $("coinCount").textContent = saved.coins;
    }
  } catch (e) {}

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
  if (wrap) {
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
  }

  $("restartBtn")?.addEventListener("click", startGame);
  $("againBtn")?.addEventListener("click", startGame);

  startGame();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init2048Game);
} else {
  init2048Game();
}
