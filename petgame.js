// My Little Space — 桌寵小日常 (petgame.js) — 支援繁中 / English / 日本語

const STORAGE_KEY_1 = "my_little_space_pet_state_v1";
const LANG_STORAGE_KEY = "my_little_space_lang_v1";
const AUTO_TIME_ROOM_STORAGE_KEY = "my_little_space_auto_time_room_v1";
const PLUSH_BUFF_DURATION_SEC = 3600; // 1 小時

const I18N = {
  "zh-TW": {
    langLabel: "繁中",
    pageTitle: "My Little Space — 桌寵小日常",
    daysLabel: "已陪伴",
    daysUnit: "天",
    accDaysLabel: "累積",
    rooms: {
      default: "預設房間",
      day: "白天房間",
      night: "夜晚房間",
      garden: "花園房間",
      red: "紅色房間",
      pink: "粉色房間"
    },
    timeSyncOn: "跟隨時間：開",
    timeSyncOff: "跟隨時間：關",
    timeSyncSwitchedRoom: "已依目前時間切換為{room}",
    timeDialogue: {
      morning: ["早安，窗外剛亮起來。", "晨光落在窗台上了。", "新的一天，先伸個懶腰。"],
      afternoon: ["午後陽光挺暖。", "窗外的雲走得很慢。", "待在這裡剛剛好。"],
      evening: ["天色暗下來了。", "傍晚的風安安靜靜。", "差不多該把燈打開了。"],
      night: ["窗外有星星了。", "夜裡很安靜，慢慢來。", "晚安，想靠著窗邊發呆。"]
    },
    catalog: {
      lavender: { name: "淡紫牆面", desc: "牆色切換" },
      peach: { name: "暖米牆面", desc: "牆色切換" },
      wood: { name: "木地板", desc: "地板材質" },
      stone: { name: "灰地板", desc: "地板材質" },
      bow: { name: "蝴蝶結", desc: "頭飾" },
      crown: { name: "皇冠", desc: "頭飾" },
      flowerhat: { name: "小花", desc: "頭飾" },
      beret: { name: "帽子", desc: "頭飾" },
      snack: { name: "蛋糕", desc: "飽食 +25" },
      berry: { name: "莓果", desc: "飽食 +18" },
      milk: { name: "牛奶", desc: "體力 +20" },
      cookie: { name: "餅乾", desc: "飽食 +30" }
    },
    ranks: { soulmate: "靈魂夥伴", bestie: "摯友", close: "默契", familiar: "熟絡", new: "初識" },
    mood: { good: "良好", normal: "正常", low: "偏低" },
    status: {
      walking: "散步中",
      needCare: "需要照顧",
      walkingWith: "與 {name} 一起散步中",
      interactingBubble: "和 {name} 互動中♡",
      interactingRoom: "{host} 與 {guest} 正在互動",
      visitorDefault: "來找你玩囉！",
      movingBubble: "移動中",
      movingRoom: "移動角色中（放開後不觸發摸摸）",
      movedToast: "已移動位置",
      petting: "摸摸中♡",
      eating: "進食中",
      drinking: "已喝水",
      sleeping: "睡覺休息中",
      drowsy: "打瞌睡中…",
      hungry: "肚子餓了…",
      deskInUse: "桌子使用中",
      limuGameBubble: "點我玩小遊戲！",
      limuGameRoom: "Limu 準備了小遊戲（點擊人物開始）",
      limuGameToast: "Limu 準備了互動小遊戲，點擊人物開始！",
      visitorLines: ["好喜歡你的房間！", "一起散步吧～", "今天天氣真好！", "謝謝你邀請我來！"]
    },
    ui: {
      switchTag: "切換",
      inUse: "使用中",
      apply: "套用",
      inviteBtn: "邀請 {name}",
      visiting: "作客中",
      inviteAction: "邀請 ✦",
      dismissBtn: "請回家",
      guessTitle: "猜猜看",
      guessWin: "猜對了！獲得玩偶",
      guessLose: "麵包烤焦了！"
    },
    msg: {
      done: "完成",
      emptyName: "名字不能為空",
      renamed: "已更新名字",
      petNotFound: "找不到這隻寵物",
      petSwitched: "已切換寵物",
      friendNotFound: "找不到這隻好友",
      cannotInviteSelf: "不能邀請自己喔",
      invited: "已邀請 {name} 來房間玩！（好感度 +3）",
      dismissed: "好友已回家囉",
      noVisitor: "目前沒有訪客",
      interactedVisitor: "和 {name} 一起玩得很開心！（好感度 +4）",
      roomNotFound: "找不到這個布景",
      roomSwitched: "已切換房間布景",
      petted: "摸摸完成（好感度 +5）",
      notEnoughCoins: "金幣不足",
      fed: "餵食完成（好感度 +4）",
      watered: "已喝水（好感度 +2）",
      rested: "睡覺休息完成（好感度 +3）",
      dailyClaimed: "今日已領取",
      dailyReward: "獲得 30 金幣與好感度 +6",
      limuStart: "Limu 想玩小遊戲！",
      limuWin: "猜對了！獲得玩偶、{reward} 金幣與好感度 +8（1 小時內全員換玩偶造型）",
      limuLose: "猜錯了，下次再試一次！（好感度 +2）",
      plushExpired: "玩偶造型時間已結束",
      invalidItem: "無效的物品",
      applied: "已套用",
      usedItem: "已使用（好感度提升）",
      boughtItem: "已購買（好感度提升）",
      randomTheme: "已隨機切換色調",
      tick: "狀態已更新",
      unknownAction: "找不到這個操作"
    },
    dom: {
      "#petBtn": "摸摸",
      "#feedBtn": "餵食",
      "#waterBtn": "喝水",
      "#restBtn": "睡覺",
      "#guessCloseBtn": "×",
      "#guessReplayBtn": "再玩一次",
      '[data-tab="decorate"]': "房間色調",
      '[data-tab="wardrobe"]': "配件",
      '[data-tab="shop"]': "食物"
    },
    domTextMap: {
      "桌寵小遊戲": "桌寵小遊戲",
      "拖曳移動位置；點擊或按「摸摸」進行互動。": "拖曳移動位置；點擊或按「摸摸」進行互動。",
      "🎮 2048 賺金幣": "🎮 2048 賺金幣",
      "✦ 前往 2048 小遊戲": "✦ 前往 2048 小遊戲",
      "每日簽到": "每日簽到",
      "房間": "房間",
      "訪客": "訪客",
      "佈置": "佈置",
      "狀態": "狀態",
      "改名": "改名",
      "寵物清單": "寵物清單",
      "邀請好友來房間": "邀請好友來房間",
      "房間布景": "房間布景",
      "物品與佈置": "物品與佈置",
      "點擊購買或切換": "點擊購買或切換",
      "房間色調": "房間色調",
      "配件": "配件",
      "食物": "食物",
      "猜猜看": "猜猜看",
      "再玩一次": "再玩一次"
    }
  },
  "en": {
    langLabel: "EN",
    pageTitle: "My Little Space — Desktop Pet",
    daysLabel: "Together",
    daysUnit: "days",
    accDaysLabel: "Total",
    rooms: {
      default: "Default Room",
      day: "Day Room",
      night: "Night Room",
      garden: "Garden Room",
      red: "Red Room",
      pink: "Pink Room"
    },
    timeSyncOn: "Time Sync: ON",
    timeSyncOff: "Time Sync: OFF",
    timeSyncSwitchedRoom: "Switched to {room} for current time",
    timeDialogue: {
      morning: ["Morning—light is creeping in.", "Sunbeams on the windowsill.", "A slow stretch to start the day."],
      afternoon: ["Nice warm afternoon light.", "Clouds are drifting slowly.", "Feels just right in here."],
      evening: ["Sky is turning soft dusk.", "Evening breeze is quiet.", "Time for a cozy lamp."],
      night: ["Stars are out past the glass.", "Quiet night, take it easy.", "Goodnight by the window."]
    },
    catalog: {
      lavender: { name: "Lavender Wall", desc: "Wall color" },
      peach: { name: "Cream Peach Wall", desc: "Wall color" },
      wood: { name: "Wood Floor", desc: "Floor style" },
      stone: { name: "Stone Floor", desc: "Floor style" },
      bow: { name: "Ribbon Bow", desc: "Headwear" },
      crown: { name: "Mini Crown", desc: "Headwear" },
      flowerhat: { name: "Little Flower", desc: "Headwear" },
      beret: { name: "Cozy Beret", desc: "Headwear" },
      snack: { name: "Shortcake", desc: "Hunger +25" },
      berry: { name: "Fresh Berries", desc: "Hunger +18" },
      milk: { name: "Warm Milk", desc: "Energy +20" },
      cookie: { name: "Butter Cookie", desc: "Hunger +30" }
    },
    ranks: { soulmate: "Soulmate", bestie: "Bestie", close: "Close Pal", familiar: "Friendly", new: "New Friend" },
    mood: { good: "Great", normal: "Normal", low: "Low" },
    status: {
      walking: "Strolling",
      needCare: "Needs care",
      walkingWith: "Strolling with {name}",
      interactingBubble: "Hanging out with {name}♡",
      interactingRoom: "{host} & {guest} are playing together",
      visitorDefault: "Came to visit!",
      movingBubble: "Moving",
      movingRoom: "Moving pet (won't trigger pet on release)",
      movedToast: "Position updated",
      petting: "Happy♡",
      eating: "Eating...",
      drinking: "Hydrated!",
      sleeping: "Sleeping...",
      drowsy: "Dozing off…",
      hungry: "Hungry…",
      deskInUse: "Using the desk",
      limuGameBubble: "Tap me to play!",
      limuGameRoom: "Limu has a mini-game ready (tap Limu to start)",
      limuGameToast: "Limu wants to play a mini-game! Tap Limu to start.",
      visitorLines: ["Love your room!", "Let's take a walk~", "Such nice weather today!", "Thanks for inviting me!"]
    },
    ui: {
      switchTag: "Switch",
      inUse: "Active",
      apply: "Apply",
      inviteBtn: "Invite {name}",
      visiting: "Visiting",
      inviteAction: "Invite ✦",
      dismissBtn: "Send Home",
      guessTitle: "Guess the Box",
      guessWin: "You won a plush!",
      guessLose: "Wrong box!"
    },
    msg: {
      done: "Done",
      emptyName: "Name cannot be empty",
      renamed: "Name updated",
      petNotFound: "Pet not found",
      petSwitched: "Switched pet",
      friendNotFound: "Friend not found",
      cannotInviteSelf: "Cannot invite yourself",
      invited: "Invited {name} over! (Affinity +3)",
      dismissed: "Friend went home",
      noVisitor: "No visitor right now",
      interactedVisitor: "Had fun playing with {name}! (Affinity +4)",
      roomNotFound: "Room theme not found",
      roomSwitched: "Room theme updated",
      petted: "Petted! (Affinity +5)",
      notEnoughCoins: "Not enough coins",
      fed: "Fed! (Affinity +4)",
      watered: "Drank water! (Affinity +2)",
      rested: "Slept well! (Affinity +3)",
      dailyClaimed: "Already claimed today",
      dailyReward: "Got 30 coins & Affinity +6",
      limuStart: "Limu wants to play!",
      limuWin: "Won a plush, {reward} coins & Affinity +8 (Plush mode for 1h)",
      limuLose: "Missed! Try again next time (Affinity +2)",
      plushExpired: "Plush mode ended",
      invalidItem: "Invalid item",
      applied: "Applied",
      usedItem: "Used! (Affinity up)",
      boughtItem: "Purchased! (Affinity up)",
      randomTheme: "Colors randomized",
      tick: "Stats updated",
      unknownAction: "Unknown action"
    },
    dom: {
      "#petBtn": "Pet",
      "#feedBtn": "Feed",
      "#waterBtn": "Water",
      "#restBtn": "Sleep",
      "#guessCloseBtn": "×",
      "#guessReplayBtn": "Play Again",
      '[data-tab="decorate"]': "Room Colors",
      '[data-tab="wardrobe"]': "Accessories",
      '[data-tab="shop"]': "Food"
    },
    domTextMap: {
      "桌寵小遊戲": "Desktop Pet",
      "拖曳移動位置；點擊或按「摸摸」進行互動。": "Drag to move around; tap or press \"Pet\" to interact.",
      "🎮 2048 賺金幣": "🎮 2048 Coins",
      "✦ 前往 2048 小遊戲": "✦ Play 2048 Mini-Game",
      "每日簽到": "Daily Check-in",
      "房間": "Room",
      "訪客": "Guest",
      "佈置": "Decor",
      "狀態": "Status",
      "改名": "Rename",
      "寵物清單": "Pet List",
      "邀請好友來房間": "Invite a Friend",
      "房間布景": "Room Scene",
      "物品與佈置": "Items & Decor",
      "點擊購買或切換": "Click to buy or equip",
      "房間色調": "Room Colors",
      "配件": "Accessories",
      "食物": "Food",
      "猜猜看": "Guess the Box",
      "再玩一次": "Play Again"
    }
  },
  "ja": {
    langLabel: "日本語",
    pageTitle: "My Little Space — デスクトップペット",
    daysLabel: "一緒の日数",
    daysUnit: "日目",
    accDaysLabel: "累計",
    rooms: {
      default: "デフォルト部屋",
      day: "昼の部屋",
      night: "夜の部屋",
      garden: "ガーデン部屋",
      red: "赤い部屋",
      pink: "ピンクの部屋"
    },
    timeSyncOn: "時間連動：ON",
    timeSyncOff: "時間連動：OFF",
    timeSyncSwitchedRoom: "現在の時間に合わせて{room}に切り替えました",
    timeDialogue: {
      morning: ["おはよう、窓の外が明るくなったよ。", "窓辺に朝日が差してる。", "まずはゆっくり伸びをしよう。"],
      afternoon: ["午後の日差しがあたたかいね。", "雲がゆっくり流れてる。", "ここが一番落ち着く。"],
      evening: ["空が夕暮れ色に染まってきた。", "夕方の風が静かだね。", "そろそろ明かりをつけようか。"],
      night: ["窓の向こうに星が出てるよ。", "夜は静かでいいね。", "おやすみ、窓辺でぼーっとしよう。"]
    },
    catalog: {
      lavender: { name: "ラベンダー壁", desc: "壁紙変更" },
      peach: { name: "クリーム壁", desc: "壁紙変更" },
      wood: { name: "木の床", desc: "床材変更" },
      stone: { name: "グレーの床", desc: "床材変更" },
      bow: { name: "リボン", desc: "頭飾り" },
      crown: { name: "ミニ王冠", desc: "頭飾り" },
      flowerhat: { name: "お花飾り", desc: "頭飾り" },
      beret: { name: "ベレー帽", desc: "頭飾り" },
      snack: { name: "ショートケーキ", desc: "満腹 +25" },
      berry: { name: "ベリー", desc: "満腹 +18" },
      milk: { name: "ホットミルク", desc: "体力 +20" },
      cookie: { name: "クッキー", desc: "満腹 +30" }
    },
    ranks: { soulmate: "ソウルメイト", bestie: "親友", close: "仲良し", familiar: "顔なじみ", new: "はじめまして" },
    mood: { good: "ごきげん", normal: "ふつう", low: "しょんぼり" },
    status: {
      walking: "おさんぽ中",
      needCare: "お世話が必要",
      walkingWith: "{name} とおさんぽ中",
      interactingBubble: "{name} とふれあい中♡",
      interactingRoom: "{host} と {guest} が遊んでいます",
      visitorDefault: "遊びに来たよ！",
      movingBubble: "移動中",
      movingRoom: "キャラ移動中（離してもなでません）",
      movedToast: "位置を移動しました",
      petting: "なでなで中♡",
      eating: "もぐもぐ中",
      drinking: "お水ゴクゴク",
      sleeping: "ぐっすり睡眠中",
      drowsy: "うとうと中…",
      hungry: "おなかすいた…",
      deskInUse: "デスク使用中",
      limuGameBubble: "タップしてゲーム！",
      limuGameRoom: "Limu のミニゲーム準備完了（タップで開始）",
      limuGameToast: "Limu のミニゲームが遊べます！タップして開始",
      visitorLines: ["素敵なお部屋だね！", "一緒にお散歩しよう～", "今日はいい天気だね！", "招待してくれてありがとう！"]
    },
    ui: {
      switchTag: "切替",
      inUse: "使用中",
      apply: "適用",
      inviteBtn: "{name} を招待",
      visiting: "遊び中",
      inviteAction: "招待 ✦",
      dismissBtn: "お見送り",
      guessTitle: "どっちかな？",
      guessWin: "あたり！ぬいぐるみ獲得",
      guessLose: "パンこげこげになっちゃった"
    },
    msg: {
      done: "完了",
      emptyName: "名前を入力してください",
      renamed: "名前を更新しました",
      petNotFound: "ペットが見つかりません",
      petSwitched: "ペットを切り替えました",
      friendNotFound: "お友達が見つかりません",
      cannotInviteSelf: "自分は招待できません",
      invited: "{name} を部屋に招待しました！（好感度 +3）",
      dismissed: "お友達が帰りました",
      noVisitor: "今は来客がいません",
      interactedVisitor: "{name} と楽しく遊びました！（好感度 +4）",
      roomNotFound: "背景が見つかりません",
      roomSwitched: "部屋の背景を切り替えました",
      petted: "なでなで完了（好感度 +5）",
      notEnoughCoins: "コインが足りません",
      fed: "ごはん完了（好感度 +4）",
      watered: "お水を飲みました（好感度 +2）",
      rested: "ぐっすり眠れました（好感度 +3）",
      dailyClaimed: "本日は受取済みです",
      dailyReward: "30コインと好感度 +6 を獲得",
      limuStart: "Limu がミニゲームで遊びたがっています！",
      limuWin: "あたり！ぬいぐるみ・{reward}コイン・好感度 +8（1時間全員ぬいぐるみ姿）",
      limuLose: "はずれ！また挑戦してね（好感度 +2）",
      plushExpired: "ぬいぐるみ姿の時間が終了しました",
      invalidItem: "無効なアイテムです",
      applied: "適用しました",
      usedItem: "使用しました（好感度アップ）",
      boughtItem: "購入しました（好感度アップ）",
      randomTheme: "色調をランダム変更しました",
      tick: "ステータスを更新しました",
      unknownAction: "不明な操作です"
    },
    dom: {
      "#petBtn": "なでる",
      "#feedBtn": "ごはん",
      "#waterBtn": "お水",
      "#restBtn": "睡眠",
      "#guessCloseBtn": "×",
      "#guessReplayBtn": "もう一度",
      '[data-tab="decorate"]': "部屋の色調",
      '[data-tab="wardrobe"]': "アクセサリー",
      '[data-tab="shop"]': "おやつ"
    },
    domTextMap: {
      "桌寵小遊戲": "デスクトップペット",
      "拖曳移動位置；點擊或按「摸摸」進行互動。": "ドラッグで移動、タップまたは「なでる」でふれあえます。",
      "🎮 2048 賺金幣": "🎮 2048 コイン稼ぎ",
      "✦ 前往 2048 小遊戲": "✦ 2048 ミニゲームへ",
      "每日簽到": "毎日ログイン",
      "房間": "お部屋",
      "訪客": "ゲスト",
      "佈置": "模様替え",
      "狀態": "ステータス",
      "改名": "名前変更",
      "ペット一覧": "ペット一覧",
      "お友達を部屋に招待": "お友達を部屋に招待",
      "部屋の背景": "部屋の背景",
      "アイテム＆模様替え": "アイテム＆模様替え",
      "タップで購入・切り替え": "タップで購入・切り替え",
      "部屋の色調": "部屋の色調",
      "アクセサリー": "アクセサリー",
      "おやつ": "おやつ",
      "どっちかな？": "どっちかな？",
      "もう一度": "もう一度"
    }
  }
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && I18N[saved]) return saved;
  } catch (e) {}
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("en")) return "en";
  return "zh-TW";
}

