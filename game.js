// ===== Grow a Garden 2D — multiplayer via PeerJS (host autoritativo) =====
const $ = id => document.getElementById(id);
const N = 36;
const CROPS = {
  carrot:{emoji:"🥕",name:"Cenoura",seed:5,sell:14,grow:6000},
  tomato:{emoji:"🍅",name:"Tomate",seed:15,sell:42,grow:12000},
  berry:{emoji:"🍓",name:"Morango",seed:30,sell:95,grow:20000},
  corn:{emoji:"🌽",name:"Milho",seed:60,sell:210,grow:30000},
  melon:{emoji:"🍉",name:"Melancia",seed:150,sell:540,grow:50000},
};
const COLORS = ["#e74c3c","#3498db","#f1c40f","#9b59b6","#e67e22"];
const MAX_LVL = 8;

// ---------- estado ----------
const emptyTile = () => ({crop:null,stage:0,prog:0,grow:0,owner:null,gold:false});
let farm = Array.from({length:N}, emptyTile);
let rain = false, rainLeft = 0, nextRain = 60000;
let role = "solo";            // solo | host | client
let myId = "host";
let peer = null, hostConn = null; const conns = {};
let players = {};
let sel = "carrot";
const S = Object.assign({coins:30,inv:{},speed:0,bonus:0,name:"",color:COLORS[0]},
  JSON.parse(localStorage.getItem("gag-save")||"{}").me || {});
try { const f = JSON.parse(localStorage.getItem("gag-save")||"{}").farm; if(f && f.length===N) farm=f; } catch(e){}
if(!S.name) S.name = "Jogador" + Math.floor(Math.random()*100);
players.host = {name:S.name,color:S.color};

function save(){
  localStorage.setItem("gag-save", JSON.stringify({me:S, farm: role==="client" ? undefined : farm}));
}
setInterval(save, 5000); window.addEventListener("beforeunload", save);

// ---------- util ----------
const growMul = () => Math.pow(0.9, S.speed);
const sellMul = () => 1 + 0.15 * S.bonus;
const upCost = lvl => Math.round(100 * Math.pow(1.8, lvl));
function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("show"),2000); }
function floatText(txt, el){
  const r = el.getBoundingClientRect(); const d=document.createElement("div");
  d.className="float"; d.textContent=txt; d.style.left=(r.left+r.width/3)+"px"; d.style.top=r.top+"px";
  document.body.appendChild(d); setTimeout(()=>d.remove(),1000);
}
let actx;
function beep(f=500,d=.1,type="sine"){
  try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(), g=actx.createGain(); o.type=type; o.frequency.value=f;
    g.gain.setValueAtTime(.12,actx.currentTime); g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+d);}catch(e){}
}

