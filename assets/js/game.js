const state = window.GAME_STATE;
const $ = id => document.getElementById(id);
let toastTimer;
const catalog = {
 decorate:[
  {id:"plant",name:"小盆栽",visual:"🪴",price:0,type:"left",value:"🪴",desc:"清新綠意"},
  {id:"lamp",name:"沙發角落",visual:"🛋️",price:25,type:"right",value:"🛋️",desc:"房間一角"},
  {id:"flower",name:"花花擺飾",visual:"🌷",price:20,type:"left",value:"🌷",desc:"一點小浪漫"},
  {id:"books",name:"閱讀角落",visual:"📚",price:30,type:"right",value:"📚",desc:"安靜的午後"},
  {id:"lavender",name:"薰衣草牆",visual:"💜",price:35,type:"theme",value:"theme-lavender",desc:"柔和紫調"},
  {id:"peach",name:"奶油粉牆",visual:"🍑",price:35,type:"theme",value:"theme-peach",desc:"溫暖奶油色"},
  {id:"wood",name:"木質地板",visual:"🪵",price:25,type:"floor",value:"floor-wood",desc:"自然木紋"},
  {id:"stone",name:"霧灰地板",visual:"◻️",price:25,type:"floor",value:"floor-stone",desc:"簡約質感"},
  {id:"pinkrug",name:"粉色地毯",visual:"🩰",price:20,type:"rug",value:"rug-pink",desc:"柔軟腳感"},
  {id:"greenrug",name:"鼠尾草地毯",visual:"🌿",price:20,type:"rug",value:"rug-green",desc:"自然色系"}
 ],
 wardrobe:[
  {id:"bow",name:"奶油蝴蝶結",visual:"🎀",price:20,type:"hat",value:"🎀",desc:"甜甜小配件"},
  {id:"crown",name:"小小皇冠",visual:"👑",price:45,type:"hat",value:"👑",desc:"今天是主角"},
  {id:"flowerhat",name:"花朵髮飾",visual:"🌼",price:25,type:"hat",value:"🌼",desc:"春日限定"},
  {id:"beret",name:"軟呢貝雷帽",visual:"🧢",price:35,type:"hat",value:"🧢",desc:"文青日常"}
 ],
 shop:[
  {id:"snack",name:"草莓小蛋糕",visual:"🍰",price:12,type:"food",amount:25,desc:"恢復飽食度"},
  {id:"berry",name:"新鮮莓果",visual:"🍓",price:8,type:"food",amount:18,desc:"補充一點飽食度"},
  {id:"milk",name:"溫牛奶",visual:"🥛",price:10,type:"drink",amount:20,desc:"補充體力"},
  {id:"cookie",name:"手作餅乾",visual:"🍪",price:15,type:"food",amount:30,desc:"今日的小獎勵"}
 ]
};
async function request(action, extra={}) {
 const response=await fetch(location.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,...extra})});
 const data=await response.json();
 if(!data.ok){toast(data.message);return false;}
 Object.assign(state,data.state);render();toast(data.message);return true;
}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2100);}
function setPetImage(file, duration=1400){
 const img=$("petImage");
 if(!img)return;
 img.src=`images/pet/${file}`;
 if(duration>0){
  clearTimeout(window.petImageTimer);
  window.petImageTimer=setTimeout(()=>{img.src="images/pet/pet_idle.png";},duration);
 }
}
function render(){
 $("coinCount").textContent=state.coins;
 ["hunger","happiness","energy"].forEach(k=>{$(k+"Bar").style.width=state[k]+"%";$(k+"Value").textContent=state[k]+"%";});
 $("moodTag").textContent=state.happiness>65?"心情很好":state.happiness>35?"有點普通":"需要陪伴";
 $("petMoodText").textContent=state.happiness>65?"狀態良好":state.happiness>35?"狀態普通":"心情偏低";
 $("roomMessage").textContent=state.happiness>65?"寵物待機中":"需要照顧";
 $("furnitureLeft").textContent=state.left;$("furnitureRight").textContent=state.right;
 const scene=$("roomScene");scene.className="room-scene "+[state.theme,state.floor,state.rug].filter(Boolean).join(" ");
 $("pet").querySelector(".hat")?.remove();
 if(state.hat){const hat=document.createElement("span");hat.className="hat";hat.textContent=state.hat; $("pet").append(hat);}
}
function showTab(tab){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
 const grid=document.createElement("div");grid.className="item-grid";
 catalog[tab].forEach(item=>{
  const owned=state.owned.includes(item.id), food=["food","drink"].includes(item.type);
  const equipped=(item.type==="left"&&state.left===item.value)||(item.type==="right"&&state.right===item.value)||(item.type==="theme"&&state.theme===item.value)||(item.type==="floor"&&state.floor===item.value)||(item.type==="rug"&&state.rug===item.value)||(item.type==="hat"&&state.hat===item.value);
  const card=document.createElement("div");card.className="item-card";
  card.innerHTML=`<div class="item-visual">${item.visual}</div><strong>${item.name}</strong><small>${item.desc}</small>`;
  const btn=document.createElement("button");
  btn.textContent=food?`購買 · ${item.price} ✦`:owned?(equipped?"已使用":"使用"):`購買 · ${item.price} ✦`;
  btn.disabled=(!owned&&state.coins<item.price)||(owned&&food);
  btn.onclick=async()=>{if(owned&&!food){await request("buy",{item});showTab(tab);}else if(await request("buy",{item}))showTab(tab);};
  card.append(btn);grid.append(card);
 });
 $("tabContent").replaceChildren(grid);
}
document.querySelectorAll(".tab,[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$("petBtn").onclick=async()=>{if(await request("pet")){setPetImage("pet_happy.png");$("pet").classList.add("petted");$("speechBubble").textContent="互動完成";setTimeout(()=>$("pet").classList.remove("petted"),500);}};
$("pet").onclick=()=>$("petBtn").click();
$("pet").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("petBtn").click();}};
$("feedBtn").onclick=async()=>{if(await request("feed")){setPetImage("pet_eat.png");$("speechBubble").textContent="進食中";}};
$("waterBtn").onclick=async()=>{if(await request("water")){$("speechBubble").textContent="已喝水";}};
$("restBtn").onclick=async()=>{if(await request("rest")){setPetImage("pet_sleep.png",3500);$("pet").classList.add("sleeping");$("speechBubble").textContent="休息中";setTimeout(()=>$("pet").classList.remove("sleeping"),3500);}};
$("dailyBtn").onclick=()=>request("daily");
$("randomRoomBtn").onclick=()=>request("random");
$("dailyQuote").textContent=["查看寵物狀態與房間佈置。","使用按鈕進行餵食與互動。","可在商店購買食物和裝飾。","遊戲狀態會暫存在目前的瀏覽器 Session。"][new Date().getDate()%4];
render();showTab("decorate");
setInterval(()=>request("tick"),60000);