function getInitialAutoTimeRoom() {
  try {
    const saved = localStorage.getItem(AUTO_TIME_ROOM_STORAGE_KEY);
    if (saved === "0" || saved === "false") return false;
  } catch (e) {}
  return true;
}

let currentLang = getInitialLang();
let autoTimeRoomEnabled = getInitialAutoTimeRoom();
let lastTimePeriod = "";
let timeDialogueTimer = null;
let lastTimeDialogueAt = 0;
let plushWasActive = false;
const originalDomTexts = new WeakMap();

function t(path, vars = {}) {
  const dict = I18N[currentLang] || I18N["zh-TW"];
  const fallbackDict = I18N["zh-TW"];
  const parts = path.split(".");
  let val = dict;
  for (const p of parts) val = val && val[p];
  if (val === undefined) {
    val = fallbackDict;
    for (const p of parts) val = val && val[p];
  }
  if (typeof val !== "string") return val ?? path;
  return val.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

function getTimeContext(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 6 && hour < 11) return { period: "morning", room: "day", label: "06:00–10:59" };
  if (hour >= 11 && hour < 17) return { period: "afternoon", room: "day", label: "11:00–16:59" };
  if (hour >= 17 && hour < 20) return { period: "evening", room: "night", label: "17:00–19:59" };
  return { period: "night", room: "night", label: "20:00–05:59" };
}

function formatDateLabel() {
  const el = document.getElementById("dateLabel");
  if (!el) return;
  const d = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  el.textContent = currentLang === "en"
    ? `${monthsEn[d.getMonth()]} ${d.getDate()} · ${days[d.getDay()]}`
    : `${d.getMonth() + 1}月${d.getDate()}日 · ${days[d.getDay()]}`;
}