// ---------- UI ----------
const area = $("gameArea"); const tiles=[];
for(let i=0;i<N;i++){
  const t=document.createElement("div"); t.className="tile"; t.onclick=()=>clickTile(i);
  area.appendChild(t); tiles.push(t);
}
function buildSeedBar(){
  $("seedBar").innerHTML="";
  for(const [id,c] of Object.entries(CROPS)){
    const b=document.createElement("button");
    b.className="seed"+(sel===id?" sel":"");
    b.innerHTML=`<b>${c.emoji}</b>${c.name}<br>💰${c.seed}`;
    b.onclick=()=>{sel=id;buildSeedBar();};
    $("seedBar").appendChild(b);
  }
}
function renderTile(i){
  const t=tiles[i], d=farm[i]; t.className="tile"; t.innerHTML="";
  if(!d.crop) return;
  t.classList.add("s"+d.stage); if(d.gold) t.classList.add("gold");
  const c=CROPS[d.crop];
  const own = players[d.owner]; if(own){ const o=document.createElement("div"); o.className="owner"; o.style.background=own.color; t.appendChild(o); }
  const p=document.createElement("div"); p.className="plant";
  p.textContent = d.stage===1?"🌱": d.stage===2?"🌿": c.emoji; t.appendChild(p);
  if(d.stage<3){ const b=document.createElement("div"); b.className="bar";
    b.innerHTML=`<i style="width:${Math.min(100,d.prog/d.grow*100)}%"></i>`; t.appendChild(b); }
}
const renderFarm = () => farm.forEach((_,i)=>renderTile(i));
function updateUI(){
  $("coins").textContent=Math.floor(S.coins);
  $("invTotal").textContent=Object.values(S.inv).reduce((a,b)=>a+b,0);
  $("weather").textContent = rain ? "🌧️ Chuva (2x crescimento)" : "☀️ Sol";
  $("rain").classList.toggle("on",rain);
  const us=$("upgSpeed"), ub=$("upgBonus");
  us.textContent = S.speed>=MAX_LVL ? "⚡ Crescimento MAX" : `⚡ Crescimento nv ${S.speed} → ${S.speed+1} (💰${upCost(S.speed)})`;
  ub.textContent = S.bonus>=MAX_LVL ? "💎 Bônus de venda MAX" : `💎 Bônus de venda nv ${S.bonus} → ${S.bonus+1} (💰${upCost(S.bonus)})`;
  us.disabled = S.speed>=MAX_LVL || S.coins<upCost(S.speed);
  ub.disabled = S.bonus>=MAX_LVL || S.coins<upCost(S.bonus);
  $("invList").innerHTML = Object.entries(S.inv).filter(([,n])=>n>0).map(([k,n])=>{
    const g=k.endsWith("_g"); const c=CROPS[k.replace("_g","")]; return `${c.emoji}${g?"✨":""} x${n}`;}).join(" &nbsp; ") || "Mochila vazia";
  $("players").innerHTML = Object.values(players).map(p=>`<li style="--c:${p.color}">${esc(p.name)}</li>`).join("");
}
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function setStatus(t,cls=""){ const s=$("status"); s.textContent=t; s.className="status "+cls; }
function addChat(name,color,text){
  const c=$("chat"); c.innerHTML+=`<div><b style="color:${color}">${esc(name)}:</b> ${esc(text)}</div>`; c.scrollTop=c.scrollHeight;
}

// ---------- ações do jogador ----------
function act(msg){ msg.from=myId; if(role==="client") hostConn.send(msg); else hostApply(msg); }
function clickTile(i){
  const d=farm[i];
  if(!d.crop){
    const c=CROPS[sel];
    if(S.coins<c.seed){ toast("Moedas insuficientes!"); beep(150,.2,"square"); return; }
    S.coins-=c.seed;
    act({t:"plant",i,crop:sel,grow:c.grow*growMul(),gold:Math.random()<0.05,cost:c.seed});
    beep(500);
  } else if(d.stage===3){
    act({t:"harvest",i});
  }
  updateUI();
}
$("harvestAllBtn").onclick=()=>{ let n=0; farm.forEach((d,i)=>{ if(d.crop&&d.stage===3){act({t:"harvest",i});n++;} }); if(!n) toast("Nada pronto para colher"); };
$("sellBtn").onclick=()=>{
  let total=0, n=0;
  for(const [k,q] of Object.entries(S.inv)){
    const c=CROPS[k.replace("_g","")]; total+=q*c.sell*(k.endsWith("_g")?3:1)*sellMul(); n+=q;
  }
  if(!n){ toast("Você não tem nada para vender!"); return; }
  S.coins+=Math.round(total); S.inv={}; beep(900,.2); toast(`Vendeu ${n} itens por 💰${Math.round(total)}`); updateUI(); save();
};
$("upgSpeed").onclick=()=>{ const c=upCost(S.speed); if(S.coins>=c&&S.speed<MAX_LVL){S.coins-=c;S.speed++;beep(700);updateUI();save();} };
$("upgBonus").onclick=()=>{ const c=upCost(S.bonus); if(S.coins>=c&&S.bonus<MAX_LVL){S.coins-=c;S.bonus++;beep(700);updateUI();save();} };
$("fsBtn").onclick=()=>{ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); };
$("resetBtn").onclick=()=>{ if(confirm("Apagar todo o progresso?")){ localStorage.removeItem("gag-save"); location.reload(); } };

