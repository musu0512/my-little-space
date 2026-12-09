// My Little Space — 桌寵小日常 (petgame.js)

const STORAGE_KEY_1 = "my_little_space_pet_state_v1";

const DEFAULT_IMAGES = {
  idle: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><ellipse cx="66" cy="120" rx="8" ry="5" fill="#e9c4b8"/><ellipse cx="134" cy="120" rx="8" ry="5" fill="#e9c4b8"/><path d="M94 118 Q100 124 106 118" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/></svg>`),
  happy: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="110" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><path d="M73 105 Q80 96 87 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 105 Q120 96 127 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><ellipse cx="66" cy="116" rx="9" ry="6" fill="#e6a89c"/><ellipse cx="134" cy="116" rx="9" ry="6" fill="#e6a89c"/><path d="M92 114 Q100 126 108 114 Z" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><text x="148" y="65" font-size="22" fill="#d48c84">♥</text></svg>`),
  eat: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="8" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><circle cx="100" cy="142" r="12" fill="#e06d6d"/><path d="M95 130 L100 125 L105 130" fill="none" stroke="#71856f" stroke-width="3"/></svg>`),
  drink: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="7" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><path d="M145 92 Q155 104 145 112 Q135 104 145 92 Z" fill="#8ec5e8" stroke="#343b35" stroke-width="2.5"/></svg>`),
  sleep: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="122" rx="62" ry="46" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="82" r="16" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="82" r="16" fill="#f3f2ea" stroke="#343b35" stroke-width="4"/><path d="M73 116 L87 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 116 L127 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M95 126 Q100 130 105 126" fill="none" stroke="#343b35" stroke-width="3" stroke-linecap="round"/><text x="142" y="75" font-size="18" fill="#71856f" font-weight="bold">zZ</text></svg>`)
};

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getDefaultState() {
  return {
    coins: 500,
    hunger: 80,
    happiness: 90,
    energy: 75,
    affinity: 0,
    affinities: { mumu: 0, limu: 0 },
    daysCount: 1,
    lastVisitDate: getTodayStr(),
    petId: "mumu",
    petName: "Mumu",
    petNames: { mumu: "Mumu", limu: "Limu" },
    visitorId: "",
    roomBg: "default",
    theme: "",
    floor: "",
    rug: "",
    left: "",
    right: "",
    hat: "",
    owned: ["mumu", "limu"],
    lastDaily: "",
    lastLimuGameAt: 0
  };
}

function loadInitialState() {
  if (window.GAME_STATE && typeof window.GAME_STATE === "object") {
    return Object.assign(getDefaultState(), window.GAME_STATE);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_1) || "null");
    if (saved && typeof saved === "object") {
      return Object.assign(getDefaultState(), saved);
    }
  } catch (e) {}
  return getDefaultState();
}

const USE_BACKEND = Boolean(window.GAME_STATE && typeof window.GAME_STATE === "object");
const state = loadInitialState();

if (!state.petNames || typeof state.petNames !== "object") {
  state.petNames = { mumu: "Mumu", limu: "Limu" };
}
if (!state.affinities || typeof state.affinities !== "object") {
  state.affinities = { mumu: Number(state.affinity || 0), limu: 0 };
}
if (!Array.isArray(state.owned)) state.owned = ["mumu", "limu"];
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

function clampStat(n) {
  return Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
}

function addLocalAffinity(delta, petId = null) {
  const targetId = petId || state.petId || "mumu";
  if (state.affinities[targetId] === undefined) state.affinities[targetId] = 0;
  state.affinities[targetId] = clampStat(Number(state.affinities[targetId]) + Number(delta));
  if (targetId === (state.petId || "mumu")) {
    state.affinity = state.affinities[targetId];
  }
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY_1, JSON.stringify(state));
  } catch (e) {}
}

function handleLocalAction(action, extra = {}) {
  let message = "完成";
  switch (action) {
    case "rename": {
      const cleanName = String(extra.name || "").trim().slice(0, 12);
      if (!cleanName) return { ok: false, message: "名字不能為空" };
      state.petNames[state.petId] = cleanName;
      state.petName = cleanName;
      message = "已更新名字";
      break;
    }
    case "select_pet": {
      const targetId = String(extra.petId || "");
      const preset = petList.find(p => p.id === targetId);
      if (!preset) return { ok: false, message: "找不到這隻寵物" };
      if (!state.owned.includes(targetId)) state.owned.push(targetId);
      state.petId = targetId;
      state.petName = state.petNames[targetId] || preset.name;
      state.affinity = state.affinities[targetId] || 0;
      if (state.visitorId === targetId) state.visitorId = "";
      message = "已切換寵物";
      break;
    }
    case "invite_pet": {
      const guestId = String(extra.guestId || "");
      const preset = petList.find(p => p.id === guestId);
      if (!preset) return { ok: false, message: "找不到這隻好友" };
      if (guestId === state.petId) return { ok: false, message: "不能邀請自己喔" };
      state.visitorId = guestId;
      state.happiness = clampStat(state.happiness + 5);
      addLocalAffinity(3);
      addLocalAffinity(3, guestId);
      const guestName = state.petNames[guestId] || preset.name;
      message = `已邀請 ${guestName} 來房間玩！（好感度 +3）`;
      break;
    }
    case "dismiss_visitor":
      state.visitorId = "";
      message = "好友已回家囉";
      break;
    case "interact_visitor": {
      if (!state.visitorId) return { ok: false, message: "目前沒有訪客" };
      const preset = petList.find(p => p.id === state.visitorId);
      state.happiness = clampStat(state.happiness + 4);
      addLocalAffinity(4);
      addLocalAffinity(4, state.visitorId);
      const guestName = state.petNames[state.visitorId] || (preset ? preset.name : state.visitorId);
      message = `和 ${guestName} 一起玩得很開心！（好感度 +4）`;
      break;
    }
    case "select_room": {
      const targetRoom = String(extra.roomBg || "");
      if (!roomList.some(r => r.id === targetRoom)) return { ok: false, message: "找不到這個布景" };
      state.roomBg = targetRoom;
      message = "已切換房間布景";
      break;
    }
    case "pet":
      state.happiness = clampStat(state.happiness + 8);
      state.energy = clampStat(state.energy - 2);
      addLocalAffinity(5);
      message = "摸摸完成（好感度 +5）";
      break;
    case "feed":
      if (Number(state.coins || 0) < 8) return { ok: false, message: "金幣不足" };
      state.coins = Number(state.coins) - 8;
      state.hunger = clampStat(state.hunger + 22);
      state.happiness = clampStat(state.happiness + 4);
      addLocalAffinity(4);
      message = "餵食完成（好感度 +4）";
      break;
    case "water":
      state.energy = clampStat(state.energy + 12);
      state.happiness = clampStat(state.happiness + 2);
      addLocalAffinity(2);
      message = "已喝水（好感度 +2）";
      break;
    case "rest":
      state.energy = clampStat(state.energy + 25);
      state.happiness = clampStat(state.happiness + 3);
      addLocalAffinity(3);
      message = "休息完成（好感度 +3）";
      break;
    case "daily": {
      const today = getTodayStr();
      if (state.lastDaily === today) return { ok: false, message: "今日已領取" };
      state.lastDaily = today;
      state.coins = Number(state.coins || 0) + 30;
      addLocalAffinity(6);
      message = "獲得 30 金幣與好感度 +6";
      break;
    }
    case "limu_game_start":
      state.lastLimuGameAt = Math.floor(Date.now() / 1000);
      message = "Limu 想玩小遊戲！";
      break;
    case "limu_game_result": {
      const won = Boolean(extra.won);
      state.lastLimuGameAt = Math.floor(Date.now() / 1000);
      if (won) {
        const reward = 20;
        state.coins = Number(state.coins) + reward;
        state.happiness = clampStat(state.happiness + 10);
        addLocalAffinity(8, "limu");
        message = `猜對了！獲得 ${reward} 金幣與好感度 +8`;
      } else {
        state.happiness = clampStat(state.happiness + 2);
        addLocalAffinity(2, "limu");
        message = "猜錯了，下次再試一次！（好感度 +2）";
      }
      break;
    }
    case "buy": {
      const item = extra.item || {};
      const id = String(item.id || "");
      const price = Math.max(0, Number(item.price || 0));
      const type = item.type || "";
      const value = item.value || "";
      const isFood = ["food", "drink"].includes(type);
      if (!["theme", "floor", "hat", "food", "drink"].includes(type)) {
        return { ok: false, message: "無效的物品" };
      }
      if (!isFood && state.owned.includes(id)) {
        if (type === "hat") state.hat = (state.hat === value) ? "" : value;
        else state[type] = value;
        addLocalAffinity(1);
        message = "已套用";
        break;
      }
      if (Number(state.coins || 0) < price) return { ok: false, message: "金幣不足" };
      state.coins = Number(state.coins) - price;
      if (!isFood) state.owned.push(id);
      if (type === "food") {
        state.hunger = clampStat(state.hunger + Number(item.amount || 20));
        state.happiness = clampStat(state.happiness + 5);
        addLocalAffinity(3);
      } else if (type === "drink") {
        state.energy = clampStat(state.energy + Number(item.amount || 15));
        state.happiness = clampStat(state.happiness + 3);
        addLocalAffinity(2);
      } else if (type === "hat") {
        state.hat = value;
        addLocalAffinity(3);
      } else {
        state[type] = value;
        addLocalAffinity(2);
      }
      message = isFood ? "已使用（好感度提升）" : "已購買（好感度提升）";
      break;
    }
    case "random": {
      const themes = ["", "theme-lavender", "theme-peach"];
      const floors = ["", "floor-wood", "floor-stone"];
      state.theme = themes[Math.floor(Math.random() * themes.length)];
      state.floor = floors[Math.floor(Math.random() * floors.length)];
      message = "已隨機切換色調";
      break;
    }
    case "tick":
      state.hunger = clampStat(state.hunger - 1);
      state.energy = clampStat(state.energy - 1);
      if (state.hunger < 30) state.happiness = clampStat(state.happiness - 1);
      message = "狀態已更新";
      break;
    default:
      return { ok: false, message: "找不到這個操作" };
  }
  saveLocalState();
  return { ok: true, message, state };
}

function getAffinityRank(score) {
  const n = Number(score || 0);
  if (n >= 85) return "靈魂夥伴";
  if (n >= 60) return "摯友";
  if (n >= 35) return "默契";
  if (n >= 15) return "熟絡";
  return "初識";
}

let petPosPercent = 36;
let petBottomPx = 36;
let petTargetPercent = 65;
let petFacing = "right";
let isMoving = false;
let isBusyAction = false;
let isDeskReplacing = false;
let isLimuGameActive = false;
let limuGameReadyToOpen = false;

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

function isLimuCharacter() {
  return (state.petId || "").toLowerCase() === "limu";
}

function canOpenLimuGameOnClick() {
  if (!isLimuCharacter()) return false;
  const imgSrc = String($("petImage")?.dataset?.currentSrc || $("petImage")?.getAttribute("src") || "");
  return Boolean(
    isLimuGameActive ||
    limuGameReadyToOpen ||
    imgSrc.includes("limugame") ||
    imgSrc.includes("game.png")
  );
}

function tryOpenLimuGameFromPetClick() {
  if (!isLimuCharacter()) return false;
  if (canOpenLimuGameOnClick()) {
    openGuessModal();
    return true;
  }
  return false;
}

function getNormalRoomStatusText() {
  if (state.visitorId && state.petNames[state.visitorId]) {
    return `與 ${state.petNames[state.visitorId]} 一起散步中`;
  }
  return state.happiness > 65 ? "散步中" : "需要照顧";
}

function resetDeskStatusToNormal() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting) return;
  const normalText = getNormalRoomStatusText();
  if ($("speechBubble")) $("speechBubble").textContent = state.happiness > 65 ? "散步中" : "需要照顧";
  if ($("roomMessage")) $("roomMessage").textContent = normalText;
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

  if ($("speechBubble")) $("speechBubble").textContent = `和 ${guestName} 互動中♡`;
  if ($("visitorBubble")) $("visitorBubble").textContent = `和 ${hostName} 互動中♡`;
  if ($("roomMessage")) $("roomMessage").textContent = `${hostName} 與 ${guestName} 正在互動`;

  mutualCooldownUntil = Date.now() + MUTUAL_INTERACT_DURATION + MUTUAL_COOLDOWN_MS;

  mutualInteractTimer = setTimeout(() => {
    isMutualInteracting = false;
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    if ($("visitorImage")) $("visitorImage").dataset.currentSrc = "";
    if ($("visitorBubble")) $("visitorBubble").textContent = "來找你玩囉！";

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
  if (isDeskReplacing) return;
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
  dragOriginLeftPx = wrapRect.left - sceneRect.left;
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
  if (state.visitorId && $("visitorImage")) {
    $("visitorImage").dataset.currentSrc = "";
    applyVisitorWalkGif();
  }
  if ($("speechBubble")) $("speechBubble").textContent = "移動中";
  if ($("roomMessage")) $("roomMessage").textContent = "移動角色中（放開後不觸發摸摸）";
}

function updatePetPointerMove(clientX, clientY) {
  if (!isPointerDownOnPet || isDeskReplacing) return;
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
  const wrapWidth = wrap.offsetWidth || 146;
  const wrapHeight = wrap.offsetHeight || 150;

  const minX = 8;
  const maxX = Math.max(minX + 10, sceneRect.width - wrapWidth - 8);
  const minY = 12;
  const maxY = Math.max(minY + 10, sceneRect.height - wrapHeight - 12);

  const nextLeftPx = Math.min(maxX, Math.max(minX, dragOriginLeftPx + dx));
  const nextBottomPx = Math.min(maxY, Math.max(minY, dragOriginBottomPx - dy));

  if (Math.abs(dx) > 2) {
    petFacing = dx < 0 ? "left" : "right";
  }

  petPosPercent = ((nextLeftPx + wrapWidth / 2) / sceneRect.width) * 100;
  petBottomPx = nextBottomPx;

  wrap.style.transform = "none";
  wrap.style.top = "auto";
  wrap.style.left = `${nextLeftPx.toFixed(1)}px`;
  wrap.style.bottom = `${nextBottomPx.toFixed(1)}px`;

  checkDeskCollision();
  checkMutualTouch();
}

function finishPetPointer() {
  if (!isPointerDownOnPet) return false;
  const wasMovingMode = isDraggingPet;
  isPointerDownOnPet = false;
  isDraggingPet = false;

  const wrap = $("petWrap");
  if (wrap) wrap.classList.remove("dragging");

  if (wasMovingMode) {
    suppressNextPetClickUntil = Date.now() + 260;
    if (isDeskReplacing || isMutualInteracting) return false;

    isBusyAction = false;
    if (isLimuGameActive) {
      enterLimuGamePrompt();
      return false;
    }
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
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
  if (canOpenLimuGameOnClick()) {
    openGuessModal();
    return;
  }
  if (isDraggingPet) return;
  if (await request("pet")) {
    setPetImage("happy", 1600);
    $("pet")?.classList.add("petted");
    if ($("speechBubble")) $("speechBubble").textContent = "摸摸中…";
    setTimeout(() => {
      $("pet")?.classList.remove("petted");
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

  if ($("speechBubble")) $("speechBubble").textContent = "桌子使用中";
  if ($("roomMessage")) $("roomMessage").textContent = "桌子使用中";

  deskCooldownUntil = Date.now() + DESK_REPLACE_DURATION + DESK_COOLDOWN_MS;

  deskReplaceTimer = setTimeout(() => {
    stageEl.classList.remove("active");
    stageImg.removeAttribute("src");
    deskEl.classList.remove("desk-hidden");
    petWrap.classList.remove("hidden-for-desk");

    isDeskReplacing = false;
    if (isLimuGameActive) {
      enterLimuGamePrompt();
      return;
    }
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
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
  if (!isLimuCharacter()) return;
  if (isDeskReplacing || isDraggingPet) return;

  isLimuGameActive = true;
  limuGameReadyToOpen = true;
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
  if ($("speechBubble")) $("speechBubble").textContent = "點我玩小遊戲！";
  if ($("roomMessage")) $("roomMessage").textContent = "Limu 準備了小遊戲（點擊人物開始）";
  toast("Limu 準備了互動小遊戲，點擊人物開始！");
}

function checkLimuHourlyGame() {
  if (!isLimuCharacter()) {
    limuGameReadyToOpen = false;
    isLimuGameActive = false;
    return;
  }
  if (isDeskReplacing || isDraggingPet) return;

  const nowSec = Math.floor(Date.now() / 1000);
  const lastAt = Number(state.lastLimuGameAt || 0);
  if (lastAt === 0 || (nowSec - lastAt) >= LIMU_GAME_INTERVAL_SEC || limuGameReadyToOpen) {
    enterLimuGamePrompt();
  }
}

function openGuessModal() {
  const modal = $("guessModal");
  if (!modal) return;
  const titleEl = $("guessTitle");
  const box1 = $("guessBox1");
  const box2 = $("guessBox2");
  const img1 = $("guessImg1");
  const img2 = $("guessImg2");
  const replayBtn = $("guessReplayBtn");

  if (titleEl) titleEl.textContent = "猜猜看";
  if (box1) box1.disabled = false;
  if (box2) box2.disabled = false;
  if (replayBtn) replayBtn.classList.remove("show");

  setImgWithFallback(img1, ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);
  setImgWithFallback(img2, ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);

  modal.classList.add("show");
  request("limu_game_start");
}

function closeGuessModal() {
  $("guessModal")?.classList.remove("show");
  isLimuGameActive = false;
  limuGameReadyToOpen = false;
  isBusyAction = false;
  if ($("petImage")) $("petImage").dataset.currentSrc = "";
  resetDeskStatusToNormal();
  applyWalkGif();
  pickNextWalkTarget();
}

async function handleGuessPick(chosenBox) {
  const box1 = $("guessBox1");
  const box2 = $("guessBox2");
  const chosenImg = chosenBox === 1 ? $("guessImg1") : $("guessImg2");
  const titleEl = $("guessTitle");
  const replayBtn = $("guessReplayBtn");

  if (box1) box1.disabled = true;
  if (box2) box2.disabled = true;

  const isCorrect = Math.random() < 0.5;

  if (isCorrect) {
    if (titleEl) titleEl.textContent = "猜對了！";
    setImgWithFallback(
      chosenImg,
      ["images/game/correct.png", "images/pet/correct.png"],
      DEFAULT_IMAGES.happy
    );
  } else {
    if (titleEl) titleEl.textContent = "麵包烤焦了！";
    setImgWithFallback(
      chosenImg,
      ["images/game/wrong.png", "images/pet/wrong.png"],
      DEFAULT_IMAGES.sleep
    );
  }

  if (replayBtn) replayBtn.classList.add("show");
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
    wrap.style.transform = "none";
    wrap.style.top = "auto";
    wrap.style.left = `${petPosPercent.toFixed(2)}%`;
    wrap.style.bottom = `${petBottomPx}px`;
    checkDeskCollision();
  }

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

async function request(action, extra = {}) {
  if (!USE_BACKEND) {
    const res = handleLocalAction(action, extra);
    if (!res.ok) {
      toast(res.message);
      return false;
    }
    render();
    if (action !== "tick") toast(res.message);
    return true;
  }

  try {
    const response = await fetch(location.href, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...extra })
    });
    const data = await response.json();
    if (!data.ok) { toast(data.message); return false; }
    Object.assign(state, data.state);
    render();
    if (action !== "tick") toast(data.message);
    return true;
  } catch (err) {
    const res = handleLocalAction(action, extra);
    if (!res.ok) {
      toast(res.message);
      return false;
    }
    render();
    if (action !== "tick") toast(res.message);
    return true;
  }
}

function toast(msg) {
  const el = $("toast");
  if (!el) return;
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
  limuGameReadyToOpen = false;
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
  if ($("petImage")) $("petImage").dataset.currentSrc = "";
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
  box.style.display = "grid";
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
  box.style.display = "flex";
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
  box.style.display = "grid";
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
  try {
    const curAff = Number(state.affinities?.[state.petId] ?? state.affinity ?? 0);
    state.affinity = curAff;
    const days = Number(state.daysCount || 1);

    if ($("coinCount")) $("coinCount").textContent = state.coins;
    if ($("daysCount")) $("daysCount").textContent = days;
    if ($("cardDaysCount")) $("cardDaysCount").textContent = days;
    if ($("petNameDisplay")) $("petNameDisplay").textContent = state.petName;
    if ($("petCardName")) $("petCardName").textContent = state.petName;
    const nameInput = document.querySelector('input[name="pet_name"]');
    if (nameInput && document.activeElement !== nameInput) {
      nameInput.value = state.petName;
    }

    ["hunger", "happiness", "energy"].forEach(k => {
      if ($(k + "Bar")) $(k + "Bar").style.width = clampStat(state[k]) + "%";
      if ($(k + "Value")) $(k + "Value").textContent = clampStat(state[k]) + "%";
    });
    if ($("affinityBar")) $("affinityBar").style.width = clampStat(curAff) + "%";
    if ($("affinityValue")) $("affinityValue").textContent = clampStat(curAff) + "%";
    if ($("affinityRank")) $("affinityRank").textContent = getAffinityRank(curAff);

    if ($("moodTag")) $("moodTag").textContent = state.happiness > 65 ? "良好" : state.happiness > 35 ? "普通" : "偏低";
    if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) {
      resetDeskStatusToNormal();
    }

    const isCustomRoom = (state.roomBg && state.roomBg !== "default");
    const scene = $("roomScene");
    if (scene) {
      scene.className = "room-scene " + [state.theme, state.floor, isCustomRoom ? "custom-room" : ""].filter(Boolean).join(" ");
    }

    const petImgEl = $("petImage");
    if (petImgEl) {
      petImgEl.style.pointerEvents = "auto";
      petImgEl.addEventListener("click", e => {
        if (Date.now() < suppressNextPetClickUntil) return;
        if (dragMovedDistance >= DRAG_THRESHOLD_PX) return;
        if (tryOpenLimuGameFromPetClick()) {
          e.stopPropagation();
          e.preventDefault();
        }
      });
    }

    const petEl = $("pet");
    if (petEl) {
      petEl.querySelector(".hat")?.remove();
      if (state.hat) {
        const hat = document.createElement("span");
        hat.className = "hat";
        hat.textContent = state.hat;
        petEl.append(hat);
      }
    }
    setRoomBg();
    updateDeskImage();
    if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) applyWalkGif();
    renderPetSelector();
    renderInviteControls();
    renderVisitor();
    renderRoomSelector();
  } catch (err) {
    console.error("render error:", err);
  }
}

function showTab(tab) {
  const targetTab = catalog[tab] ? tab : "decorate";
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === targetTab));
  const grid = document.createElement("div");
  grid.className = "item-grid";

  catalog[targetTab].forEach(item => {
    const owned = state.owned.includes(item.id);
    const food = ["food", "drink"].includes(item.type);
    const equipped = (item.type === "theme" && state.theme === item.value) ||
                     (item.type === "floor" && state.floor === item.value) ||
                     (item.type === "hat" && state.hat === item.value);

    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `<div class="item-visual">${item.visual}</div><strong>${item.name}</strong><small>${item.desc}</small>`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = food ? `${item.price} ✦` : owned ? (equipped ? "使用中" : "套用") : `${item.price} ✦`;
    btn.disabled = (!owned && Number(state.coins || 0) < item.price);

    btn.onclick = async () => {
      if (await request("buy", { item })) {
        if (item.type === "food") {
          setPetImage("eat", 1600);
          if ($("speechBubble")) $("speechBubble").textContent = "進食中";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
        } else if (item.type === "drink") {
          setPetImage("drink", 1400);
          if ($("speechBubble")) $("speechBubble").textContent = "已喝水";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1400);
        }
        showTab(targetTab);
      }
    };
    card.append(btn);
    grid.append(card);
  });
  $("tabContent")?.replaceChildren(grid);
}

let petGameInitialized = false;

function initPetGame() {
  if (petGameInitialized) return;
  petGameInitialized = true;
  try {
    renderPetSelector();
    renderInviteControls();
    renderRoomSelector();

    document.querySelectorAll(".tab,[data-tab]").forEach(b => {
      b.addEventListener("click", () => {
        const tabName = b.dataset.tab;
        if (!tabName) return;
        showTab(tabName);
        if (b.classList.contains("text-button")) {
          document.querySelector(".bottom-section")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    const renameForm = document.querySelector(".rename-form");
    if (renameForm) {
      renameForm.addEventListener("submit", e => {
        e.preventDefault();
        const input = renameForm.querySelector('input[name="pet_name"]');
        if (input) request("rename", { name: input.value });
      });
    }

    if ($("petBtn")) $("petBtn").onclick = performPetAction;

    const petWrap = $("petWrap");
    if (petWrap) {
      petWrap.addEventListener("dragstart", e => e.preventDefault());
      petWrap.addEventListener("pointerdown", e => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
        e.preventDefault();
        try { petWrap.setPointerCapture?.(e.pointerId); } catch (_) {}
        preparePetPointerDown(e.clientX, e.clientY);
      });
      petWrap.addEventListener("click", e => {
        if (Date.now() < suppressNextPetClickUntil) return;
        if (dragMovedDistance >= DRAG_THRESHOLD_PX) return;
        if (tryOpenLimuGameFromPetClick()) {
          e.stopPropagation();
          e.preventDefault();
        }
      });
    }

    document.addEventListener("pointermove", e => {
      if (!isPointerDownOnPet) return;
      e.preventDefault();
      updatePetPointerMove(e.clientX, e.clientY);
    });

    document.addEventListener("pointerup", () => {
      if (!isPointerDownOnPet) return;
      const shouldPet = finishPetPointer();
      if (shouldPet && Date.now() >= suppressNextPetClickUntil) {
        if (canOpenLimuGameOnClick()) {
          openGuessModal();
        } else {
          performPetAction();
        }
      }
    });

    document.addEventListener("pointercancel", () => {
      if (!isPointerDownOnPet) return;
      finishPetPointer();
    });

    const petEl = $("pet");
    if (petEl) {
      petEl.addEventListener("click", e => {
        if (Date.now() < suppressNextPetClickUntil) return;
        if (dragMovedDistance >= DRAG_THRESHOLD_PX) return;
        if (tryOpenLimuGameFromPetClick()) {
          e.stopPropagation();
          e.preventDefault();
        }
      });
      petEl.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (canOpenLimuGameOnClick()) {
            openGuessModal();
            return;
          }
          performPetAction();
        }
      });
    }

    if ($("visitorWrap")) {
      $("visitorWrap").addEventListener("click", async () => {
        if (!state.visitorId) return;
        const lines = ["好喜歡你的房間！", "一起散步吧～", "今天天氣真好！", "謝謝你邀請我來！"];
        if ($("visitorBubble")) $("visitorBubble").textContent = lines[Math.floor(Math.random() * lines.length)];
        clearTimeout(visitorBubbleTimer);
        visitorBubbleTimer = setTimeout(() => {
          if ($("visitorBubble")) $("visitorBubble").textContent = "來找你玩囉！";
        }, 2500);
        await request("interact_visitor");
      });
    }

    if ($("feedBtn")) {
      $("feedBtn").onclick = async () => {
        if (await request("feed")) {
          setPetImage("eat", 1600);
          if ($("speechBubble")) $("speechBubble").textContent = "進食中";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
        }
      };
    }

    if ($("waterBtn")) {
      $("waterBtn").onclick = async () => {
        if (await request("water")) {
          setPetImage("drink", 1400);
          if ($("speechBubble")) $("speechBubble").textContent = "已喝水";
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1400);
        }
      };
    }

    if ($("restBtn")) {
      $("restBtn").onclick = async () => {
        if (await request("rest")) {
          setPetImage("sleep", 3000);
          $("pet")?.classList.add("sleeping");
          if ($("speechBubble")) $("speechBubble").textContent = "休息中";
          setTimeout(() => {
            $("pet")?.classList.remove("sleeping");
            if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal();
          }, 3000);
        }
      };
    }

    if ($("guessCloseBtn")) $("guessCloseBtn").onclick = closeGuessModal;
    if ($("guessBox1")) $("guessBox1").onclick = () => handleGuessPick(1);
    if ($("guessBox2")) $("guessBox2").onclick = () => handleGuessPick(2);
    if ($("guessReplayBtn")) $("guessReplayBtn").onclick = openGuessModal;

    if ($("dailyBtn")) $("dailyBtn").onclick = () => request("daily");
    if ($("randomRoomBtn")) $("randomRoomBtn").onclick = () => request("random");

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
  } catch (err) {
    console.error("initPetGame error:", err);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPetGame);
} else {
  initPetGame();
}