function applyStaticDomTranslations() {
  const dict = I18N[currentLang] || I18N["zh-TW"];
  document.documentElement.lang = currentLang === "zh-TW" ? "zh-Hant" : currentLang;
  if (dict.pageTitle) document.title = dict.pageTitle;
  formatDateLabel();

  const daysPill = document.querySelector(".days-pill");
  if (daysPill) {
    const countVal = document.getElementById("daysCount")?.textContent || "1";
    daysPill.innerHTML = `${dict.daysLabel} <span id="daysCount">${countVal}</span> ${dict.daysUnit}`;
  }
  const accSpan = document.querySelector(".affinity-meta > span:first-child");
  if (accSpan) {
    const cardVal = document.getElementById("cardDaysCount")?.textContent || "1";
    accSpan.innerHTML = `${dict.accDaysLabel} <strong id="cardDaysCount">${cardVal}</strong> ${dict.daysUnit}`;
  }

  const randBtn = document.getElementById("randomRoomBtn");
  if (randBtn) {
    randBtn.title = currentLang === "en" ? "Random Colors" : currentLang === "ja" ? "ランダム色調" : "隨機色調";
  }

  if (dict.dom) {
    Object.entries(dict.dom).forEach(([selector, text]) => {
      document.querySelectorAll(selector).forEach(el => {
        if (el.children.length === 0) el.textContent = text;
        else {
          const textNode = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
          if (textNode) textNode.textContent = text;
        }
      });
    });
  }

  const zhMap = dict.domTextMap || {};
  const reverseToZh = {};
  Object.values(I18N).forEach(langObj => {
    if (!langObj.domTextMap) return;
    Object.entries(langObj.domTextMap).forEach(([zhKey, translatedVal]) => {
      reverseToZh[translatedVal] = zhKey;
    });
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest("#langSwitcherBar") || ["SCRIPT", "STYLE"].includes(parent.tagName)) continue;
    const raw = node.textContent;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    let baseZh = originalDomTexts.get(node);
    if (!baseZh) {
      if (zhMap[trimmed]) baseZh = trimmed;
      else if (reverseToZh[trimmed]) baseZh = reverseToZh[trimmed];
      if (baseZh) originalDomTexts.set(node, baseZh);
    }
    if (baseZh && zhMap[baseZh]) node.textContent = raw.replace(trimmed, zhMap[baseZh]);
  }

  const nameInput = document.querySelector('input[name="pet_name"]');
  if (nameInput) {
    nameInput.placeholder = currentLang === "en" ? "New name" : currentLang === "ja" ? "新しい名前" : "新名字";
  }

  document.querySelectorAll("[data-set-lang]").forEach(btn => {
    const active = btn.dataset.setLang === currentLang;
    btn.classList.toggle("active", active);
    if (btn.closest("#langSwitcherBar")) {
      btn.style.background = active ? "#61755e" : "transparent";
      btn.style.color = active ? "#fffefa" : "#5d7259";
    }
  });
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
  applyStaticDomTranslations();
  render();
  const activeTabBtn = document.querySelector(".tab.active");
  showTab(activeTabBtn?.dataset?.tab || "decorate");
}

function mountLanguageSwitcher() {
  const existingBtns = document.querySelectorAll("[data-set-lang]");
  if (existingBtns.length > 0) {
    existingBtns.forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.setLang)));
    return;
  }
  if (document.getElementById("langSwitcherBar")) return;

  const bar = document.createElement("div");
  bar.id = "langSwitcherBar";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Language Switcher");
  bar.style.cssText = [
    "display:inline-flex", "align-items:center", "gap:2px", "padding:3px",
    "border-radius:999px", "background:#fffefa", "border:1px solid #d5e0cf", "flex-shrink:0"
  ].join(";");

  [
    { code: "zh-TW", label: "繁中" },
    { code: "en", label: "EN" },
    { code: "ja", label: "日本語" }
  ].forEach(item => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.setLang = item.code;
    b.textContent = item.label;
    b.style.cssText = [
      "border:none", "border-radius:999px", "padding:4px 9px", "font-family:inherit",
      "font-size:11px", "font-weight:700", "cursor:pointer", "line-height:1.2",
      item.code === currentLang ? "background:#61755e;color:#fffefa;" : "background:transparent;color:#5d7259;"
    ].join(";");
    b.addEventListener("click", () => setLanguage(item.code));
    bar.appendChild(b);
  });

  const topbarRight = document.querySelector(".topbar-right");
  if (topbarRight) topbarRight.insertBefore(bar, topbarRight.firstChild);
}