// ---------- lógica do HOST (autoridade da fazenda) ----------
function hostApply(m){
  if(m.t==="plant"){
    const d=farm[m.i];
    if(d.crop){ reply(m.from,{t:"refund",cost:m.cost}); return; }
    farm[m.i]={crop:m.crop,stage:1,prog:0,grow:Math.max(1000,Math.min(m.grow,60000)),owner:m.from,gold:!!m.gold};
  } else if(m.t==="harvest"){
    const d=farm[m.i]; if(!d.crop||d.stage!==3) return;
    reply(m.from,{t:"got",crop:d.crop,gold:d.gold}); farm[m.i]=emptyTile();
  }
  renderTile(m.i); broadcastFarm();
}
function reply(to,m){ if(to==="host") handle(m); else conns[to]&&conns[to].open&&conns[to].send(m); }
function broadcast(m){ Object.values(conns).forEach(c=>c.open&&c.send(m)); }
function broadcastFarm(){ broadcast({t:"farm",farm,rain}); updateUI(); }

function stageOf(d){ const r=d.prog/d.grow; return r>=1?3:r>=.5?2:1; }
setInterval(()=>{
  if(role==="client") return;
  const dt=250; let changed=false;
  for(const d of farm){
    if(d.crop&&d.stage<3){ d.prog+=dt*(rain?2:1); const s=stageOf(d); if(s!==d.stage){d.stage=s;changed=true;} }
  }
  // clima
  if(rain){ rainLeft-=dt; if(rainLeft<=0){rain=false;changed=true;} }
  else { nextRain-=dt; if(nextRain<=0){ nextRain=60000+Math.random()*60000; if(Math.random()<.5){rain=true;rainLeft=20000;changed=true;toast("🌧️ Começou a chover!");} } }
  tick.n=(tick.n||0)+1;
  if(changed||tick.n%4===0){ renderFarm(); broadcastFarm(); }
},250);
const tick={};

// ---------- mensagens recebidas (qualquer papel) ----------
function handle(m){
  if(m.t==="refund"){ S.coins+=m.cost; updateUI(); }
  else if(m.t==="got"){
    const k=m.crop+(m.gold?"_g":""); S.inv[k]=(S.inv[k]||0)+1; beep(800,.08); updateUI();
    if(m.gold) toast("✨ Planta dourada! Vale 3x");
  }
  else if(m.t==="farm"){ farm=m.farm; rain=m.rain; renderFarm(); updateUI(); }
  else if(m.t==="players"){ players=m.players; renderFarm(); updateUI(); }
  else if(m.t==="chatmsg"){ addChat(m.name,m.color,m.text); }
}

// ---------- multiplayer ----------
function resetNet(){
  Object.values(conns).forEach(c=>c.close()); for(const k in conns) delete conns[k];
  if(hostConn) hostConn.close(); hostConn=null;
  if(peer) peer.destroy(); peer=null;
  role="solo"; myId="host"; players={host:{name:S.name,color:S.color}};
  $("roomArea").classList.add("hidden"); $("joinArea").classList.add("hidden"); $("leaveBtn").classList.add("hidden");
  $("createBtn").disabled=$("joinBtn").disabled=false;
  setStatus("Jogando sozinho"); renderFarm(); updateUI();
}
function readName(){
  S.name=($("nameInput").value.trim()||S.name).slice(0,14); $("nameInput").value=S.name;
  S.color=COLORS[Math.floor(Math.random()*COLORS.length)]; players.host={name:S.name,color:S.color};
}
const randCode = () => Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join("");