const DEFAULT_IMAGES = {
  idle: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="70" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><ellipse cx="66" cy="120" rx="8" ry="5" fill="#e9c4b8"/><ellipse cx="134" cy="120" rx="8" ry="5" fill="#e9c4b8"/><path d="M94 118 Q100 124 106 118" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/></svg>`),
  happy: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="110" rx="58" ry="52" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="65" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><path d="M73 105 Q80 96 87 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 105 Q120 96 127 105" fill="none" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><ellipse cx="66" cy="116" rx="9" ry="6" fill="#e6a89c"/><ellipse cx="134" cy="116" rx="9" ry="6" fill="#e6a89c"/><path d="M92 114 Q100 126 108 114 Z" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><text x="148" y="65" font-size="22" fill="#d48c84">♥</text></svg>`),
  eat: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="8" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><circle cx="100" cy="142" r="12" fill="#e06d6d"/><path d="M95 130 L100 125 L105 130" fill="none" stroke="#71856f" stroke-width="3"/></svg>`),
  drink: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="115" rx="60" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="72" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="108" r="5" fill="#343b35"/><circle cx="120" cy="108" r="5" fill="#343b35"/><circle cx="100" cy="122" r="7" fill="#e6a89c" stroke="#343b35" stroke-width="3"/><path d="M145 92 Q155 104 145 112 Q135 104 145 92 Z" fill="#8ec5e8" stroke="#343b35" stroke-width="2.5"/></svg>`),
  sleep: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="122" rx="62" ry="46" fill="#eef1f6" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="82" r="16" fill="#eef1f6" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="82" r="16" fill="#eef1f6" stroke="#343b35" stroke-width="4"/><path d="M73 116 L87 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M113 116 L127 116" stroke="#343b35" stroke-width="4" stroke-linecap="round"/><path d="M95 126 Q100 130 105 126" fill="none" stroke="#343b35" stroke-width="3" stroke-linecap="round"/><text x="142" y="75" font-size="18" fill="#5d7259" font-weight="bold">zZ</text></svg>`),
  drowsy: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="122" rx="60" ry="46" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="82" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="82" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><path d="M74 114 Q80 120 86 114" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/><path d="M114 114 Q120 120 126 114" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/><text x="144" y="74" font-size="16" fill="#8fa08c">...</text></svg>`),
  hungry: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><ellipse cx="100" cy="118" rx="58" ry="50" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="62" cy="74" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="138" cy="74" r="16" fill="#fffefa" stroke="#343b35" stroke-width="4"/><circle cx="80" cy="110" r="5" fill="#343b35"/><circle cx="120" cy="110" r="5" fill="#343b35"/><path d="M92 128 Q100 120 108 128" fill="none" stroke="#343b35" stroke-width="3.5" stroke-linecap="round"/><text x="145" y="70" font-size="18" fill="#b47b6a">?</text></svg>`)
};

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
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
    roomBgMap: { mumu: "default", limu: "default" },
    theme: "",
    floor: "",
    rug: "",
    left: "",
    right: "",
    hat: "",
    owned: ["mumu", "limu"],
    lastDaily: "",
    lastLimuGameAt: 0,
    plushCount: 0,
    plushBuffUntil: 0
  };
}

function loadInitialState() {
  let localSaved = null;
  try { localSaved = JSON.parse(localStorage.getItem(STORAGE_KEY_1) || "null"); } catch (e) {}
  const merged = getDefaultState();
  if (localSaved && typeof localSaved === "object") Object.assign(merged, localSaved);
  if (window.GAME_STATE && typeof window.GAME_STATE === "object") {
    const serverRoomBgMap = window.GAME_STATE.roomBgMap;
    Object.assign(merged, window.GAME_STATE);
    if (localSaved && localSaved.roomBgMap && typeof localSaved.roomBgMap === "object") {
      merged.roomBgMap = Object.assign({}, localSaved.roomBgMap, serverRoomBgMap || {});
    }
  }
  return merged;
}

const USE_BACKEND = Boolean(window.GAME_STATE && typeof window.GAME_STATE === "object");
const state = loadInitialState();

function normalizeRoomBgMap() {
  if (!state.roomBgMap || typeof state.roomBgMap !== "object") state.roomBgMap = {};
  const activePet = state.petId || "mumu";
  if (!state.roomBgMap.mumu) state.roomBgMap.mumu = activePet === "mumu" ? (state.roomBg || "default") : "default";
  if (!state.roomBgMap.limu) state.roomBgMap.limu = activePet === "limu" ? (state.roomBg || "default") : "default";
  if (!state.roomBgMap[activePet]) state.roomBgMap[activePet] = state.roomBg || "default";
  state.roomBg = state.roomBgMap[activePet] || "default";
}

if (!state.petNames || typeof state.petNames !== "object") state.petNames = { mumu: "Mumu", limu: "Limu" };
if (!state.affinities || typeof state.affinities !== "object") state.affinities = { mumu: Number(state.affinity || 0), limu: 0 };
if (!Array.isArray(state.owned)) state.owned = ["mumu", "limu"];
if (!state.daysCount) state.daysCount = 1;
if (!state.roomBg) state.roomBg = "default";
normalizeRoomBgMap();
if (!state.lastLimuGameAt) state.lastLimuGameAt = 0;
if (!state.visitorId) state.visitorId = "";
state.plushCount = Number(state.plushCount || 0);
state.plushBuffUntil = Number(state.plushBuffUntil || 0);

const $ = id => document.getElementById(id);
let toastTimer, petImageTimer, visitorBubbleTimer;

const petList = [
  { id: "mumu", name: "Mumu", icon: "🐱" },
  { id: "limu", name: "Limu", icon: "🐰" }
];

const roomList = [
  { id: "default", icon: "🏠" },
  { id: "day",     icon: "☀️" },
  { id: "night",   icon: "🌙" },
  { id: "garden",  icon: "🌿" },
  { id: "red",     icon: "🟥" },
  { id: "pink",    icon: "🩷" }
];

const catalog = {
  decorate: [
    {id:"lavender",visual:"💜",price:35,type:"theme",value:"theme-lavender"},
    {id:"peach",visual:"🍑",price:35,type:"theme",value:"theme-peach"},
    {id:"wood",visual:"🪵",price:25,type:"floor",value:"floor-wood"},
    {id:"stone",visual:"◻️",price:25,type:"floor",value:"floor-stone"}
  ],
  wardrobe: [
    {id:"bow",visual:"🎀",price:20,type:"hat",value:"🎀"},
    {id:"crown",visual:"👑",price:45,type:"hat",value:"👑"},
    {id:"flowerhat",visual:"🌼",price:25,type:"hat",value:"🌼"},
    {id:"beret",visual:"🧢",price:35,type:"hat",value:"🧢"}
  ],
  shop: [
    {id:"snack",visual:"🍰",price:12,type:"food",amount:25},
    {id:"berry",visual:"🍓",price:8,type:"food",amount:18},
    {id:"milk",visual:"🥛",price:10,type:"drink",amount:20},
    {id:"cookie",visual:"🍪",price:15,type:"food",amount:30}
  ]
};

const ENERGY_DROWSY_THRESHOLD = 10;
const HUNGER_LOW_THRESHOLD = 25;

function isPlushBuffActive(nowSec = Math.floor(Date.now() / 1000)) {
  return Number(state.plushBuffUntil || 0) > nowSec;
}

function isPetDrowsy() {
  return clampStat(state.energy) <= ENERGY_DROWSY_THRESHOLD;
}

function isPetHungry() {
  return clampStat(state.hunger) <= HUNGER_LOW_THRESHOLD;
}

function clampStat(n) {
  return Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
}

function addLocalAffinity(delta, petId = null) {
  const targetId = petId || state.petId || "mumu";
  if (state.affinities[targetId] === undefined) state.affinities[targetId] = 0;
  state.affinities[targetId] = clampStat(Number(state.affinities[targetId]) + Number(delta));
  if (targetId === (state.petId || "mumu")) state.affinity = state.affinities[targetId];
}

function saveLocalState() {
  normalizeRoomBgMap();
  try { localStorage.setItem(STORAGE_KEY_1, JSON.stringify(state)); } catch (e) {}
}

function handleLocalAction(action, extra = {}) {
  normalizeRoomBgMap();
  let message = t("msg.done");
  switch (action) {
    case "rename": {
      const cleanName = String(extra.name || "").trim().slice(0, 12);
      if (!cleanName) return { ok: false, message: t("msg.emptyName") };
      state.petNames[state.petId] = cleanName;
      state.petName = cleanName;
      message = t("msg.renamed");
      break;
    }
    case "select_pet": {
      const targetId = String(extra.petId || "");
      const preset = petList.find(p => p.id === targetId);
      if (!preset) return { ok: false, message: t("msg.petNotFound") };
      const prevId = state.petId || "mumu";
      state.roomBgMap[prevId] = state.roomBg || "default";
      if (!state.owned.includes(targetId)) state.owned.push(targetId);
      state.petId = targetId;
      state.petName = state.petNames[targetId] || preset.name;
      state.affinity = state.affinities[targetId] || 0;
      state.roomBg = state.roomBgMap[targetId] || "default";
      if (state.visitorId === targetId) state.visitorId = "";
      message = t("msg.petSwitched");
      break;
    }
    case "invite_pet": {
      const guestId = String(extra.guestId || "");
      const preset = petList.find(p => p.id === guestId);
      if (!preset) return { ok: false, message: t("msg.friendNotFound") };
      if (guestId === state.petId) return { ok: false, message: t("msg.cannotInviteSelf") };
      state.visitorId = guestId;
      state.happiness = clampStat(state.happiness + 5);
      addLocalAffinity(3);
      addLocalAffinity(3, guestId);
      message = t("msg.invited", { name: state.petNames[guestId] || preset.name });
      break;
    }
    case "dismiss_visitor":
      state.visitorId = "";
      message = t("msg.dismissed");
      break;
    case "interact_visitor": {
      if (!state.visitorId) return { ok: false, message: t("msg.noVisitor") };
      const preset = petList.find(p => p.id === state.visitorId);
      state.happiness = clampStat(state.happiness + 4);
      addLocalAffinity(4);
      addLocalAffinity(4, state.visitorId);
      message = t("msg.interactedVisitor", { name: state.petNames[state.visitorId] || (preset ? preset.name : state.visitorId) });
      break;
    }
    case "select_room": {
      const targetRoom = String(extra.roomBg || "");
      if (!roomList.some(r => r.id === targetRoom)) return { ok: false, message: t("msg.roomNotFound") };
      const curId = state.petId || "mumu";
      state.roomBg = targetRoom;
      state.roomBgMap[curId] = targetRoom;
      message = t("msg.roomSwitched");
      break;
    }
    case "pet":
      state.happiness = clampStat(state.happiness + 8);
      state.energy = clampStat(state.energy - 2);
      addLocalAffinity(5);
      message = t("msg.petted");
      break;
    case "feed":
      if (Number(state.coins || 0) < 8) return { ok: false, message: t("msg.notEnoughCoins") };
      state.coins = Number(state.coins) - 8;
      state.hunger = clampStat(state.hunger + 22);
      state.happiness = clampStat(state.happiness + 4);
      addLocalAffinity(4);
      message = t("msg.fed");
      break;
    case "water":
      state.energy = clampStat(state.energy + 12);
      state.happiness = clampStat(state.happiness + 2);
      addLocalAffinity(2);
      message = t("msg.watered");
      break;
    case "rest":
      state.energy = clampStat(state.energy + 25);
      state.happiness = clampStat(state.happiness + 3);
      addLocalAffinity(3);
      message = t("msg.rested");
      break;
    case "daily": {
      const today = getTodayStr();
      if (state.lastDaily === today) return { ok: false, message: t("msg.dailyClaimed") };
      state.lastDaily = today;
      state.coins = Number(state.coins || 0) + 30;
      addLocalAffinity(6);
      message = t("msg.dailyReward");
      break;
    }
    case "limu_game_start":
      state.lastLimuGameAt = Math.floor(Date.now() / 1000);
      message = t("msg.limuStart");
      break;
    case "limu_game_result": {
      const won = Boolean(extra.won);
      const nowSec = Math.floor(Date.now() / 1000);
      state.lastLimuGameAt = nowSec;
      if (won) {
        const reward = 20;
        state.coins = Number(state.coins) + reward;
        state.happiness = clampStat(state.happiness + 10);
        state.plushCount = Number(state.plushCount || 0) + 1;
        state.plushBuffUntil = nowSec + PLUSH_BUFF_DURATION_SEC;
        addLocalAffinity(8, "limu");
        message = t("msg.limuWin", { reward });
      } else {
        state.happiness = clampStat(state.happiness + 2);
        addLocalAffinity(2, "limu");
        message = t("msg.limuLose");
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
      if (!["theme", "floor", "hat", "food", "drink"].includes(type)) return { ok: false, message: t("msg.invalidItem") };
      if (!isFood && state.owned.includes(id)) {
        if (type === "hat") state.hat = state.hat === value ? "" : value;
        else state[type] = value;
        addLocalAffinity(1);
        message = t("msg.applied");
        break;
      }
      if (Number(state.coins || 0) < price) return { ok: false, message: t("msg.notEnoughCoins") };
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
      message = isFood ? t("msg.usedItem") : t("msg.boughtItem");
      break;
    }
    case "random": {
      const themes = ["", "theme-lavender", "theme-peach"];
      const floors = ["", "floor-wood", "floor-stone"];
      state.theme = themes[Math.floor(Math.random() * themes.length)];
      state.floor = floors[Math.floor(Math.random() * floors.length)];
      message = t("msg.randomTheme");
      break;
    }
    case "tick":
      state.hunger = clampStat(state.hunger - 1);
      state.energy = clampStat(state.energy - 1);
      if (state.hunger < 30) state.happiness = clampStat(state.happiness - 1);
      message = t("msg.tick");
      break;
    default:
      return { ok: false, message: t("msg.unknownAction") };
  }
  saveLocalState();
  return { ok: true, message, state };
}

function getAffinityRank(score) {
  const n = Number(score || 0);
  if (n >= 85) return t("ranks.soulmate");
  if (n >= 60) return t("ranks.bestie");
  if (n >= 35) return t("ranks.close");
  if (n >= 15) return t("ranks.familiar");
  return t("ranks.new");
}

let petPosPercent = 36, petBottomPx = 24, petTargetPercent = 65, petFacing = "right";
let isMoving = false, isBusyAction = false, isDeskReplacing = false, isLimuGameActive = false, limuGameReadyToOpen = false;
let isPointerDownOnPet = false, isDraggingPet = false, dragMovedDistance = 0;
let dragStartX = 0, dragStartY = 0, dragOriginLeftPx = 0, dragOriginBottomPx = 24, suppressNextPetClickUntil = 0;
let walkPauseTimer = null, deskReplaceTimer = null, deskCooldownUntil = 0, wasTouchingDesk = false;
let visitorPosPercent = 64, visitorTargetPercent = 28, visitorFacing = "left", visitorIsMoving = false;
let isMutualInteracting = false, visitorPauseTimer = null, mutualInteractTimer = null, mutualCooldownUntil = 0, wasTouchingPet = false;

const DRAG_THRESHOLD_PX = 10, DESK_TRIGGER_CHANCE = 0.55, DESK_REPLACE_DURATION = 1000, DESK_COOLDOWN_MS = 5000;
const LIMU_GAME_INTERVAL_SEC = 3 * 3600, MUTUAL_INTERACT_DURATION = 2000, MUTUAL_COOLDOWN_MS = 4500;

function isLimuCharacter() {
  return (state.petId || "").toLowerCase() === "limu";
}

function canOpenLimuGameOnClick() {
  if (!isLimuCharacter()) return false;
  const imgSrc = String($("petImage")?.dataset?.currentSrc || $("petImage")?.getAttribute("src") || "");
  return Boolean(isLimuGameActive || limuGameReadyToOpen || imgSrc.includes("limugame") || imgSrc.includes("game.png"));
}

function tryOpenLimuGameFromPetClick() {
  if (!isLimuCharacter()) return false;
  if (canOpenLimuGameOnClick()) { openGuessModal(); return true; }
  return false;
}

function getNormalRoomStatusText() {
  if (isPetDrowsy()) return t("status.drowsy");
  if (isPetHungry()) return t("status.hungry");
  if (state.visitorId && state.petNames[state.visitorId]) return t("status.walkingWith", { name: state.petNames[state.visitorId] });
  return state.happiness > 65 ? t("status.walking") : t("status.needCare");
}

function resetDeskStatusToNormal() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting) return;
  const normalText = getNormalRoomStatusText();
  const bubbleText = isPetDrowsy()
    ? t("status.drowsy")
    : isPetHungry()
      ? t("status.hungry")
      : (state.happiness > 65 ? t("status.walking") : t("status.needCare"));
  if ($("speechBubble")) $("speechBubble").textContent = bubbleText;
  if ($("roomMessage")) $("roomMessage").textContent = normalText;
}

function triggerTimeDialogue(force = false) {
  if (!force && (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting)) return;
  const now = Date.now();
  if (!force && now - lastTimeDialogueAt < 180000) return;
  const { period } = getTimeContext();
  const lines = t(`timeDialogue.${period}`);
  if (!Array.isArray(lines) || !lines.length) return;
  const line = lines[Math.floor(Math.random() * lines.length)];
  lastTimeDialogueAt = now;
  if ($("speechBubble")) $("speechBubble").textContent = line;
  if ($("roomMessage")) $("roomMessage").textContent = line;
  clearTimeout(timeDialogueTimer);
  timeDialogueTimer = setTimeout(resetDeskStatusToNormal, 4500);
}

function syncRoomWithClock({ announceChange = false } = {}) {
  const ctx = getTimeContext();
  const scene = $("roomScene");
  if (scene) scene.dataset.timePeriod = ctx.period;
  const badge = $("roomTimeBadge");
  if (badge) badge.textContent = ctx.label;

  const periodChanged = lastTimePeriod && lastTimePeriod !== ctx.period;
  lastTimePeriod = ctx.period;

  normalizeRoomBgMap();
  const curId = state.petId || "mumu";
  const currentRoom = state.roomBg || "default";

  if (autoTimeRoomEnabled && (currentRoom === "day" || currentRoom === "night") && currentRoom !== ctx.room) {
    state.roomBg = ctx.room;
    state.roomBgMap[curId] = ctx.room;
    saveLocalState();
    setRoomBg();
    renderRoomSelector();
    if (announceChange || periodChanged) toast(t("timeSyncSwitchedRoom", { room: t("rooms." + ctx.room) }));
  }
  if (periodChanged) triggerTimeDialogue(true);
}

function toggleAutoTimeRoom() {
  autoTimeRoomEnabled = !autoTimeRoomEnabled;
  try { localStorage.setItem(AUTO_TIME_ROOM_STORAGE_KEY, autoTimeRoomEnabled ? "1" : "0"); } catch (e) {}
  if (autoTimeRoomEnabled) {
    const ctx = getTimeContext();
    const curId = state.petId || "mumu";
    if (state.roomBg === "day" || state.roomBg === "night") {
      state.roomBg = ctx.room;
      state.roomBgMap[curId] = ctx.room;
      saveLocalState();
    }
    syncRoomWithClock({ announceChange: true });
    toast(t("timeSyncOn"));
  } else {
    toast(t("timeSyncOff"));
  }
  renderRoomSelector();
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

function buildPlushCandidates(charId, baseCandidates) {
  if (!isPlushBuffActive() || !charId) return baseCandidates;
  const plushCandidates = [
    `images/pet/${charId}_plush_right.gif`,
    `images/pet/${charId}plush.gif`,
    `images/pet/${charId}_plush.png`
  ];
  const expanded = [];
  for (const c of baseCandidates) {
    if (c.includes("left.gif")) {
      expanded.push(`images/pet/${charId}_plush_left.gif`, `images/pet/${charId}plush_left.gif`);
    } else if (c.includes("right.gif")) {
      expanded.push(`images/pet/${charId}_plush_right.gif`, `images/pet/${charId}plush_right.gif`);
    } else if (c.includes("interact")) {
      expanded.push(`images/pet/${charId}_plush_interact.png`, `images/pet/${charId}plush_interact.png`);
    } else if (c.includes("move")) {
      expanded.push(`images/pet/${charId}_plush_move.png`, `images/pet/${charId}plush_move.png`);
    } else if (c.includes("happy")) {
      expanded.push(`images/pet/${charId}_plush_happy.gif`, `images/pet/${charId}_plush_happy.png`, `images/pet/${charId}plush_happy.gif`);
    } else if (c.includes("sleep")) {
      expanded.push(`images/pet/${charId}_plush_sleep.png`, `images/pet/${charId}plush_sleep.png`);
    } else if (c.includes("hungry")) {
      expanded.push(`images/pet/${charId}_plush_hungry.png`, `images/pet/${charId}plush_hungry.png`);
    } else if (c.includes("drowsy")) {
      expanded.push(`images/pet/${charId}_plush_drowsy.png`, `images/pet/${charId}plush_drowsy.png`);
    }
  }
  return [...expanded, ...plushCandidates, ...baseCandidates];
}

function applyInteractPng(imgEl, charId) {
  if (!imgEl || !charId) return;
  const baseCandidates = [
    `images/pet/${charId}interact.png`,
    `images/pet/${charId}_interact.png`,
    `images/pet/${charId}happy.gif`,
    `images/pet/${charId}_happy.png`
  ];
  const candidates = buildPlushCandidates(charId, baseCandidates);
  const key = (isPlushBuffActive() ? "plush:" : "") + candidates[0];
  if (imgEl.dataset.currentSrc !== key) {
    imgEl.dataset.currentSrc = key;
    setImgWithFallback(imgEl, candidates, DEFAULT_IMAGES.happy);
  }
}

function updateDeskImage() {
  const deskEl = $("roomDesk");
  const deskImg = $("deskImg");
  if (!deskEl || !deskImg) return;
  const prefix = state.petId || "mumu";
  deskEl.classList.remove("fallback");
  deskImg.style.display = "block";
  deskImg.onerror = () => { deskImg.style.display = "none"; deskEl.classList.add("fallback"); };
  deskImg.src = `images/room/${prefix}desk.png`;
}

function applyWalkGif() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive || isDraggingPet || isMutualInteracting) return;
  const img = $("petImage");
  const petEl = $("pet");
  const petWrap = $("petWrap");
  if (!img) return;
  const prefix = state.petId || "mumu";
  const plushActive = isPlushBuffActive();
  const plushTag = plushActive ? "plush:" : "";

  if (isPetDrowsy()) {
    isMoving = false;
    clearTimeout(walkPauseTimer);
    petEl?.classList.add("drowsy");
    petEl?.classList.remove("sleeping");
    petWrap?.classList.add("drowsy");
    const baseCandidates = [
      `images/pet/${prefix}_drowsy.png`,
      `images/pet/${prefix}drowsy.gif`,
      `images/pet/${prefix}_idle.png`
    ];
    const candidates = buildPlushCandidates(prefix, baseCandidates);
    const key = `${plushTag}drowsy:${prefix}`;
    if (img.dataset.currentSrc !== key) {
      img.dataset.currentSrc = key;
      setImgWithFallback(img, candidates, DEFAULT_IMAGES.drowsy);
    }
    return;
  }
  petEl?.classList.remove("drowsy");
  petWrap?.classList.remove("drowsy");

  if (isPetHungry()) {
    const candidates = buildPlushCandidates(prefix, [
      `images/pet/${prefix}_hungry.png`,
      `images/pet/${prefix}hungry.gif`,
      `images/pet/${prefix}_idle.png`
    ]);
    const key = plushTag + "hungry";
    if (img.dataset.currentSrc !== key) {
      img.dataset.currentSrc = key;
      setImgWithFallback(img, candidates, DEFAULT_IMAGES.hungry);
    }
    return;
  }

  const basePath = `images/pet/${prefix}${petFacing}.gif`;
  const candidates = buildPlushCandidates(prefix, [basePath]);
  const key = plushTag + basePath;
  if (img.dataset.currentSrc !== key) {
    img.dataset.currentSrc = key;
    setImgWithFallback(img, candidates, DEFAULT_IMAGES.idle);
  }
}

function applyVisitorWalkGif() {
  const guestId = state.visitorId || "";
  if (!guestId) return;
  if (isMutualInteracting) { applyInteractPng($("visitorImage"), guestId); return; }
  const img = $("visitorImage");
  if (!img) return;
  const basePath = `images/pet/${guestId}${visitorFacing}.gif`;
  const candidates = buildPlushCandidates(guestId, [basePath]);
  const key = (isPlushBuffActive() ? "plush:" : "") + basePath;
  if (img.dataset.currentSrc !== key) {
    img.dataset.currentSrc = key;
    setImgWithFallback(img, candidates, DEFAULT_IMAGES.idle);
  }
}

function pickNextVisitorTarget() {
  if (!state.visitorId || isMutualInteracting) return;
  let next = 18 + Math.random() * 58;
  if (Math.abs(next - visitorPosPercent) < 14) next = visitorPosPercent > 50 ? 20 + Math.random() * 18 : 58 + Math.random() * 16;
  visitorTargetPercent = next;
  visitorFacing = visitorTargetPercent < visitorPosPercent ? "left" : "right";
  visitorIsMoving = true;
  applyVisitorWalkGif();
}

function triggerMutualInteraction() {
  const guestId = state.visitorId || "", hostId = state.petId || "mumu";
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

  if ($("speechBubble")) $("speechBubble").textContent = t("status.interactingBubble", { name: guestName });
  if ($("visitorBubble")) $("visitorBubble").textContent = t("status.interactingBubble", { name: hostName });
  if ($("roomMessage")) $("roomMessage").textContent = t("status.interactingRoom", { host: hostName, guest: guestName });

  mutualCooldownUntil = Date.now() + MUTUAL_INTERACT_DURATION + MUTUAL_COOLDOWN_MS;
  mutualInteractTimer = setTimeout(() => {
    isMutualInteracting = false;
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    if ($("visitorImage")) $("visitorImage").dataset.currentSrc = "";
    if ($("visitorBubble")) $("visitorBubble").textContent = t("status.visitorDefault");
    if (!isDraggingPet && !isDeskReplacing && !isLimuGameActive && !isBusyAction) {
      applyWalkGif();
      resetDeskStatusToNormal();
      if (!isPetDrowsy()) {
        petTargetPercent = petPosPercent > 50 ? 22 + Math.random() * 18 : 64 + Math.random() * 16;
        petFacing = petTargetPercent < petPosPercent ? "left" : "right";
        isMoving = true;
        applyWalkGif();
      }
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
  const petEl = $("pet"), visitorEl = $("visitorWrap");
  if (!petEl || !visitorEl || !visitorEl.classList.contains("active")) return;
  const pRect = petEl.getBoundingClientRect(), vRect = visitorEl.getBoundingClientRect();
  const touching = (pRect.right - 24) >= (vRect.left + 24) && (pRect.left + 24) <= (vRect.right - 24)
    && (pRect.bottom - 10) >= (vRect.top + 20) && (pRect.top + 20) <= (vRect.bottom + 10);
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
  const baseCandidates = [`images/pet/${prefix}move.png`, `images/pet/${prefix}_move.png`];
  const candidates = buildPlushCandidates(prefix, baseCandidates);
  const key = (isPlushBuffActive() ? "plush:" : "") + baseCandidates[0];
  if (img.dataset.currentSrc !== key) {
    img.dataset.currentSrc = key;
    setImgWithFallback(img, candidates, DEFAULT_IMAGES.happy);
  }
}

function preparePetPointerDown(clientX, clientY) {
  if (isDeskReplacing) return;
  const scene = $("roomScene"), wrap = $("petWrap");
  if (!scene || !wrap) return;
  const sceneRect = scene.getBoundingClientRect(), wrapRect = wrap.getBoundingClientRect();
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
  clearTimeout(timeDialogueTimer);
  $("pet")?.classList.remove("petted", "sleeping", "drowsy");
  wrap.classList.remove("drowsy");
  wrap.classList.add("dragging");
  applyDragMoveImage();
  if (state.visitorId && $("visitorImage")) {
    $("visitorImage").dataset.currentSrc = "";
    applyVisitorWalkGif();
  }
  if ($("speechBubble")) $("speechBubble").textContent = t("status.movingBubble");
  if ($("roomMessage")) $("roomMessage").textContent = t("status.movingRoom");
}

function updatePetPointerMove(clientX, clientY) {
  if (!isPointerDownOnPet || isDeskReplacing) return;
  const scene = $("roomScene"), wrap = $("petWrap");
  if (!scene || !wrap) return;
  const dx = clientX - dragStartX, dy = clientY - dragStartY;
  dragMovedDistance = Math.hypot(dx, dy);
  if (!isDraggingPet && dragMovedDistance >= DRAG_THRESHOLD_PX) enterMoveMode();
  if (!isDraggingPet) return;

  const sceneRect = scene.getBoundingClientRect();
  const wrapWidth = wrap.offsetWidth || 146, wrapHeight = wrap.offsetHeight || 132;
  const minX = 8, maxX = Math.max(minX + 10, sceneRect.width - wrapWidth - 8);
  const minY = 8, maxY = Math.max(minY + 10, sceneRect.height - wrapHeight - 12);
  const nextLeftPx = Math.min(maxX, Math.max(minX, dragOriginLeftPx + dx));
  const nextBottomPx = Math.min(maxY, Math.max(minY, dragOriginBottomPx - dy));
  if (Math.abs(dx) > 2) petFacing = dx < 0 ? "left" : "right";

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
  $("petWrap")?.classList.remove("dragging");

  if (wasMovingMode) {
    suppressNextPetClickUntil = Date.now() + 260;
    if (isDeskReplacing || isMutualInteracting) return false;
    isBusyAction = false;
    if (isLimuGameActive) { enterLimuGamePrompt(); return false; }
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    applyWalkGif();
    resetDeskStatusToNormal();
    toast(t("status.movedToast"));
    clearTimeout(walkPauseTimer);
    if (!isPetDrowsy()) {
      walkPauseTimer = setTimeout(() => {
        if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting && !isPetDrowsy()) {
          pickNextWalkTarget();
        }
      }, 800);
    }
    return false;
  }
  return true;
}

async function performPetAction() {
  if (canOpenLimuGameOnClick()) { openGuessModal(); return; }
  if (isDraggingPet) return;
  if (await request("pet")) {
    setPetImage("happy", 1600);
    $("pet")?.classList.add("petted");
    if ($("speechBubble")) $("speechBubble").textContent = t("status.petting");
    setTimeout(() => {
      $("pet")?.classList.remove("petted");
      if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal();
    }, 1600);
  }
}

function triggerDeskCollisionGif() {
  const deskEl = $("roomDesk"), stageEl = $("deskGifStage"), stageImg = $("deskGifImg"), petWrap = $("petWrap");
  if (!deskEl || !stageEl || !stageImg || !petWrap) return;
  isDeskReplacing = true;
  isMutualInteracting = false;
  isMoving = false;
  clearTimeout(walkPauseTimer);
  clearTimeout(deskReplaceTimer);
  clearTimeout(mutualInteractTimer);

  const prefix = state.petId || "mumu";
  const variant = Math.random() < 0.5 ? "desk1" : "desk2";
  const candidates = buildPlushCandidates(prefix, [`images/pet/${prefix}${variant}.gif`]);
  deskEl.classList.add("desk-hidden");
  petWrap.classList.add("hidden-for-desk");
  stageEl.classList.add("active");
  setImgWithFallback(stageImg, candidates, DEFAULT_IMAGES.happy);

  if ($("speechBubble")) $("speechBubble").textContent = t("status.deskInUse");
  if ($("roomMessage")) $("roomMessage").textContent = t("status.deskInUse");

  deskCooldownUntil = Date.now() + DESK_REPLACE_DURATION + DESK_COOLDOWN_MS;
  deskReplaceTimer = setTimeout(() => {
    stageEl.classList.remove("active");
    stageImg.removeAttribute("src");
    deskEl.classList.remove("desk-hidden");
    petWrap.classList.remove("hidden-for-desk");
    isDeskReplacing = false;
    if (isLimuGameActive) { enterLimuGamePrompt(); return; }
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    applyWalkGif();
    resetDeskStatusToNormal();
    if (!isPetDrowsy()) {
      petTargetPercent = 20 + Math.random() * 28;
      petFacing = petTargetPercent < petPosPercent ? "left" : "right";
      isMoving = true;
      applyWalkGif();
    }
  }, DESK_REPLACE_DURATION);
}

function checkDeskCollision() {
  if (isBusyAction || isDeskReplacing || isLimuGameActive) return;
  const petEl = $("pet"), deskEl = $("roomDesk");
  if (!petEl || !deskEl) return;
  const pRect = petEl.getBoundingClientRect(), dRect = deskEl.getBoundingClientRect();
  const touching = (pRect.right - 20) >= (dRect.left + 12) && (pRect.left + 20) <= (dRect.right - 8);
  if (touching && !wasTouchingDesk && Date.now() >= deskCooldownUntil) {
    wasTouchingDesk = true;
    if (Math.random() < DESK_TRIGGER_CHANCE) triggerDeskCollisionGif();
    else deskCooldownUntil = Date.now() + 2200;
  } else if (!touching && wasTouchingDesk) {
    wasTouchingDesk = false;
    resetDeskStatusToNormal();
  }
}

function enterLimuGamePrompt() {
  if (!isLimuCharacter() || isDeskReplacing || isDraggingPet) return;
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
  if ($("speechBubble")) $("speechBubble").textContent = t("status.limuGameBubble");
  if ($("roomMessage")) $("roomMessage").textContent = t("status.limuGameRoom");
  toast(t("status.limuGameToast"));
}

function checkLimuHourlyGame() {
  if (!isLimuCharacter()) { limuGameReadyToOpen = false; isLimuGameActive = false; return; }
  if (isDeskReplacing || isDraggingPet) return;
  const nowSec = Math.floor(Date.now() / 1000);
  const lastAt = Number(state.lastLimuGameAt || 0);
  if (lastAt === 0 || (nowSec - lastAt) >= LIMU_GAME_INTERVAL_SEC || limuGameReadyToOpen) enterLimuGamePrompt();
}

function openGuessModal() {
  const modal = $("guessModal");
  if (!modal) return;
  if ($("guessTitle")) $("guessTitle").textContent = t("ui.guessTitle");
  if ($("guessBox1")) $("guessBox1").disabled = false;
  if ($("guessBox2")) $("guessBox2").disabled = false;
  $("guessReplayBtn")?.classList.remove("show");
  setImgWithFallback($("guessImg1"), ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);
  setImgWithFallback($("guessImg2"), ["images/game/box.png", "images/pet/box.png"], DEFAULT_IMAGES.idle);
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
  if (!isPetDrowsy()) pickNextWalkTarget();
}

async function handleGuessPick(chosenBox) {
  const box1 = $("guessBox1"), box2 = $("guessBox2");
  const chosenImg = chosenBox === 1 ? $("guessImg1") : $("guessImg2");
  const titleEl = $("guessTitle"), replayBtn = $("guessReplayBtn");
  if (box1) box1.disabled = true;
  if (box2) box2.disabled = true;

  const isCorrect = Math.random() < 0.5;
  if (isCorrect) {
    if (titleEl) titleEl.textContent = t("ui.guessWin");
    setImgWithFallback(chosenImg, ["images/game/plush.png", "images/game/correct.png", "images/pet/correct.png"], DEFAULT_IMAGES.happy);
  } else {
    if (titleEl) titleEl.textContent = t("ui.guessLose");
    setImgWithFallback(chosenImg, ["images/game/wrong.png", "images/pet/wrong.png"], DEFAULT_IMAGES.drowsy);
  }
  replayBtn?.classList.add("show");
  await request("limu_game_result", { won: isCorrect, box: chosenBox });
}

function pickNextWalkTarget() {
  if (isPetDrowsy()) {
    isMoving = false;
    clearTimeout(walkPauseTimer);
    applyWalkGif();
    return;
  }
  let next = 18 + Math.random() * 64;
  if (Math.abs(next - petPosPercent) < 14) next = petPosPercent > 50 ? 20 + Math.random() * 18 : 66 + Math.random() * 15;
  petTargetPercent = next;
  petFacing = petTargetPercent < petPosPercent ? "left" : "right";
  isMoving = true;
  applyWalkGif();
}

function walkLoop() {
  const nowSec = Math.floor(Date.now() / 1000);
  const plushActiveNow = isPlushBuffActive(nowSec);
  if (plushWasActive && !plushActiveNow) {
    plushWasActive = false;
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    if ($("visitorImage")) $("visitorImage").dataset.currentSrc = "";
    applyWalkGif();
    applyVisitorWalkGif();
    toast(t("msg.plushExpired"));
  } else if (plushActiveNow) {
    plushWasActive = true;
  }

  const wrap = $("petWrap");
  if (isPetDrowsy()) {
    isMoving = false;
    clearTimeout(walkPauseTimer);
    if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) {
      applyWalkGif();
    }
  }
  if (wrap && !isPetDrowsy() && !isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting && isMoving) {
    const diff = petTargetPercent - petPosPercent, speed = 0.14;
    if (Math.abs(diff) <= speed) {
      petPosPercent = petTargetPercent;
      isMoving = false;
      clearTimeout(walkPauseTimer);
      walkPauseTimer = setTimeout(() => {
        if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting && !isPetDrowsy()) {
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
    const vDiff = visitorTargetPercent - visitorPosPercent, vSpeed = 0.11;
    if (Math.abs(vDiff) <= vSpeed) {
      visitorPosPercent = visitorTargetPercent;
      visitorIsMoving = false;
      clearTimeout(visitorPauseTimer);
      visitorPauseTimer = setTimeout(() => { if (state.visitorId && !isMutualInteracting) pickNextVisitorTarget(); }, 1600 + Math.random() * 2000);
    } else {
      visitorPosPercent += vDiff > 0 ? vSpeed : -vSpeed;
      visitorFacing = vDiff < 0 ? "left" : "right";
      applyVisitorWalkGif();
    }
    vWrap.style.left = `${visitorPosPercent.toFixed(2)}%`;
  }

  if (state.visitorId && !isDraggingPet) checkMutualTouch();
  requestAnimationFrame(walkLoop);
}

async function request(action, extra = {}) {
  normalizeRoomBgMap();
  const payload = Object.assign({ action }, extra, { roomBgMap: state.roomBgMap });
  if (!USE_BACKEND) {
    const res = handleLocalAction(action, extra);
    if (!res.ok) { toast(res.message); return false; }
    if ($("petImage")) $("petImage").dataset.currentSrc = "";
    if ($("visitorImage")) $("visitorImage").dataset.currentSrc = "";
    render();
    if (action !== "tick") toast(res.message);
    return true;
  }
  try {
    const response = await fetch(location.href, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!data.ok) { toast(data.message); return false; }
    const prevMap = Object.assign({}, state.roomBgMap);
    const activePetBefore = state.petId;
    Object.assign(state, data.state || {});
    state.roomBgMap = (data.state && data.state.roomBgMap && typeof data.state.roomBgMap === "object")
      ? Object.assign({}, prevMap, data.state.roomBgMap)
      : prevMap;
    const activePet = state.petId || activePetBefore || "mumu";
    if (action === "select_room" && extra.roomBg) {
      state.roomBgMap[activePet] = extra.roomBg;
      state.roomBg = extra.roomBg;
    } else {
      state.roomBg = state.roomBgMap[activePet] || state.roomBg || "default";
      state.roomBgMap[activePet] = state.roomBg;
    }
    saveLocalState();
    render();
    if (action !== "tick") toast(data.message);
    return true;
  } catch (err) {
    const res = handleLocalAction(action, extra);
    if (!res.ok) { toast(res.message); return false; }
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
  const bgImg = $("roomBgImg"), scene = $("roomScene");
  normalizeRoomBgMap();
  const roomKey = state.roomBg || "default";
  if (scene) scene.dataset.room = roomKey;
  if (!bgImg) return;
  if (roomKey === "default") { bgImg.classList.remove("active"); bgImg.removeAttribute("src"); return; }
  const targetSrc = `images/room/room_${roomKey}.png`;
  bgImg.onload = () => { bgImg.style.display = "block"; bgImg.classList.add("active"); };
  bgImg.onerror = () => { bgImg.classList.remove("active"); bgImg.style.display = "none"; };
  if (bgImg.getAttribute("src") !== targetSrc) { bgImg.classList.remove("active"); bgImg.src = targetSrc; }
  else if (bgImg.complete && bgImg.naturalWidth > 0) { bgImg.style.display = "block"; bgImg.classList.add("active"); }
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
  const baseCandidates = (type === "happy" || type === "eat")
    ? [`images/pet/${prefix}${type}.gif`, `images/pet/${prefix}_${type}.png`]
    : [`images/pet/${prefix}_${type}.png`];
  const candidates = type === "sleep"
    ? buildPlushCandidates(prefix, baseCandidates)
    : baseCandidates;
  img.dataset.currentSrc = (type === "sleep" && isPlushBuffActive() ? "plush:" : "") + baseCandidates[0];
  setImgWithFallback(img, candidates, DEFAULT_IMAGES[type] || DEFAULT_IMAGES.idle);

  if (duration > 0) {
    clearTimeout(petImageTimer);
    petImageTimer = setTimeout(() => {
      if (isDraggingPet) return;
      isBusyAction = false;
      $("pet")?.classList.remove("sleeping");
      img.dataset.currentSrc = "";
      applyWalkGif();
      resetDeskStatusToNormal();
      if (!isMoving && !isPetDrowsy()) pickNextWalkTarget();
    }, duration);
  }
}

function selectPet(petObj) {
  normalizeRoomBgMap();
  const curId = state.petId || "mumu";
  state.petNames[curId] = state.petName;
  state.affinities[curId] = Number(state.affinity || 0);
  state.roomBgMap[curId] = state.roomBg || "default";
  state.petId = petObj.id;
  state.petName = state.petNames[petObj.id] || petObj.name;
  state.affinity = Number(state.affinities[petObj.id] ?? 0);
  state.roomBg = state.roomBgMap[petObj.id] || "default";
  if (!state.owned.includes(petObj.id)) state.owned.push(petObj.id);
  if (state.visitorId === petObj.id) state.visitorId = "";
  saveLocalState();

  clearTimeout(deskReplaceTimer); clearTimeout(mutualInteractTimer);
  isDeskReplacing = isMutualInteracting = wasTouchingPet = isLimuGameActive = limuGameReadyToOpen = isBusyAction = isPointerDownOnPet = isDraggingPet = wasTouchingDesk = false;
  $("petWrap")?.classList.remove("dragging", "hidden-for-desk");
  $("guessModal")?.classList.remove("show");
  $("deskGifStage")?.classList.remove("active");
  $("roomDesk")?.classList.remove("desk-hidden");
  if ($("petImage")) $("petImage").dataset.currentSrc = "";
  render(); syncRoomWithClock(); resetDeskStatusToNormal(); checkLimuHourlyGame();
  toast(t("msg.petSwitched"));
  request("select_pet", { petId: petObj.id, roomBg: state.roomBg });
}

async function inviteFriend(guestId) {
  if (!guestId || guestId === state.petId) return;
  state.visitorId = guestId; isMutualInteracting = wasTouchingPet = false;
  visitorPosPercent = petPosPercent > 50 ? 26 : 68;
  if ($("visitorWrap")) $("visitorWrap").style.left = `${visitorPosPercent}%`;
  if ($("visitorImage")) $("visitorImage").dataset.currentSrc = "";
  render(); pickNextVisitorTarget();
  await request("invite_pet", { guestId });
}

async function dismissVisitor() {
  state.visitorId = ""; visitorIsMoving = isMutualInteracting = wasTouchingPet = false;
  clearTimeout(visitorPauseTimer); clearTimeout(mutualInteractTimer);
  if ($("petImage")) $("petImage").dataset.currentSrc = "";
  render(); resetDeskStatusToNormal();
  await request("dismiss_visitor");
}

function selectRoom(roomObj) {
  normalizeRoomBgMap();
  const curId = state.petId || "mumu";
  state.roomBg = roomObj.id; state.roomBgMap[curId] = roomObj.id;
  if (roomObj.id === "day" || roomObj.id === "night") {
    autoTimeRoomEnabled = true;
    try { localStorage.setItem(AUTO_TIME_ROOM_STORAGE_KEY, "1"); } catch (e) {}
  }
  saveLocalState(); render(); syncRoomWithClock();
  toast(t("msg.roomSwitched"));
  request("select_room", { roomBg: roomObj.id });
}

function renderPetSelector() {
  const box = $("petSelectorList");
  if (!box) return;
  box.style.display = "grid"; box.innerHTML = "";
  petList.forEach(pet => {
    const active = state.petId === pet.id;
    const savedName = state.petNames[pet.id] || pet.name;
    const aff = Number(state.affinities?.[pet.id] ?? (active ? state.affinity : 0) ?? 0);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "pet-pick-btn" + (active ? " active" : "");
    btn.innerHTML = `<span>${savedName}</span><span class="tag">${active ? `♡ ${aff}%` : `♡ ${aff}% · ${t("ui.switchTag")}`}</span>`;
    btn.onclick = () => selectPet(pet);
    box.appendChild(btn);
  });
}

function renderInviteControls() {
  const box = $("inviteControls");
  if (!box) return;
  box.style.display = "flex"; box.innerHTML = "";
  const friend = petList.find(p => p.id !== state.petId);
  if (!friend) return;
  const friendName = state.petNames[friend.id] || friend.name;
  const isVisiting = state.visitorId === friend.id;
  const inviteBtn = document.createElement("button");
  inviteBtn.type = "button"; inviteBtn.className = "invite-btn" + (isVisiting ? " visiting" : "");
  inviteBtn.innerHTML = `<span>${t("ui.inviteBtn", { name: friendName })}</span><span>${isVisiting ? t("ui.visiting") : t("ui.inviteAction")}</span>`;
  inviteBtn.onclick = () => (isVisiting ? $("visitorWrap")?.click() : inviteFriend(friend.id));
  box.appendChild(inviteBtn);
  if (isVisiting) {
    const leaveBtn = document.createElement("button");
    leaveBtn.type = "button"; leaveBtn.className = "invite-leave-btn";
    leaveBtn.textContent = t("ui.dismissBtn"); leaveBtn.onclick = dismissVisitor;
    box.appendChild(leaveBtn);
  }
}

function renderVisitor() {
  const vWrap = $("visitorWrap"), vImg = $("visitorImage"), vName = $("visitorNameDisplay");
  if (!vWrap || !vImg || !vName) return;
  const guestId = state.visitorId || "", preset = petList.find(p => p.id === guestId);
  if (!guestId || !preset || guestId === state.petId) { vWrap.classList.remove("active"); return; }
  vWrap.classList.add("active");
  vName.textContent = state.petNames[guestId] || preset.name;
  applyVisitorWalkGif();
}

function renderRoomSelector() {
  const box = $("roomSelectorList");
  if (!box) return;
  box.style.display = "grid"; box.innerHTML = "";
  roomList.forEach(room => {
    const active = state.roomBg === room.id;
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "pet-pick-btn" + (active ? " active" : "");
    btn.innerHTML = `<span>${t("rooms." + room.id)}</span><span class="tag">${active ? t("ui.inUse") : t("ui.apply")}</span>`;
    btn.onclick = () => selectRoom(room);
    box.appendChild(btn);
  });
  const syncBtn = document.createElement("button");
  syncBtn.type = "button"; syncBtn.className = "pet-pick-btn" + (autoTimeRoomEnabled ? " active" : "");
  syncBtn.style.gridColumn = "1 / -1";
  syncBtn.innerHTML = `<span>${autoTimeRoomEnabled ? t("timeSyncOn") : t("timeSyncOff")}</span><span class="tag">06:00 / 17:00</span>`;
  syncBtn.onclick = toggleAutoTimeRoom;
  box.appendChild(syncBtn);
}

function render() {
  try {
    normalizeRoomBgMap();
    const curAff = Number(state.affinities?.[state.petId] ?? state.affinity ?? 0);
    state.affinity = curAff;
    const days = Number(state.daysCount || 1);

    if ($("coinCount")) $("coinCount").textContent = state.coins;
    if ($("daysCount")) $("daysCount").textContent = days;
    if ($("cardDaysCount")) $("cardDaysCount").textContent = days;
    if ($("petNameDisplay")) $("petNameDisplay").textContent = state.petName;
    if ($("petCardName")) $("petCardName").textContent = state.petName;
    const nameInput = document.querySelector('input[name="pet_name"]');
    if (nameInput && document.activeElement !== nameInput) nameInput.value = state.petName;

    ["hunger", "happiness", "energy"].forEach(k => {
      if ($(k + "Bar")) $(k + "Bar").style.width = clampStat(state[k]) + "%";
      if ($(k + "Value")) $(k + "Value").textContent = clampStat(state[k]) + "%";
    });
    if ($("affinityBar")) $("affinityBar").style.width = clampStat(curAff) + "%";
    if ($("affinityValue")) $("affinityValue").textContent = clampStat(curAff) + "%";
    if ($("affinityRank")) $("affinityRank").textContent = getAffinityRank(curAff);
    if ($("moodTag")) $("moodTag").textContent = state.happiness > 65 ? t("mood.good") : state.happiness > 35 ? t("mood.normal") : t("mood.low");

    if (!isBusyAction && !isDeskReplacing && !isLimuGameActive && !isDraggingPet && !isMutualInteracting) resetDeskStatusToNormal();

    const isCustomRoom = Boolean(state.roomBg && state.roomBg !== "default");
    const scene = $("roomScene");
    if (scene) scene.className = "room-scene " + [state.theme, state.floor, isCustomRoom ? "custom-room" : ""].filter(Boolean).join(" ");

    const petEl = $("pet");
    const petWrap = $("petWrap");
    if (petEl) {
      petEl.querySelector(".hat")?.remove();
      if (state.hat) {
        const hat = document.createElement("span");
        hat.className = "hat"; hat.textContent = state.hat;
        petEl.append(hat);
      }
      const drowsyNow = !isBusyAction && isPetDrowsy();
      petEl.classList.toggle("drowsy", drowsyNow);
      petWrap?.classList.toggle("drowsy", drowsyNow);
      if (drowsyNow) {
        isMoving = false;
        clearTimeout(walkPauseTimer);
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
    card.innerHTML = `<div class="item-visual">${item.visual}</div><strong>${t(`catalog.${item.id}.name`)}</strong><small>${t(`catalog.${item.id}.desc`)}</small>`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = food ? `${item.price} ✦` : owned ? (equipped ? t("ui.inUse") : t("ui.apply")) : `${item.price} ✦`;
    btn.disabled = !owned && Number(state.coins || 0) < item.price;
    btn.onclick = async () => {
      if (await request("buy", { item })) {
        if (item.type === "food") {
          setPetImage("eat", 1600);
          if ($("speechBubble")) $("speechBubble").textContent = t("status.eating");
          setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
        } else if (item.type === "drink") {
          setPetImage("drink", 1400);
          if ($("speechBubble")) $("speechBubble").textContent = t("status.drinking");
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
    mountLanguageSwitcher();
    applyStaticDomTranslations();
    renderPetSelector();
    renderInviteControls();
    renderRoomSelector();

    document.querySelectorAll(".tab,[data-tab]").forEach(b => {
      b.addEventListener("click", () => {
        const tabName = b.dataset.tab;
        if (!tabName) return;
        showTab(tabName);
        if (b.classList.contains("text-button")) document.querySelector(".bottom-section")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
        if (Date.now() < suppressNextPetClickUntil || dragMovedDistance >= DRAG_THRESHOLD_PX) return;
        if (tryOpenLimuGameFromPetClick()) { e.stopPropagation(); e.preventDefault(); }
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
        if (canOpenLimuGameOnClick()) openGuessModal();
        else performPetAction();
      }
    });

    document.addEventListener("pointercancel", finishPetPointer);

    [$("petImage"), $("pet")].forEach(el => {
      if (!el) return;
      if (el.id === "petImage") el.style.pointerEvents = "auto";
      el.addEventListener("click", e => {
        if (Date.now() < suppressNextPetClickUntil || dragMovedDistance >= DRAG_THRESHOLD_PX) return;
        if (tryOpenLimuGameFromPetClick()) { e.stopPropagation(); e.preventDefault(); }
      });
    });

    $("pet")?.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (canOpenLimuGameOnClick()) openGuessModal();
        else performPetAction();
      }
    });

    $("visitorWrap")?.addEventListener("click", async () => {
      if (!state.visitorId) return;
      const lines = t("status.visitorLines");
      if ($("visitorBubble") && Array.isArray(lines)) $("visitorBubble").textContent = lines[Math.floor(Math.random() * lines.length)];
      clearTimeout(visitorBubbleTimer);
      visitorBubbleTimer = setTimeout(() => { if ($("visitorBubble")) $("visitorBubble").textContent = t("status.visitorDefault"); }, 2500);
      await request("interact_visitor");
    });

    if ($("feedBtn")) $("feedBtn").onclick = async () => {
      if (await request("feed")) {
        setPetImage("eat", 1600);
        if ($("speechBubble")) $("speechBubble").textContent = t("status.eating");
        setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1600);
      }
    };

    if ($("waterBtn")) $("waterBtn").onclick = async () => {
      if (await request("water")) {
        setPetImage("drink", 1400);
        if ($("speechBubble")) $("speechBubble").textContent = t("status.drinking");
        setTimeout(() => { if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal(); }, 1400);
      }
    };

    if ($("restBtn")) $("restBtn").onclick = async () => {
      if (await request("rest")) {
        $("pet")?.classList.remove("drowsy");
        $("petWrap")?.classList.remove("drowsy");
        $("pet")?.classList.add("sleeping");
        setPetImage("sleep", 3000);
        if ($("speechBubble")) $("speechBubble").textContent = t("status.sleeping");
        setTimeout(() => {
          $("pet")?.classList.remove("sleeping");
          if (!isDraggingPet && !isDeskReplacing && !isMutualInteracting) resetDeskStatusToNormal();
        }, 3000);
      }
    };

    if ($("guessCloseBtn")) $("guessCloseBtn").onclick = closeGuessModal;
    if ($("guessBox1")) $("guessBox1").onclick = () => handleGuessPick(1);
    if ($("guessBox2")) $("guessBox2").onclick = () => handleGuessPick(2);
    if ($("guessReplayBtn")) $("guessReplayBtn").onclick = openGuessModal;
    if ($("dailyBtn")) $("dailyBtn").onclick = () => request("daily");
    if ($("randomRoomBtn")) $("randomRoomBtn").onclick = () => request("random");

    setInterval(() => {
      request("tick");
      checkLimuHourlyGame();
      syncRoomWithClock({ announceChange: true });
      triggerTimeDialogue(false);
    }, 60000);

    render();
    syncRoomWithClock({ announceChange: false });
    showTab("decorate");
    checkLimuHourlyGame();
    if (!isPetDrowsy()) pickNextWalkTarget();
    if (state.visitorId) pickNextVisitorTarget();
    requestAnimationFrame(walkLoop);
  } catch (err) {
    console.error("initPetGame error:", err);
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initPetGame);
else initPetGame();

document.addEventListener("contextmenu", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
```[cite: 1]

---

### 2. `index.html`

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f6f5ef">
  <title>My Little Space — 桌寵小日常</title>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<div class="app-shell">
  <header class="topbar">
    <a class="brand" href="#"><span>my little <b>space</b></span></a>
    <div class="topbar-right">
      <span class="date-label" id="dateLabel"></span>
      <div class="days-pill">已陪伴 <span id="daysCount">1</span> 天</div>
      <a class="game-link-btn" href="2048.html">2048 賺金幣</a>
      <div class="coin-pill">✦ <span id="coinCount">500</span></div>
    </div>
  </header>
  <main>
    <section class="welcome-row">
      <div>
        <p class="eyebrow">YOUR LITTLE CORNER</p>
        <h1>桌寵小遊戲</h1>
        <p class="subheading">拖曳移動位置；點擊或按「摸摸」進行互動。</p>
      </div>
      <div class="welcome-actions">
        <a class="game-link-btn" href="2048.html">✦ 前往 2048 小遊戲</a>
        <button class="quiet-button" id="dailyBtn" type="button">每日簽到 <span>＋</span></button>
      </div>
    </section>
    <section class="dashboard">
      <div class="room-panel panel">
        <div class="panel-heading room-heading">
          <div><p class="eyebrow">MY ROOM</p><h2>房間</h2></div>
          <button class="icon-button" id="randomRoomBtn" type="button" title="隨機色調">✧</button>
        </div>
        <div class="room-scene" id="roomScene" data-room="default" data-time-period="day">
          <img class="room-bg-img" id="roomBgImg" src="" alt="" onerror="this.classList.remove('active');this.style.display='none';">
          <div class="floor"></div>

          <!-- 窗戶物件（預設 / 白天 / 夜晚房間顯示） -->
          <div class="room-window" id="roomWindow" aria-hidden="true">
            <div class="window-frame">
              <div class="window-sky">
                <span class="window-celestial"></span>
                <span class="window-cloud c1"></span>
                <span class="window-cloud c2"></span>
                <span class="window-star s1"></span>
                <span class="window-star s2"></span>
                <span class="window-star s3"></span>
                <span class="window-star s4"></span>
              </div>
              <div class="window-mullion-v"></div>
              <div class="window-mullion-h"></div>
            </div>
            <div class="window-sill"></div>
          </div>

          <!-- 右下角桌子物件 -->
          <div class="room-desk" id="roomDesk">
            <img id="deskImg" src="images/room/mumudesk.png" alt="桌子">
            <span class="room-desk-fallback" aria-hidden="true">🪑</span>
          </div>

          <!-- 觸碰桌子後取代桌子的 GIF 舞台 -->
          <div class="desk-gif-stage" id="deskGifStage">
            <img id="deskGifImg" src="" alt="桌子互動動畫">
          </div>

          <!-- 受邀來房間作客的 Limu / Mumu -->
          <div class="visitor-wrap" id="visitorWrap" role="button" tabindex="0" aria-label="與訪客互動">
            <div class="visitor-bubble" id="visitorBubble">來找你玩囉！</div>
            <div class="visitor-image-wrap">
              <img class="visitor-image" id="visitorImage" src="" alt="訪客寵物">
            </div>
            <div class="visitor-shadow"></div>
            <div class="visitor-name">
              <span id="visitorNameDisplay"></span>
              <span class="visitor-badge">訪客</span>
            </div>
          </div>

          <!-- 主人寵物人物 -->
          <div class="pet-wrap" id="petWrap">
            <div class="speech-bubble" id="speechBubble">散步中</div>
            <div class="pet-image-wrap" id="pet" role="button" tabindex="0" aria-label="拖曳移動或點擊摸摸">
              <img class="pet-image loaded" id="petImage" src="images/pet/mumuright.gif" alt="寵物">
            </div>
            <div class="pet-shadow"></div>
            <div class="pet-name" id="petNameDisplay">Mumu</div>
          </div>

          <div class="room-caption"><span>✦</span> my little space</div>
        </div>
        <div class="room-toolbar">
          <div><span class="online-dot"></span><span id="roomMessage">散步中</span></div>
          <button class="text-button" type="button" data-tab="decorate">佈置 <span>↗</span></button>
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
              <h3 id="petCardName">Mumu</h3>
              <form class="rename-form">
                <input type="text" name="pet_name" maxlength="12" value="Mumu" placeholder="新名字">
                <button type="submit">改名</button>
              </form>
            </div>
          </div>
          <div class="stat-list">
            <div class="stat-row"><div class="stat-label">飽食</div><div class="meter"><i id="hungerBar" style="width:80%"></i></div><b id="hungerValue">80%</b></div>
            <div class="stat-row"><div class="stat-label">心情</div><div class="meter mood-meter"><i id="happinessBar" style="width:90%"></i></div><b id="happinessValue">90%</b></div>
            <div class="stat-row"><div class="stat-label">體力</div><div class="meter energy-meter"><i id="energyBar" style="width:75%"></i></div><b id="energyValue">75%</b></div>
            <div>
              <div class="stat-row"><div class="stat-label">好感度</div><div class="meter affinity-meter"><i id="affinityBar" style="width:0%"></i></div><b id="affinityValue">0%</b></div>
              <div class="affinity-meta">
                <span>累積 <strong id="cardDaysCount">1</strong> 天</span>
                <span class="affinity-rank" id="affinityRank">初識</span>
              </div>
            </div>
          </div>
          <div class="interaction-grid">
            <button class="action-button primary" id="petBtn" type="button"><span>♡</span>摸摸</button>
            <button class="action-button" id="feedBtn" type="button"><span>🍓</span>餵食</button>
            <button class="action-button" id="waterBtn" type="button"><span>💧</span>喝水</button>
            <button class="action-button" id="restBtn" type="button"><span>☾</span>休息</button>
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
            <span class="tiny-sparkle" id="roomTimeBadge">06:00–17:59</span>
          </div>
          <div class="pet-selector-list" id="roomSelectorList"></div>
        </section>
      </aside>
    </section>
    <section class="bottom-section">
      <div class="section-title"><div><p class="eyebrow">ITEMS</p><h2>物品與佈置</h2></div><p>點擊購買或切換</p></div>
      <div class="tabs">
        <button class="tab active" type="button" data-tab="decorate">房間色調</button>
        <button class="tab" type="button" data-tab="wardrobe">配件</button>
        <button class="tab" type="button" data-tab="shop">食物</button>
      </div>
      <div class="tab-content panel" id="tabContent"></div>
    </section>
  </main>
  <footer><span>MY LITTLE SPACE</span><span>STATIC DESKTOP PET GAME</span></footer>