$("createBtn").onclick=()=>{
  if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }
  resetNet(); readName(); role="host"; myId="host";
  setStatus("Criando sala...");
  const tryCreate=()=>{
    const code=randCode(); peer=new Peer("gag-"+code);
    peer.on("open",()=>{
      $("roomCode").textContent=code; $("roomArea").classList.remove("hidden"); $("leaveBtn").classList.remove("hidden");
      $("createBtn").disabled=$("joinBtn").disabled=true; setStatus("Sala aberta! Passe o código ao amigo","ok");
    });
    peer.on("error",e=>{ if(e.type==="unavailable-id"){peer.destroy();tryCreate();} else setStatus("Erro: "+e.type,"bad"); });
    peer.on("connection",conn=>{
      if(Object.keys(conns).length>=4){ conn.on("open",()=>conn.close()); return; }
      conn.on("open",()=>{ conns[conn.peer]=conn; });
      conn.on("data",m=>{
        if(m.t==="hello"){
          const used=Object.values(players).map(p=>p.color);
          players[conn.peer]={name:String(m.name).slice(0,14),color:COLORS.find(c=>!used.includes(c))||COLORS[0]};
          broadcast({t:"players",players}); handle({t:"players",players});
          conn.send({t:"farm",farm,rain}); addChat("Sala","#888",players[conn.peer].name+" entrou");
          broadcast({t:"chatmsg",name:"Sala",color:"#888",text:players[conn.peer].name+" entrou"});
        } else if(m.t==="chat"){
          const p=players[conn.peer]; if(!p) return;
          const out={t:"chatmsg",name:p.name,color:p.color,text:String(m.text).slice(0,120)};
          broadcast(out); handle(out);
        } else { m.from=conn.peer; hostApply(m); }
      });
      conn.on("close",()=>{ delete conns[conn.peer]; const p=players[conn.peer]; delete players[conn.peer];
        broadcast({t:"players",players}); handle({t:"players",players}); if(p) addChat("Sala","#888",p.name+" saiu"); });
    });
  };
  tryCreate();
};
$("joinBtn").onclick=()=>{ $("joinArea").classList.toggle("hidden"); };
$("connectBtn").onclick=()=>{
  if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }
  const code=$("codeInput").value.trim().toUpperCase(); if(code.length!==4){ toast("Digite o código de 4 letras"); return; }
  resetNet(); readName(); role="client"; setStatus("Conectando...");
  peer=new Peer();
  peer.on("open",id=>{
    myId=id; hostConn=peer.connect("gag-"+code,{reliable:true});
    const to=setTimeout(()=>{ if(!hostConn.open){ setStatus("Não encontrou a sala","bad"); resetNet(); } },8000);
    hostConn.on("open",()=>{ clearTimeout(to); hostConn.send({t:"hello",name:S.name}); setStatus("Conectado à sala "+code,"ok");
      $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; $("joinArea").classList.add("hidden"); });
    hostConn.on("data",handle);
    hostConn.on("close",()=>{ toast("Host desconectou"); resetNet(); });
  });
  peer.on("error",e=>{ setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro: "+e.type,"bad"); });
};
$("leaveBtn").onclick=resetNet;
$("copyBtn").onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText($("roomCode").textContent); toast("Código copiado!"); };
function sendChat(){
  const t=$("chatInput").value.trim(); if(!t) return; $("chatInput").value="";
  if(role==="client") hostConn.send({t:"chat",text:t});
  else { const out={t:"chatmsg",name:S.name,color:S.color,text:t}; broadcast(out); handle(out); }
}
$("chatBtn").onclick=sendChat; $("chatInput").onkeydown=e=>{ if(e.key==="Enter") sendChat(); };
$("nameInput").value=S.name;

// ---------- início ----------
buildSeedBar(); renderFarm(); updateUI();