</div>

<!-- Limu 互動小遊戲視窗 -->
<div class="guess-modal-backdrop" id="guessModal" role="dialog" aria-modal="true" aria-labelledby="guessTitle">
  <div class="guess-window">
    <div class="guess-header">
      <div class="guess-title" id="guessTitle">猜猜看</div>
      <button type="button" class="guess-close-btn" id="guessCloseBtn" aria-label="關閉">×</button>
    </div>
    <div class="guess-boxes">
      <div class="guess-slot">
        <button type="button" class="guess-box-btn" id="guessBox1" data-box="1">
          <img id="guessImg1" src="" alt="框框 1">
          <span class="guess-box-label">1</span>
        </button>
      </div>
      <div class="guess-slot">
        <button type="button" class="guess-box-btn" id="guessBox2" data-box="2">
          <img id="guessImg2" src="" alt="框框 2">
          <span class="guess-box-label">2</span>
        </button>
      </div>
    </div>
    <button type="button" class="guess-replay-btn" id="guessReplayBtn">再玩一次</button>
  </div>
</div>

<div class="toast" id="toast" role="status"></div>

<script>
  (function () {
    const el = document.getElementById("dateLabel");
    if (!el) return;
    const d = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    el.textContent = `${d.getMonth() + 1}月${d.getDate()}日 · ${days[d.getDay()]}`;
  })();
</script>
<script>
  (function () {
    const iconRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}✳☁🍓♡☼💞🗓️🎮🐾]/gu;
    function cleanDynamicIcons() {
      ["#petSelectorList", "#inviteControls", "#roomSelectorList"].forEach((sel) => {
        const box = document.querySelector(sel);
        if (!box) return;
        box.querySelectorAll("img, svg, .pet-icon, .room-icon, .avatar, .emoji").forEach((el) => el.remove());
        const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (n.parentElement && n.parentElement.tagName === "SCRIPT") continue;
          const cleaned = n.nodeValue.replace(iconRegex, "").replace(/^\s+/, "");
          if (cleaned !== n.nodeValue) n.nodeValue = cleaned;
        }
      });
    }
    cleanDynamicIcons();
    const obs = new MutationObserver(() => {
      obs.disconnect();
      cleanDynamicIcons();
      obs.observe(document.body, { childList: true, subtree: true });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  })();
</script>
<script src="petgame.js"></script>
</body>
</html>
```[cite: 2]
