"use strict";
  const $ = id => document.getElementById(id); const VER = 2, KEY = "gag-save-v2", OLD = "gag-save"; const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); const rnd = a => a[Math.floor(Math.random()*a.length)];
   const COLORS = ["#e74c3c","#3498db","#f1c40f","#9b59b6","#e67e22"]; const RAR = {common:["Comum","#7f8c8d"],uncommon:["Incomum","#27ae60"],rare:["Rara","#2980b9"],epic:["Épica","#8e44ad"],legendary:["Lendária","#e67e22"],mythic:["Mítica","#6c5ce7"],special:["Especial","#e84393"]};
  const RAW = [ ["carrot","🥕","Cenoura",5,14,6,1,"common"],["potato","🥔","Batata",8,23,8,1,"common"], ["tomato","🍅","Tomate",15,42,12,2,"common"],["lettuce","🥬","Alface",12,36,10,2,"common"], ["cucumber","🥒","Pepino",25,75,15,3,"uncommon"],["berry","🍓","Morango",30,95,20,3,"uncommon"], ["grape","🍇","Uva",40,125,20,4,"uncommon"],["corn","🌽","Milho",60,210,30,4,"uncommon"], ["eggplant","🍆","Berinjela",55,175,25,5,"uncommon"],["melon","🍉","Melancia",150,540,50,5,"rare"], ["pepper","🫑","Pimentão",90,310,32,6,"rare"],["pumpkin","🎃","Abóbora",100,340,35,7,"rare"], ["onion","🧅","Cebola",130,450,40,8,"rare"],["pineapple","🍍","Abacaxi",220,780,55,10,"epic"], ["coconut","🥥","Coco",350,1300,70,12,"epic"],["broccoli","🥦","Brócolis",450,1700,80,14,"epic"], ["avocado","🥑","Abacate",600,2400,90,16,"legendary"],["pitaya","🪷","Pitaya",800,3300,100,18,"legendary"], ["coffee","☕","Café",1000,4200,110,20,"legendary"],["cacao","🍫","Cacau",1500,6500,130,22,"legendary"],  ["rainbowflower","🌈","Flor Arco-íris",0,2500,90,1,"special"],["mushroom","🍄","Cogumelo Mágico",0,3500,100,1,"special"], ["goldapple","🍎","Maçã Dourada",0,5000,120,1,"special"],["crystal","💎","Flor de Cristal",0,7000,150,1,"special"], ["dragon","🐲","Planta Dragão",0,20000,200,1,"special"], ["moonflower","🌙","Flor da Lua",2500,12000,180,25,"mythic"], ["starfruit","⭐","Fruta Estelar",4000,22000,210,27,"mythic"], ["cosmicpumpkin","🎃","Abóbora Cósmica",6500,36000,240,30,"mythic"]]; const CROPS = {}; RAW.forEach(r => CROPS[r[0]] = {id:r[0],e:r[1],n:r[2],seed:r[3],sell:r[4],grow:r[5]*1000,lv:r[6],r:r[7]}); ["moonflower","starfruit","cosmicpumpkin"].forEach(k => CROPS[k].biome="moon"); const SPECIAL_W = {rainbowflower:30,mushroom:28,goldapple:24,crystal:13,dragon:5}; const MUT = {normal:{n:"Normal",x:1,i:""},gold:{n:"Dourada",x:3,i:"✨"},rainbow:{n:"Arco-íris",x:5,i:"🌈"},frozen:{n:"Congelada",x:4,i:"🧊"},giant:{n:"Gigante",x:6,i:"🦣"},electric:{n:"Elétrica",x:2,i:"⚡"}}; const WEATHER = {sun:"☀️ Sol",rain:"🌧️ Chuva (crescimento 2x)",storm:"⛈️ Tempestade (mutação elétrica)",snow:"❄️ Neve (mutação congelada)",fog:"🌫️ Neblina",rainbow:"🌈 Arco-íris (mutações raras)",meteor:"☄️ Meteoros (colheitas valem 4x)"}; const WPOOL = [["rain",30],["storm",15],["snow",20],["fog",15],["rainbow",12],["meteor",8]]; const DIMS = [[3,3,1,0],[4,4,3,250],[5,5,5,1200],[6,6,8,5000],[8,6,12,20000],[8,8,16,60000],[9,9,20,150000],[10,10,25,400000]];
  const PACK = {cost:400,odds:[["common",55],["uncommon",25],["rare",12],["epic",5],["legendary",2.4],["special",0.6]]}; const MAX_UPG = 8, CRIT_MS = 2000, FZ_NEED = 100, FZ_MS = 15000, MULT_CAP = 8, GROW_CAP = 3; const xpNeed = l => Math.round(30*Math.pow(l,1.7)); const comboMult = n => n<=0?1:n===1?1.1:n===2?1.2:n===3?1.5:Math.min(3,1.5+0.25*(n-3)); const upCost = l => Math.round(100*Math.pow(1.8,l)); const wpick = list => { let t=list.reduce((a,b)=>a+b[1],0)*Math.random(); for(const [k,w] of list){ if((t-=w)<=0) return k; } return list[0][0]; };
   const defState = () => ({v:VER,coins:30,seeds:{carrot:10},items:{},speed:0,bonus:0,xp:0,level:1,name:"",color:COLORS[0],   stats:{planted:0,harvested:0,sold:0,earned:0,bestCombo:0,bestSale:0,orders:0},disc:{},orders:[],size:0,sfx:1,reduce:0,time:0}); const mkTile = () => ({crop:null,stage:0,prog:0,grow:0,owner:null,mut:"normal",rdy:0,ra:-1}); const newFarm = (w,h) => ({w,h,t:Array.from({length:w*h},mkTile)}); function migrate(raw){   const s = Object.assign(defState(), raw);
   s.stats = Object.assign(defState().stats, raw.stats||{});
   if(raw && !raw.v && Object.keys(raw).length>0){      const m = raw.me || raw;
     s.coins = m.coins ?? 30; s.speed = m.speed||0; s.bonus = m.bonus||0; s.name = m.name||""; s.color = m.color||COLORS[0];
     s.items = {};
     for(const k in (m.inv||{})){ const n=m.inv[k], c=k.replace("_g",""); if(n>0 && CROPS[c]) s.items[`${c}|${k.endsWith("_g")?"gold":"normal"}|1.00`] = n; }     s.level = 5; s.size = 3; s.seeds = {carrot:5,tomato:5,berry:5,corn:5,melon:5};
    }   return s; }
function loadRaw(){   for(const k of [KEY, KEY+"-bak", OLD]){ try{ const r = JSON.parse(localStorage.getItem(k)); if(r && typeof r==="object") return r; }catch(e){} }   return null; }
function loadFarm(raw, S){   const f = raw && raw.farm;
   let farm;
   if(f && f.t && f.w) farm = f;
   else if(Array.isArray(f)) farm = {w:6,h:6,t:f.map(o => o&&o.crop ? {crop:o.crop,stage:o.stage,prog:o.prog,grow:o.grow,owner:"host",mut:o.gold?"gold":"normal",rdy:0,ra:-1} : mkTile())};
   else { const d = DIMS[S.size]; farm = newFarm(d[0],d[1]); }   farm.t = farm.t.map(t => (t.crop && !CROPS[t.crop]) ? mkTile() : Object.assign(mkTile(),t,{owner:t.crop?"host":null}));
   farm.t.forEach(t => { if(t.stage===3) t.rdy = Date.now()-5000; });
   return farm; }
const rawSave = loadRaw(); const S = migrate(rawSave || {}); let F = loadFarm(rawSave, S), ownFarm = F; if(!S.name) S.name = "Jogador"+Math.floor(Math.random()*100); let lastBak = 0; function save(){   try{     if(Date.now()-lastBak > 60000){ const cur = localStorage.getItem(KEY); if(cur) localStorage.setItem(KEY+"-bak",cur); lastBak = Date.now(); }     localStorage.setItem(KEY, JSON.stringify(Object.assign({},S,{farm:ownFarm})));
   }catch(e){} } setInterval(save,5000); addEventListener("beforeunload",save);
   let role="solo", myId="host", peer=null, hostConn=null; const conns={}; const players = {host:{name:S.name,color:S.color,lv:S.level,coins:S.coins,hv:S.stats.harvested}}; let wk="sun", wLeft=0, nextW=60000, mk={crop:null,left:0}, nextM=120000; const book = {host:{cb:0,hc:0,fz:0}}; let myBook = {cb:0,hc:0,fl:0}, recvAt = performance.now(); let sel = null, tab = "shop";
   function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("show"),2200); }
function floatText(txt, el, color){   if(S.reduce || !el) return; const r=el.getBoundingClientRect(), d=document.createElement("div");
   d.className="float"; d.textContent=txt; d.style.left=(r.left+r.width/4)+"px"; d.style.top=r.top+"px"; if(color) d.style.color=color;
   document.body.appendChild(d); setTimeout(()=>d.remove(),1100); } let actx; function beep(f=500,d=.1,type="sine"){   if(!S.sfx) return;
   try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)();
     const o=actx.createOscillator(), g=actx.createGain(); o.type=type; o.frequency.value=f;
     g.gain.setValueAtTime(.1,actx.currentTime); g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);
     o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+d); }catch(e){} }
const money = n => Math.round(n).toLocaleString("pt-BR");
   const ikey = (c,m,x) => `${c}|${m}|${x.toFixed(2)}`; function addItem(c,m,x,n=1){ const k=ikey(c,m,x); S.items[k]=(S.items[k]||0)+n; }
const parseKey = k => { const [c,m,x]=k.split("|"); return {c,m,x:parseFloat(x)}; }; const marketMul = c => (mk.crop===c && mk.left>0) ? 2 : 1; const sellMul = () => Math.min(2.5,(1 + 0.15*S.bonus) * (1 + ((S.skills&&S.skills.tycoon)||0)*0.05)); function unitValue(k){ const {c,m,x}=parseKey(k); return CROPS[c].sell * MUT[m].x * x * marketMul(c) * sellMul(); }
const invTotal = () => Object.values(S.items).reduce((a,b)=>a+b,0);
   function addXp(n){   S.xp += n;
   while(S.level<50 && S.xp>=xpNeed(S.level)){     S.xp -= xpNeed(S.level); S.level++; beep(880,.3,"triangle");
     const un = Object.values(CROPS).filter(c=>c.lv===S.level && c.r!=="special").map(c=>c.e).join(" ");
     const ex = DIMS.find(d=>d[2]===S.level);
     toast(`⭐ Nível ${S.level}! ${un?"Novas sementes: "+un:""} ${ex?"Nova expansão disponível!":""}`);
     floatText("LEVEL UP!", $("lvl"), "#ffd54a");
   } }   function neighbors(i){   const {w,h,t}=F, x=i%w, y=Math.floor(i/w), n=[];
   if(x>0) n.push(t[i-1]); if(x<w-1) n.push(t[i+1]); if(y>0) n.push(t[i-w]); if(y<h-1) n.push(t[i+w]);
   return n; }
function syn(i){   const c=F.t[i].crop, r={g:1,gold:0,tip:[]}; if(!c) return r;
   const nb=neighbors(i), has=k=>nb.some(n=>n.crop===k), cnt=k=>nb.filter(n=>n.crop===k).length;
   if(c==="tomato"&&has("corn")){ r.g*=1.2; r.tip.push("Sombra do milho: +20% crescimento"); }   if(c==="lettuce"&&has("cucumber")){ r.g*=1.15; r.tip.push("Pepino vizinho: +15% crescimento"); }   if(c==="potato"&&has("onion")){ r.g*=1.15; r.tip.push("Cebola protege: +15% crescimento"); }   if(c==="melon"&&has("pumpkin")){ r.g*=1.1; r.tip.push("Abóbora vizinha: +10% crescimento"); }   if(c==="carrot"&&cnt("carrot")===4){ r.gold+=.15; r.tip.push("Cercada de cenouras: +15% chance dourada"); }   if(c==="grape"&&cnt("grape")>=2){ r.gold+=.05; r.tip.push("Parreira: +5% chance dourada"); }   r.g = Math.min(1.4, r.g); return r; }   function bk(id){ return book[id] || (book[id]={cb:0,hc:0,fz:0}); }
function growMult(i){   const t=F.t[i]; let m = ((wk==="rain"&&S.activeBiome!=="greenhouse")?2:1) * (bk(t.owner||"host").fz>Date.now()?2:1) * syn(i).g;
   if(t.mut==="electric") m*=1.3; return Math.min(GROW_CAP,m); }
function rollMut(i){   const p={gold:.05,rainbow:.01,frozen:.01,giant:.02,electric:.01};
   if(wk==="snow"&&S.activeBiome!=="greenhouse") p.frozen+=.08; if(wk==="storm"&&S.activeBiome!=="greenhouse") p.electric+=.08; if(wk==="rainbow"){ p.rainbow+=.07; p.gold+=.05; }   p.gold += syn(i).gold;
   let r=Math.random(), a=0;
   for(const k of ["giant","rainbow","frozen","electric","gold"]){ a+=p[k]; if(r<a) return k; }   return "normal"; }
function act(m){ m.from=myId; if(role==="client") hostConn.send(m); else hostApply(m); }
function hostApply(m){   const f=m.from;
   if(m.t==="plant"){     const i=m.i|0, c=CROPS[m.crop];
     if(!c || i<0 || i>=F.t.length || F.t[i].crop){ if(c) reply(f,{t:"refund",crop:m.crop}); return; }     const gm = Math.min(1,Math.max(0.43,+m.gm||1));
     F.t[i] = {crop:c.id,stage:1,prog:0,grow:c.grow*gm,owner:f,mut:"normal",rdy:0,ra:-1};
     F.t[i].mut = rollMut(i);
   } else if(m.t==="harvest"){     const i=m.i|0, t=F.t[i]; if(!t||!t.crop||t.stage!==3) return;
     const b=bk(f); let cb=0, label="";
     if(!m.bulk){       if(Date.now()-t.rdy <= CRIT_MS){ b.cb++; cb=b.cb; } else b.cb=0;
       label = cb>=4?"COMBO!":cb===3?"PERFECT!":cb===2?"GREAT!":cb===1?"GOOD!":"";
     }     let x = comboMult(cb) * (wk==="meteor"?4:1); x = Math.min(MULT_CAP, x);
     b.hc++; if(b.hc>=FZ_NEED && b.fz<Date.now()){ b.hc=0; b.fz=Date.now()+FZ_MS; }     reply(f,{t:"got",i,crop:t.crop,mut:t.mut,x,cb,label});
     F.t[i]=mkTile();
   } else if(m.t==="expand" && f==="host"){ doExpand(); return; }   renderFarm(); broadcastFarm(); }
function reply(to,m){ if(to==="host") handle(m); else if(conns[to]&&conns[to].open) conns[to].send(m); }
function broadcast(m){ Object.values(conns).forEach(c=>c.open&&c.send(m)); }
function farmMsg(){   const now=Date.now(), bks={}; for(const id in book){ const b=book[id]; bks[id]={cb:b.cb,hc:b.hc,fl:Math.max(0,b.fz-now)}; }   return {t:"farm",w:F.w,h:F.h,wk,wl:wLeft,mk,bks,     tl:F.t.map(x=>({crop:x.crop,stage:x.stage,prog:Math.round(x.prog),grow:x.grow,owner:x.owner,mut:x.mut,ra:x.stage===3&&x.rdy?now-x.rdy:-1}))}; }
function broadcastFarm(){ if(Object.keys(conns).length) broadcast(farmMsg()); myBook = book.host?{cb:book.host.cb,hc:book.host.hc,fl:Math.max(0,book.host.fz-Date.now())}:myBook; updateHud(); }
function doExpand(){   const nx = S.size+1, d = DIMS[nx];
   if(!d){ toast("Fazenda no tamanho máximo!"); return; }   if(S.level<d[2]){ toast(`Requer nível ${d[2]}`); return; }   if(S.coins<d[3]){ toast("Moedas insuficientes!"); return; }   S.coins-=d[3]; S.size=nx;
   const nf=newFarm(d[0],d[1]);
   for(let y=0;y<F.h;y++) for(let x=0;x<F.w;x++) nf.t[y*d[0]+x]=F.t[y*F.w+x];
   F=nf; ownFarm=F; buildGrid(); renderFarm(); broadcastFarm(); beep(700,.2); toast(`Fazenda ${d[0]}x${d[1]}!`); updateUI(); } let tickN=0; setInterval(()=>{   if(role==="client") return;
   const dt=250; let ch=false;
   F.t.forEach((t,i)=>{ if(t.crop&&t.stage<3){ t.prog+=dt*growMult(i); const s=t.prog>=t.grow?3:t.prog>=t.grow/2?2:1; if(s!==t.stage){ t.stage=s; if(s===3) t.rdy=Date.now(); ch=true; } } });
   if(wk!=="sun"){ wLeft-=dt; if(wLeft<=0){ wk="sun"; nextW=50000+Math.random()*40000; ch=true; } }   else { nextW-=dt; if(nextW<=0){ wk=wpick(WPOOL); wLeft=(wk==="meteor"||wk==="rainbow"?30000:25000+Math.random()*15000); ch=true; toast("Clima: "+WEATHER[wk]); } }   if(mk.left>0){ mk.left-=dt; if(mk.left<=0){ mk={crop:null,left:0}; ch=true; } }   nextM-=dt; if(nextM<=0){ nextM=120000; const pool=Object.values(CROPS).filter(c=>c.r!=="special"); mk={crop:rnd(pool).id,left:120000}; ch=true; toast(`🔥 ${CROPS[mk.crop].n} em alta! 2x por 2 min`); }   if(++tickN%4===0||ch){ renderFarm(); broadcastFarm(); } },250);
   function handle(m){   if(m.t==="refund"){ S.seeds[m.crop]=(S.seeds[m.crop]||0)+1; }   else if(m.t==="got"){     addItem(m.crop,m.mut,m.x); const st=S.stats; st.harvested++; if(m.cb>st.bestCombo) st.bestCombo=m.cb;
     S.disc[m.crop+"|"+m.mut]=1; addXp(4+Math.floor(CROPS[m.crop].sell/50));
     const el=tiles[m.i];
     floatText(m.label?`${m.label} x${m.x.toFixed(2)}`:"+1 "+CROPS[m.crop].e, el, m.label?"#ffd54a":"#fff");
     beep(m.cb?500+m.cb*120:600,.12,m.cb?"triangle":"sine");
     if(m.mut!=="normal") floatText(MUT[m.mut].i+MUT[m.mut].n+"!", el, "#7CFC00");
   }   else if(m.t==="farm"){     if(F===ownFarm && role==="client") F={w:m.w,h:m.h,t:[]};
     if(F.w!==m.w||F.h!==m.h) F={w:m.w,h:m.h,t:[]};
     F.t=m.tl.map(x=>Object.assign(mkTile(),x)); const g=F.t.length!==tiles.length; wk=m.wk; wLeft=m.wl; mk=m.mk;
     myBook=m.bks[myId]||myBook; recvAt=performance.now(); if(g) buildGrid(); renderFarm(); updateHud();
   }   else if(m.t==="players"){ for(const k in players) delete players[k]; Object.assign(players,m.players); renderPlayers(); renderFarm(); }   else if(m.t==="chatmsg") addChat(m.name,m.color,m.text);
   updateUI(); }   const area=$("gameArea"); let tiles=[]; function buildGrid(){   area.innerHTML=""; tiles=[]; area.style.gridTemplateColumns=`repeat(${F.w},1fr)`; area.style.maxWidth=Math.min(F.w*72,640)+"px";
   for(let i=0;i<F.t.length;i++){ const d=document.createElement("div"); d.className="tile"; d.onclick=()=>clickTile(i); area.appendChild(d); tiles.push(d); } }
const age = t => role==="client" ? (t.ra<0?1e9:t.ra+performance.now()-recvAt) : (t.rdy?Date.now()-t.rdy:1e9); function renderTile(i){   const d=tiles[i], t=F.t[i]; if(!d||!t) return; d.className="tile"; d.innerHTML=""; d.title="";
   if(!t.crop) return;
   const c=CROPS[t.crop]; d.classList.add("s"+t.stage,"m-"+t.mut);
   const o=players[t.owner]; if(o){ const e=document.createElement("div"); e.className="owner"; e.style.background=o.color; d.appendChild(e); }   const p=document.createElement("div"); p.className="plant"; p.textContent=t.stage===1?"🌱":t.stage===2?"🌿":c.e; d.appendChild(p);
   if(t.mut!=="normal"){ const e=document.createElement("span"); e.className="mk"; e.textContent=MUT[t.mut].i; d.appendChild(e); }   const sy=syn(i); if(sy.tip.length){ const e=document.createElement("span"); e.className="sy"; e.textContent="🤝"; d.appendChild(e); }   if(t.stage<3){ const b=document.createElement("div"); b.className="bar"; b.innerHTML=`<i style="width:${Math.min(100,t.prog/t.grow*100)}%"></i>`; d.appendChild(b); }   d.title=`${c.n}${t.mut!=="normal"?" "+MUT[t.mut].n+" ("+MUT[t.mut].x+"x)":""}`+(t.stage<3?` — faltam ~${Math.ceil((t.grow-t.prog)/1000/growMultSafe(i))}s`:" — pronta!")+(sy.tip.length?"\n🤝 "+sy.tip.join("\n🤝 "):""); }
const growMultSafe = i => role==="client" ? 1 : Math.max(.1,growMult(i)); function renderFarm(){ F.t.forEach((_,i)=>renderTile(i)); } setInterval(()=>{ F.t.forEach((t,i)=>{ const d=tiles[i]; if(d&&t.stage===3) d.classList.toggle("crit", age(t)<=CRIT_MS); }); },150);
   function clickTile(i){   const t=F.t[i];
   if(!t.crop){     if(!sel||!(S.seeds[sel]>0)){ toast("Escolha uma semente (compre na Loja)"); return; }     const gm=Math.pow(0.9,S.speed); S.seeds[sel]--; S.stats.planted++; addXp(2);
     act({t:"plant",i,crop:sel,gm}); beep(450,.08);
     if(!(S.seeds[sel]>0)) sel=null;
   } else if(t.stage===3) act({t:"harvest",i});
   updateUI(); }
function sellKeys(keys){   let total=0,n=0;
   keys.forEach(k=>{ const q=S.items[k]||0; if(q>0){ total+=unitValue(k)*q; n+=q; delete S.items[k]; } });
   if(!n){ toast("Nada para vender!"); return; }   total=Math.round(total); S.coins+=total; S.stats.sold+=n; S.stats.earned+=total; if(total>S.stats.bestSale) S.stats.bestSale=total;
   addXp(Math.ceil(n/2)); beep(900,.2); toast(`Vendeu ${n} itens por 💰${money(total)}`); floatText("+"+money(total),$("coins"),"#ffd54a"); updateUI(); save(); }
function buySeed(c,n){   const cr=CROPS[c]; if(!cr||cr.r==="special"||cr.seed<=0) return;
   if(S.level<cr.lv){ toast(`Requer nível ${cr.lv}`); return; }   if(S.coins<cr.seed*n){ toast("Moedas insuficientes!"); beep(150,.2,"square"); return; }   S.coins-=cr.seed*n; S.seeds[c]=(S.seeds[c]||0)+n; if(!sel) sel=c; beep(500); updateUI(); }
function openPack(){   if(S.coins<PACK.cost){ toast("Moedas insuficientes!"); return; }   S.coins-=PACK.cost;
   const r=wpick(PACK.odds); const pool=r==="special"?Object.entries(SPECIAL_W):Object.values(CROPS).filter(c=>c.r===r).map(c=>[c.id,1]);
   const id=wpick(pool), c=CROPS[id]; S.seeds[id]=(S.seeds[id]||0)+1; if(!sel) sel=id;
    const el=$("reveal"); el.classList.remove("hidden"); el.textContent="🎁 Abrindo..."; beep(300,.6,"sawtooth");
   setTimeout(()=>{ el.innerHTML=`<div><div style="font-size:5rem">${c.e}</div>${c.n}<br><span style="color:${RAR[r][1]}">${RAR[r][0]}</span><br><small>clique para fechar</small></div>`; beep(r==="special"||r==="legendary"?1200:700,.4,"triangle"); },S.reduce?100:1100);
   el.onclick=()=>el.classList.add("hidden"); updateUI(); save(); }
const actions = {   tab:d=>{ tab=d.tab; document.querySelectorAll(".tab").forEach(e=>e.classList.add("hidden")); $("tab-"+tab).classList.remove("hidden");
     document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab)); updateUI(); },   sel:d=>{ sel=d.c; updateUI(); },   buy:d=>buySeed(d.c,+d.n), pack:openPack,   sell:d=>sellKeys([d.k]), sellAll:()=>sellKeys(Object.keys(S.items)),   harvestAll:()=>{ let n=0; F.t.forEach((t,i)=>{ if(t.crop&&t.stage===3){ act({t:"harvest",i,bulk:true}); n++; } }); if(!n) toast("Nada pronto"); },   upg:d=>{ const k=d.w, l=S[k], c=upCost(l); if(l>=MAX_UPG||S.coins<c){ toast("Moedas insuficientes!"); return; } S.coins-=c; S[k]++; beep(700); updateUI(); save(); },   expand:()=>{ if(role==="client"){ toast("Só o host expande a fazenda compartilhada"); return; }
const d=DIMS[S.size+1]; if(!d){ toast("Tamanho máximo!"); return; }     if(confirm(`Expandir para ${d[0]}x${d[1]} por 💰${money(d[3])}?`)) act({t:"expand"}); },   deliver:d=>deliver(d.id), }; document.addEventListener("click",e=>{ const b=e.target.closest("[data-a]"); if(b&&actions[b.dataset.a]) actions[b.dataset.a](b.dataset); });
   const CLIENTS=["👨‍🍳 Chef Bruno","🧁 Confeitaria Doce Mel","👵 Dona Maria","🍕 Pizzaria Napoli","🧑‍🌾 Seu João","🏪 Mercadinho Sol","🍹 Bar do Zé","🎪 Circo Alegria"]; function genOrder(){   const pool=Object.values(CROPS).filter(c=>c.lv<=S.level&&c.r!=="special"); if(pool.length<1) return;
   const roll=Math.random(), diff=roll<.5?0:roll<.8?1:roll<.95?2:3, n=Math.min(pool.length,diff===0?1:diff===1?2:3);
   const src = diff===3 ? pool.slice().sort((a,b)=>b.sell-a.sell).slice(0,5) : pool;
   const chosen=[]; while(chosen.length<n){ const c=rnd(src); if(!chosen.includes(c)) chosen.push(c); if(src.length<n) break; }   const budget=[150,500,1500,4000][diff]*(1+S.level/10), need={}; let value=0;
   chosen.forEach(c=>{ const q=Math.max(1,Math.min(30,Math.round(budget/chosen.length/c.sell))); need[c.id]=q; value+=q*c.sell; });
   const coins=Math.round(value*(1.3+diff*.15));
   S.orders.push({id:Date.now().toString(36)+Math.floor(Math.random()*999),who:diff===3?"🦄 Cliente Misterioso":rnd(CLIENTS),diff,need,coins,xp:Math.round(coins/5),     seed:Math.random()<.1+diff*.1,exp:diff>=2?Date.now()+600000:0}); }
const have = c => Object.keys(S.items).filter(k=>k.startsWith(c+"|")).reduce((a,k)=>a+S.items[k],0); function deliver(id){   const idx=S.orders.findIndex(o=>o.id===id); if(idx<0) return; const o=S.orders[idx];
   if(!Object.entries(o.need).every(([c,q])=>have(c)>=q)){ toast("Faltam itens!"); return; }   S.orders.splice(idx,1);
    for(const [c,q] of Object.entries(o.need)){     let r=q; const ks=Object.keys(S.items).filter(k=>k.startsWith(c+"|")).sort((a,b)=>unitValue(a)-unitValue(b));
     for(const k of ks){ const t=Math.min(r,S.items[k]); S.items[k]-=t; r-=t; if(S.items[k]<=0) delete S.items[k]; if(!r) break; }   }   S.coins+=o.coins; S.stats.orders++; S.stats.earned+=o.coins; addXp(o.xp); beep(800,.25,"triangle");
   let extra=""; if(o.seed){ const pool=Object.values(CROPS).filter(c=>c.r!=="special"&&c.lv<=S.level+3); const c=rnd(pool); S.seeds[c.id]=(S.seeds[c.id]||0)+3; extra=` + 3 sementes de ${c.n}`; }   toast(`Encomenda entregue! 💰${money(o.coins)} ⭐${o.xp}${extra}`); updateUI(); save(); } setInterval(()=>{ const now=Date.now(); S.orders=S.orders.filter(o=>!o.exp||o.exp>now); if(S.orders.length<5&&Math.random()<.35){ genOrder(); if(tab==="orders") updateUI(); } },10000); while(S.orders.length<3) genOrder();
   function updateHud(){   const m=myBook; $("comboBox").textContent=m.cb?`🔥 Combo x${m.cb} (${comboMult(m.cb).toFixed(2)}x)`:"Combo: 0"; $("comboBox").classList.toggle("hot",m.cb>0);
   $("fzfill").style.width=(m.fl>0?m.fl/FZ_MS*100:Math.min(100,m.hc/FZ_NEED*100))+"%";
   $("fztxt").textContent=m.fl>0?`ATIVO ${Math.ceil(m.fl/1000)}s`:`${m.hc}/${FZ_NEED}`;
   document.body.classList.toggle("frenzy",m.fl>0);
   document.body.classList.remove("w-sun","w-rain","w-storm","w-snow","w-fog","w-rainbow","w-meteor"); document.body.classList.add("w-"+wk);
   $("weather").textContent=WEATHER[wk]; const mp=$("marketPill");
   if(mk.crop){ mp.classList.remove("hidden"); mp.textContent=`🔥 ${CROPS[mk.crop].n} 2x (${Math.ceil(mk.left/1000)}s)`; } else mp.classList.add("hidden"); }
function updateUI(){   $("coins").textContent=money(S.coins); $("lvl").textContent=S.level; $("xpfill").style.width=(S.xp/xpNeed(S.level)*100)+"%"; $("xptxt").textContent=`${S.xp}/${xpNeed(S.level)}`;
   const owned=Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]); if(sel&&!(S.seeds[sel]>0)) sel=null; if(!sel&&owned.length) sel=owned[0];
   $("seedBar").innerHTML=owned.map(c=>`<button class="seed ${sel===c?"sel":""}" data-a="sel" data-c="${c}"><b>${CROPS[c].e}</b>${CROPS[c].n}<br>x${S.seeds[c]}</button>`).join("")||`<span class="hint">Sem sementes — compre na aba Loja.</span>`;
   const nx=DIMS[S.size+1]; $("expandBtn").textContent=nx?`🌱 Expandir ${nx[0]}x${nx[1]} (💰${money(nx[3])}, nv ${nx[2]})`:"🌱 Tamanho máximo";
   $("expandBtn").disabled=!nx||role==="client";
   S.sfx=$("sfxChk").checked?1:0; S.reduce=$("redChk").checked?1:0; document.body.classList.toggle("reduce",!!S.reduce);
   ({shop:renderShop,bag:renderBag,orders:renderOrders,market:renderMarket,book:renderBook,cfg:renderCfg,mp:renderPlayers})[tab]();
   players[myId]=Object.assign(players[myId]||{},{lv:S.level,coins:S.coins,hv:S.stats.harvested}); }
function renderShop(){   let h=`<h3>⬆ Melhorias</h3>`+[["speed","⚡ Crescimento"],["bonus","💎 Bônus de venda"]].map(([k,n])=>     `<div class="item"><span>${n} nv ${S[k]}/${MAX_UPG}</span><button class="small" data-a="upg" data-w="${k}" ${S[k]>=MAX_UPG||S.coins<upCost(S[k])?"disabled":""}>${S[k]>=MAX_UPG?"MAX":"💰"+money(upCost(S[k]))}</button></div>`).join("");
   h+=`<h3>🎁 Semente Misteriosa — 💰${PACK.cost}</h3><div class="item"><small>Chances: ${PACK.odds.map(o=>`${RAR[o[0]][0]} ${o[1]}%`).join(" · ")}. Especiais (incluindo 🐲) só saem aqui.</small><button class="small" data-a="pack" ${S.coins<PACK.cost?"disabled":""}>Abrir</button></div>`;
   for(const r of Object.keys(RAR)){     const list=Object.values(CROPS).filter(c=>c.r===r&&c.seed>0); if(!list.length) continue;
     h+=`<div class="rar" style="--rc:${RAR[r][1]}">${RAR[r][0]}</div>`;
     list.forEach(c=>{ const lk=S.level<c.lv || (c.biome && (!S.unlockedBiomes || !S.unlockedBiomes.includes(c.biome) || S.activeBiome!==c.biome));
       h+=`<div class="item ${lk?"lock":""}" style="--rc:${RAR[r][1]}"><span>${c.e} <b>${c.n}</b><br><small>Semente 💰${money(c.seed)} · Venda 💰${money(c.sell)} · ${c.grow/1000}s${lk?" · 🔒 Nv "+c.lv:""}</small></span><span class="btns">`+         [1,5,10,25].map(n=>`<button class="small" data-a="buy" data-c="${c.id}" data-n="${n}" ${lk||S.coins<c.seed*n?"disabled":""}>x${n}</button>`).join("")+`</span></div>`; });
   }   $("tab-shop").innerHTML=h; }
function renderBag(){   const ks=Object.keys(S.items).sort((a,b)=>unitValue(b)-unitValue(a));
   $("tab-bag").innerHTML=`<h3>🎒 Colheita (${invTotal()})</h3>`+(ks.map(k=>{ const {c,m,x}=parseKey(k), cr=CROPS[c];
     return `<div class="item"><span>${cr.e}${MUT[m].i} ${cr.n}${m!=="normal"?" "+MUT[m].n:""} x${S.items[k]}<br><small>bônus ${x.toFixed(2)}x · 💰${money(unitValue(k))} cada</small></span><button class="small" data-a="sell" data-k="${k}">Vender</button></div>`; }).join("")||"<p>Vazia.</p>")+     `<h3>🌰 Sementes</h3>`+(Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]).map(c=>`${CROPS[c].e} x${S.seeds[c]}`).join(" &nbsp; ")||"Nenhuma"); }
function renderOrders(){   $("tab-orders").innerHTML=`<h3>📋 Encomendas</h3>`+(S.orders.map(o=>{ const ok=Object.entries(o.need).every(([c,q])=>have(c)>=q);
     return `<div class="item" style="--rc:${["#7f8c8d","#2980b9","#8e44ad","#e84393"][o.diff]}"><span><b>${esc(o.who)}</b><br>`+Object.entries(o.need).map(([c,q])=>`${CROPS[c].e} ${Math.min(have(c),q)}/${q}`).join(" ")+       `<br><small>💰${money(o.coins)} ⭐${o.xp}${o.seed?" 🎁 sementes":""}${o.exp?` · <span class="cd" data-exp="${o.exp}"></span>`:""}</small></span><button class="small" data-a="deliver" data-id="${o.id}" ${ok?"":"disabled"}>Entregar</button></div>`; }).join("")||"<p>Nenhum cliente agora...</p>"); }
function renderMarket(){   $("tab-market").innerHTML=`<h3>🔥 Mercado</h3><p>${mk.crop?`<b>${CROPS[mk.crop].e} ${CROPS[mk.crop].n}</b> vale 2x por <span class="cd" data-left="${mk.left}" data-t="${Date.now()}"></span>`:"Nenhum produto em alta agora. A cada 2 minutos uma planta entra em alta."}</p>   <h3>🌦️ Clima atual</h3><p>${WEATHER[wk]}</p><p class="hint">Chuva: 2x crescimento. Neve: mais mutação congelada. Tempestade: elétrica. Arco-íris: mutações raras. Meteoros: colheitas valem 4x (registrado no item). Bônus de crescimento é limitado a ${GROW_CAP}x e o de venda por colheita a ${MULT_CAP}x.</p>`; }
function renderBook(){   const all=Object.values(CROPS); let got=0; const muts=Object.keys(MUT);
   all.forEach(c=>muts.forEach(m=>{ if(S.disc[c.id+"|"+m]) got++; }));
   const tot=all.length*muts.length;
   $("tab-book").innerHTML=`<h3>📖 Enciclopédia ${Math.round(got/tot*100)}%</h3><div class="prog"><i style="width:${got/tot*100}%"></i></div><div class="bk"><b></b>${muts.map(m=>`<b>${MUT[m].i||"•"}</b>`).join("")}`+     all.map(c=>`<span style="text-align:left">${c.e} ${c.n}</span>`+muts.map(m=>`<span class="${S.disc[c.id+"|"+m]?"y":"n"}">${S.disc[c.id+"|"+m]?"✔":"?"}</span>`).join("")).join("")+`</div>`; }
function renderCfg(){   const s=S.stats, mm=Math.floor(S.time/60);
   $("stats").innerHTML=`<h3>📊 Estatísticas</h3>Plantadas: ${s.planted}<br>Colhidas: ${s.harvested}<br>Vendidas: ${s.sold}<br>Moedas ganhas: ${money(s.earned)}<br>Maior venda: ${money(s.bestSale)}<br>Maior combo: ${s.bestCombo}<br>Encomendas: ${s.orders}<br>Tempo de jogo: ${mm} min`; }
function renderPlayers(){   const list=Object.entries(players), rich=Math.max(...list.map(([,p])=>p.coins||0));
   $("players").innerHTML=list.map(([,p])=>`<li style="--c:${p.color}">${(p.coins||0)>=rich&&list.length>1?"👑 ":""}${esc(p.name)} · Nv ${p.lv||1} · 💰${money(p.coins||0)} · 🧺${p.hv||0}</li>`).join(""); } setInterval(()=>{ S.time+=1;
   document.querySelectorAll(".cd").forEach(e=>{ const l=e.dataset.exp?(+e.dataset.exp-Date.now()):(+e.dataset.left-(Date.now()-(+e.dataset.t))); e.textContent=Math.max(0,Math.ceil(l/1000))+"s"; });
   if(role==="client") mk.left=Math.max(0,mk.left-1000); updateHud(); },1000); function addChat(n,c,t){ const e=$("chat"); e.innerHTML+=`<div><b style="color:${c}">${esc(n)}:</b> ${esc(t)}</div>`; e.scrollTop=e.scrollHeight; }
function setStatus(t,c=""){ $("status").textContent=t; $("status").className="status "+c; }   function resetNet(){   Object.values(conns).forEach(c=>c.close()); for(const k in conns) delete conns[k];
   if(hostConn) hostConn.close(); hostConn=null; if(peer) peer.destroy(); peer=null;
   role="solo"; myId="host"; F=ownFarm; buildGrid(); for(const k in players) delete players[k]; players.host={name:S.name,color:S.color};
   for(const k in book) delete book[k]; book.host={cb:0,hc:0,fz:0}; myBook={cb:0,hc:0,fl:0};
   ["roomArea","joinArea","leaveBtn"].forEach(i=>$(i).classList.add("hidden")); $("createBtn").disabled=$("joinBtn").disabled=false;
   setStatus("Jogando sozinho"); renderFarm(); updateUI(); }
function readName(){ S.name=($("nameInput").value.trim()||S.name).slice(0,14); $("nameInput").value=S.name; S.color=rnd(COLORS); players.host={name:S.name,color:S.color}; }
const randCode=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join(""); function pushPlayers(){ broadcast({t:"players",players}); renderPlayers(); } $("createBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   resetNet(); readName(); role="host"; myId="host"; setStatus("Criando sala...");
   const go=()=>{     const code=randCode(); peer=new Peer("gag-"+code);
     peer.on("open",()=>{ $("roomCode").textContent=code; $("roomArea").classList.remove("hidden"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; setStatus("Sala aberta! Passe o código ao amigo","ok"); });
     peer.on("error",e=>{ if(e.type==="unavailable-id"){ peer.destroy(); go(); } else setStatus("Erro: "+e.type,"bad"); });
     peer.on("connection",conn=>{       if(Object.keys(conns).length>=4){ conn.on("open",()=>conn.close()); return; }       conn.on("open",()=>{ conns[conn.peer]=conn; });
       conn.on("data",m=>{         if(!m||typeof m!=="object") return;
         if(m.t==="hello"){ const used=Object.values(players).map(p=>p.color);
           players[conn.peer]={name:String(m.name).slice(0,14),color:COLORS.find(c=>!used.includes(c))||COLORS[0],lv:1,coins:0,hv:0,title:""}; bk(conn.peer);
           pushPlayers(); conn.send(farmMsg()); const j=players[conn.peer].name+" entrou"; addChat("Sala","#888",j); broadcast({t:"chatmsg",name:"Sala",color:"#888",text:j});
         } else if(!players[conn.peer]) return;
         else if(m.t==="chat"){ const p=players[conn.peer], o={t:"chatmsg",name:`${p.name}${p.title?" ["+p.title+"]":""} [Nv ${p.lv||1}]`,color:p.color,text:String(m.text).slice(0,120)}; broadcast(o); handle(o); }         else if(m.t==="stat"){ Object.assign(players[conn.peer],{lv:Math.min(99,+m.lv||1),coins:Math.max(0,+m.coins||0),hv:Math.max(0,+m.hv||0),title:String(m.title||"").slice(0,30)}); }         else if(["plant","harvest","sabotage","bank"].includes(m.t)){ m.from=conn.peer; hostApply(m); }       });
       conn.on("close",()=>{ const p=players[conn.peer]; delete conns[conn.peer]; delete players[conn.peer]; delete book[conn.peer]; pushPlayers(); if(p) addChat("Sala","#888",p.name+" saiu"); });
     });
   }; go(); }; $("joinBtn").onclick=()=>$("joinArea").classList.toggle("hidden"); $("connectBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   const code=$("codeInput").value.trim().toUpperCase(); if(code.length!==4){ toast("Digite o código de 4 letras"); return; }   resetNet(); readName(); role="client"; setStatus("Conectando..."); peer=new Peer();
   peer.on("open",id=>{ myId=id; hostConn=peer.connect("gag-"+code,{reliable:true});
     const to=setTimeout(()=>{ if(!hostConn.open){ setStatus("Não encontrou a sala","bad"); resetNet(); } },8000);
     hostConn.on("open",()=>{ clearTimeout(to); hostConn.send({t:"hello",name:S.name}); setStatus("Conectado à sala "+code,"ok"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; $("joinArea").classList.add("hidden"); });
     hostConn.on("data",m=>{ if(m&&m.t) handle(m); });
     hostConn.on("close",()=>{ toast("Host desconectou"); resetNet(); }); });
   peer.on("error",e=>setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro: "+e.type,"bad")); }; $("leaveBtn").onclick=resetNet; $("copyBtn").onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText($("roomCode").textContent); toast("Código copiado!"); }; function sendChat(){ const t=$("chatInput").value.trim(); if(!t) return; $("chatInput").value="";
   if(role==="client") hostConn.send({t:"chat",text:t}); else { const o={t:"chatmsg",name:`${S.name}${S.activeTitle?" ["+S.activeTitle+"]":""} [Nv ${S.level}]`,color:S.color,text:t}; broadcast(o); handle(o); } } $("chatBtn").onclick=sendChat; $("chatInput").onkeydown=e=>{ if(e.key==="Enter") sendChat(); }; setInterval(()=>{ if(role==="client"&&hostConn&&hostConn.open) hostConn.send({t:"stat",lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""});
   if(role==="host"){ players.host=Object.assign(players.host,{lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""}); pushPlayers(); } },3000);
   $("fsBtn").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(); $("sfxChk").checked=!!S.sfx; $("redChk").checked=!!S.reduce; $("sfxChk").onchange=$("redChk").onchange=updateUI; $("exportBtn").onclick=()=>{ save(); const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.assign({},S,{farm:ownFarm}))],{type:"application/json"})); a.download="grow-a-garden-save.json"; a.click(); }; $("importBtn").onclick=()=>$("importFile").click(); $("importFile").onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
   r.onload=()=>{ try{ const j=JSON.parse(r.result); if(typeof j!=="object"||j===null) throw 0; localStorage.setItem(KEY+"-bak",localStorage.getItem(KEY)||""); localStorage.setItem(KEY,JSON.stringify(Object.assign({},migrate(j),{farm:j.farm}))); location.reload(); }catch(x){ toast("Arquivo de save inválido"); } }; r.readAsText(f); }; $("resetBtn").onclick=()=>{ if(confirm("Apagar TODO o progresso? (um backup fica guardado)")){ const c=localStorage.getItem(KEY); if(c) localStorage.setItem(KEY+"-bak",c); localStorage.removeItem(KEY); localStorage.removeItem(OLD); location.reload(); } }; $("nameInput").value=S.name;
   buildGrid(); renderFarm(); updateHud(); updateUI(); if(!S.tut){ S.tut=1; toast("Bem-vindo! Plante uma semente, colhe quando brilhar ✨ e venda na Mochila."); }

// ===== Grow a Garden 2D v2.1 — continuação dos sistemas =====
// Os dados abaixo são adicionados ao save existente; nenhum progresso antigo é descartado.
(() => {
  const EXTRA_DEFAULTS = {
    pets: [], petEgg: null, equippedPet: null,
    skills: {alchemist:0, tycoon:0, botanist:0}, skillPoints: 0,
    unlockedBiomes: ["garden"], activeBiome: "garden",
    structures: [], structureItems: {irrigator:0, scarecrow:0, flower:0, fountain:0},
    jobs: [], missions: [], missionDay: "", achievements: {}, titles: [], activeTitle: "",
    lastDailySpin: "", roomSeconds: 0, roomRewardsClaimed: 0
  };
  for (const [k,v] of Object.entries(EXTRA_DEFAULTS)) {
    if (S[k] === undefined || S[k] === null) S[k] = Array.isArray(v) ? [...v] : (typeof v === "object" ? {...v} : v);
  }
  S.skills = Object.assign({alchemist:0,tycoon:0,botanist:0}, S.skills || {});
  S.structureItems = Object.assign({irrigator:0,scarecrow:0,flower:0,fountain:0}, S.structureItems || {});
  S.unlockedBiomes = Array.isArray(S.unlockedBiomes) ? S.unlockedBiomes : ["garden"];
  if (!S.unlockedBiomes.includes("garden")) S.unlockedBiomes.unshift("garden");
  S.pets = Array.isArray(S.pets) ? S.pets : [];
  S.structures = Array.isArray(S.structures) ? S.structures : [];
  S.jobs = Array.isArray(S.jobs) ? S.jobs : [];
  S.missions = Array.isArray(S.missions) ? S.missions : [];
  S.achievements = S.achievements || {};
  S.titles = Array.isArray(S.titles) ? S.titles : [];
  S.fertilizer = Math.max(0, Number(S.fertilizer)||0);

  const PETS = [
    {id:"bee",name:"Abelha",emoji:"🐝",rarity:"Comum",weight:45,ability:"Acelera o crescimento em 5% por nível."},
    {id:"dog",name:"Cachorro",emoji:"🐶",rarity:"Comum",weight:30,ability:"Encontra moedas periodicamente."},
    {id:"frog",name:"Sapo",emoji:"🐸",rarity:"Raro",weight:18,ability:"Aumenta a chance de mutação durante a chuva."},
    {id:"owl",name:"Coruja",emoji:"🦉",rarity:"Épico",weight:7,ability:"Concede 20% mais experiência."}
  ];
  const SKILLS = {
    alchemist:{name:"Alquimista",emoji:"🧪",desc:"Aumenta a chance de mutações raras em 1,5% por nível."},
    tycoon:{name:"Magnata",emoji:"💰",desc:"Aumenta o valor de venda em 5% por nível."},
    botanist:{name:"Botânico",emoji:"🌿",desc:"Acelera o crescimento em 4% por nível."}
  };
  const BIOMES = {
    garden:{name:"Horta Principal",emoji:"🌻",level:1,cost:0,desc:"Sua fazenda original, com clima normal."},
    greenhouse:{name:"Estufa",emoji:"🏡",level:15,cost:20000,desc:"Protege as plantações dos efeitos negativos do clima."},
    moon:{name:"Horta Lunar",emoji:"🌙",level:25,cost:100000,desc:"Um bioma espacial com sementes exclusivas."}
  };
  const STRUCTURES = {
    irrigator:{name:"Irrigador",emoji:"💧",cost:1200,desc:"Acelera em 15% as plantas em até duas casas de distância."},
    scarecrow:{name:"Espantalho",emoji:"🪶",cost:1800,desc:"Reduz a frequência de eventos de pragas."},
    flower:{name:"Vaso de flores",emoji:"🌷",cost:500,desc:"Decoração para personalizar a fazenda."},
    fountain:{name:"Fonte",emoji:"⛲",cost:2500,desc:"Decoração para personalizar a fazenda."}
  };
  const GOODS = {
    sauce:{id:"sauce",e:"🥫",n:"Molho de tomate",sell:250},
    jam:{id:"jam",e:"🍯",n:"Geleia de morango",sell:500},
    chocolate:{id:"chocolate",e:"🍫",n:"Chocolate",sell:22000},
    coffeeDrink:{id:"coffeeDrink",e:"☕",n:"Café processado",sell:24000}
  };
  const RECIPES = {
    sauce:{name:"Molho de tomate",emoji:"🥫",inputs:{tomato:5},time:30000,output:"sauce",level:3},
    jam:{name:"Geleia de morango",emoji:"🍯",inputs:{berry:5},time:45000,output:"jam",level:5},
    chocolate:{name:"Chocolate",emoji:"🍫",inputs:{cacao:3},time:90000,output:"chocolate",level:22},
    coffeeDrink:{name:"Café processado",emoji:"☕",inputs:{coffee:5},time:60000,output:"coffeeDrink",level:20}
  };
  const ACHIEVEMENTS = [
    {id:"firstHarvest",name:"Primeira colheita",desc:"Colha sua primeira planta.",title:"Aprendiz da Horta",coins:100,ok:()=>S.stats.harvested>=1},
    {id:"harvest100",name:"Mãos verdes",desc:"Colha 100 plantas.",title:"Mestre Botânico",coins:1000,ok:()=>S.stats.harvested>=100},
    {id:"goldHunter",name:"Caçador de ouro",desc:"Descubra uma planta dourada.",title:"Caçador de Ouro",coins:500,ok:()=>Object.keys(S.disc).some(k=>k.endsWith("|gold"))},
    {id:"millionaire",name:"Milionário",desc:"Tenha 100.000 moedas ao mesmo tempo.",title:"Milionário",coins:2500,ok:()=>S.coins>=100000},
    {id:"petOwner",name:"Melhor amigo",desc:"Choque seu primeiro pet.",title:"Amigo dos Animais",coins:500,ok:()=>S.pets.length>=1},
    {id:"orderPro",name:"Cliente satisfeito",desc:"Complete 10 encomendas.",title:"Fornecedor Oficial",coins:1500,ok:()=>S.stats.orders>=10},
    {id:"moonExplorer",name:"Além da Terra",desc:"Desbloqueie a Horta Lunar.",title:"Explorador Lunar",coins:3000,ok:()=>S.unlockedBiomes.includes("moon")}
  ];
  let placingStructure = null;
  let fertilizerMode = false;
  let worldEvent = null;
  let nextWorldEvent = Date.now() + 45000 + Math.random()*30000;
  let lastDogCoin = Date.now() + 60000;
  let roomChallenge = null;
  let nextRoomChallenge = Date.now() + 300000;
  let communityBank = 0;
  const slowUntil = {};

  function dayKey(){ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
  function activePet(){ return S.pets.find(p=>p.id===S.equippedPet) || null; }
  function petLevel(id){ const p=activePet(); return p&&p.kind===id ? Math.max(1,p.level||1) : 0; }
  function hasStructure(type,index){ return S.structures.some(o=>o.type===type && (index===undefined || (o.y*F.w+o.x)===index)); }
  function structureNear(type,index,radius=1){
    const x=index%F.w,y=Math.floor(index/F.w);
    return S.structures.some(o=>o.type===type && Math.abs(o.x-x)+Math.abs(o.y-y)<=radius);
  }
  function progressMission(type,amount=1){
    let changed=false;
    for(const m of S.missions){ if(m.type===type&&!m.claimed){ m.progress=Math.min(m.target,(m.progress||0)+amount); changed=true; } }
    if(changed && tab==="missions") renderMissions();
  }
  function ensureMissions(){
    const today=dayKey();
    if(S.missionDay===today && S.missions.length) return;
    S.missionDay=today;
    S.missions=[
      {id:"dailyHarvest",type:"harvest",name:"Colheita do dia",desc:"Colha 25 plantas.",target:25,progress:0,reward:500,xp:40,claimed:false},
      {id:"dailySell",type:"sell",name:"Feira movimentada",desc:"Venda 20 produtos.",target:20,progress:0,reward:700,xp:55,claimed:false},
      {id:"dailyOrder",type:"order",name:"Cliente fiel",desc:"Complete 2 encomendas.",target:2,progress:0,reward:900,xp:70,claimed:false},
      {id:"dailyPlant",type:"plant",name:"Novas sementes",desc:"Plante 15 sementes.",target:15,progress:0,reward:400,xp:35,claimed:false}
    ];
  }
  ensureMissions();

  // A experiência do pet Coruja e os pontos de habilidade são integrados ao XP atual.
  const addXpBase = addXp;
  addXp = function(n){
    const before=S.level, owl=petLevel("owl")>0;
    addXpBase(Math.max(0,Math.round(n*(owl?1.2:1))));
    const gained=S.level-before;
    if(gained>0){ S.skillPoints=(S.skillPoints||0)+gained; toast(`🌟 Você recebeu ${gained} ponto(s) de habilidade!`); }
    checkAchievements();
  };
  const growMultBase = growMult;
  growMult = function(i){
    let mult=growMultBase(i);
    const bee=petLevel("bee"),bot=(S.skills.botanist||0);
    if(bee) mult*=1+Math.min(.25,bee*.05);
    if(bot) mult*=1+bot*.04;
    if(structureNear("irrigator",i,2)) mult*=1.15;
    const owner=F.t[i]&&F.t[i].owner;
    if(owner&&slowUntil[owner]>Date.now()) mult*=.5;
    if(S.activeBiome==="greenhouse" && wk==="rain") mult/=2; // estufa não recebe o bônus climático normal
    return Math.max(.25,Math.min(GROW_CAP,mult));
  };
  const rollMutBase = rollMut;
  rollMut = function(i){
    let m=rollMutBase(i);
    const frog=petLevel("frog"),alchemy=S.skills.alchemist||0;
    let extra=Math.min(.15,alchemy*.015+(frog&&wk==="rain"?.03*frog:0));
    if(m==="normal"&&Math.random()<extra) m=(wk==="rainbow"?"rainbow":"gold");
    return m;
  };

  function checkAchievements(){
    for(const a of ACHIEVEMENTS){
      if(!S.achievements[a.id] && a.ok()){
        S.achievements[a.id]=true; S.coins+=a.coins;
        if(!S.titles.includes(a.title)) S.titles.push(a.title);
        toast(`🏆 Conquista: ${a.name}! +💰${money(a.coins)} · Título: ${a.title}`);
        beep(1000,.22,"triangle");
      }
    }
  }
  const handleBase = handle;
  handle = function(m){
    if(m.t==="challengeState"){ roomChallenge=m.challenge; renderMPExtra(); return; }
    if(m.t==="challengeReward"){ S.coins+=m.coins||0; addXp(m.xp||0); toast(`🏆 Desafio concluído! +💰${money(m.coins||0)}`); updateUI(); save(); return; }
    if(m.t==="challengeEnd"){ roomChallenge=null; renderMPExtra(); toast(m.message||"Desafio encerrado."); return; }
    if(m.t==="bankState"){ communityBank=m.amount||0; renderMPExtra(); return; }
    if(m.t==="bankReward"){ S.coins+=m.coins||0; toast(`🏗️ Projeto comunitário concluído! +💰${money(m.coins||0)}`); updateUI(); save(); return; }
    if(m.t==="sabotageEffect"){ toast(m.text||"Uma travessura atingiu sua fazenda!"); return; }
    handleBase(m);
    if(m.t==="got"){
      progressMission("harvest",1);
      if(m.mut!=="normal") progressMission("mutation",1);
      const pet=activePet(); if(pet){ pet.xp=(pet.xp||0)+5; if(pet.xp>=100){ pet.xp-=100; pet.level=Math.min(5,(pet.level||1)+1); toast(`${PETS.find(p=>p.id===pet.kind)?.emoji||"🐾"} ${pet.name} subiu para o nível ${pet.level}!`); } }
      checkAchievements();
    }
  };
  const sellKeysBase = sellKeys;
  sellKeys = function(keys){
    const before=S.stats.sold; sellKeysBase(keys);
    const sold=S.stats.sold-before; if(sold>0){ progressMission("sell",sold); checkAchievements(); }
  };
  const deliverBase = deliver;
  deliver = function(id){ const before=S.stats.orders; deliverBase(id); if(S.stats.orders>before){ progressMission("order",1); checkAchievements(); } };
  const buySeedBase = buySeed;
  buySeed = function(c,n){
    const crop=CROPS[c];
    if(crop&&crop.biome&&(!S.unlockedBiomes.includes(crop.biome)||S.activeBiome!==crop.biome)){ toast("Essa semente só pode ser comprada na Horta Lunar desbloqueada e selecionada."); return; }
    buySeedBase(c,n);
  };
  const clickTileBase = clickTile;
  clickTile = function(i){
    if(fertilizerMode){
      if(role==="client"){toast("Use fertilizante na fazenda do host ou jogue sozinho.");fertilizerMode=false;return;}
      const tile=F.t[i]; if(!tile||!tile.crop||tile.stage>=3){toast("Escolha uma planta que ainda esteja crescendo.");return;}
      if(S.fertilizer<1){toast("Você não tem fertilizantes.");fertilizerMode=false;updateUI();return;}
      S.fertilizer--; tile.prog=tile.grow; tile.stage=3; tile.rdy=Date.now(); fertilizerMode=false; renderFarm(); broadcastFarm(); toast("🧪 Planta fertilizada e pronta para colher!"); updateUI(); save(); return;
    }
    if(placingStructure){
      if(role==="client"){ toast("Estruturas só podem ser colocadas na fazenda do host."); placingStructure=null; return; }
      if(F.t[i]&&F.t[i].crop){ toast("Escolha um canteiro vazio."); return; }
      if(S.structures.some(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w))){ toast("Já existe uma estrutura nesse local."); return; }
      S.structures.push({type:placingStructure,x:i%F.w,y:Math.floor(i/F.w)});
      toast(`${STRUCTURES[placingStructure].name} colocado!`); placingStructure=null; renderFarm(); updateUI(); save(); return;
    }
    const before=S.stats.planted;
    if(F.t[i]&&F.t[i].crop===null&&sel&&CROPS[sel]?.biome&&S.activeBiome!==CROPS[sel].biome){ toast("Essa planta só cresce na Horta Lunar."); return; }
    clickTileBase(i);
    if(S.stats.planted>before){ progressMission("plant",1); }
  };
  const renderTileBase = renderTile;
  renderTile = function(i){
    renderTileBase(i);
    const tile=tiles[i]; if(!tile) return;
    const st=S.structures.find(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w));
    if(st){ const icon=document.createElement("span"); icon.className="structure-mark"; icon.textContent=STRUCTURES[st.type]?.emoji||"🏡"; tile.appendChild(icon); }
  };
  const updateUIBase = updateUI;
  updateUI = function(){
    const current=tab;
    const extras=["pets","skills","biomes","workshop","missions"];
    if(extras.includes(tab)) tab="shop";
    updateUIBase();
    tab=current;
    if(current==="pets") renderPets();
    else if(current==="skills") renderSkills();
    else if(current==="biomes") renderBiomes();
    else if(current==="workshop") renderWorkshop();
    else if(current==="missions") renderMissions();
    if(current==="mp") renderMPExtra();
    const pet=activePet(), buddy=$("petBuddy"); if(buddy){buddy.textContent=pet?(PETS.find(p=>p.id===pet.kind)?.emoji||"🐾"):"";buddy.classList.toggle("hidden",!pet);buddy.title=pet?`${pet.name} · nível ${pet.level||1}`:"";}
  };

  function buyEgg(tier){
    if(S.petEgg){ toast("Você já tem um ovo incubando."); return; }
    const cost=tier==="rare"?2500:500;
    if(S.coins<cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=cost; S.petEgg={tier,hatchAt:Date.now()+(tier==="rare"?60000:30000)};
    toast("🥚 Ovo colocado na incubadora! Volte quando estiver pronto."); beep(500); updateUI(); save();
  }
  function hatchEgg(){
    if(!S.petEgg||Date.now()<S.petEgg.hatchAt) return;
    const pool=PETS.map(p=>[p.id,p.weight*(S.petEgg.tier==="rare"?(p.id==="owl"?4:1):1)]);
    const kind=wpick(pool), def=PETS.find(p=>p.id===kind);
    const pet={id:`pet-${Date.now()}-${Math.floor(Math.random()*9999)}`,kind,name:def.name,level:1,xp:0};
    S.pets.push(pet); S.petEgg=null;
    if(!S.equippedPet) S.equippedPet=pet.id;
    toast(`${def.emoji} Seu ovo chocou: ${def.name}!`); beep(1100,.35,"triangle"); checkAchievements(); updateUI(); save();
  }
  function equipPet(id){
    if(S.equippedPet===id){ S.equippedPet=null; toast("Pet desequipado."); }
    else if(S.pets.some(p=>p.id===id)){ S.equippedPet=id; toast(`${S.pets.find(p=>p.id===id).name} equipado!`); }
    updateUI(); save();
  }
  function renderPets(){
    const egg=S.petEgg?`<div class="item"><span>🥚 Ovo ${S.petEgg.tier==="rare"?"raro":"comum"}<br><small>${Math.max(0,Math.ceil((S.petEgg.hatchAt-Date.now())/1000))}s para chocar</small></span><b>Incubando</b></div>`:"";
    const list=S.pets.map(p=>{ const d=PETS.find(x=>x.id===p.kind); return `<div class="item"><span>${d.emoji} <b>${esc(p.name)}</b> · Nv ${p.level||1}<br><small>${d.ability} · XP ${p.xp||0}/100</small></span><button class="small" data-a="petEquip" data-id="${p.id}">${S.equippedPet===p.id?"Desequipar":"Equipar"}</button></div>`; }).join("");
    $("tab-pets").innerHTML=`<h3>🐾 Pets ajudantes</h3><p class="hint">Equipe um pet por vez. Pets ganham experiência quando você colhe.</p><div class="item"><span>🥚 Ovo comum<br><small>Abelha, cachorro, sapo ou coruja.</small></span><button class="small" data-a="egg" data-tier="common" ${S.petEgg||S.coins<500?"disabled":""}>Comprar · 💰500</button></div><div class="item"><span>🥚 Ovo raro<br><small>Maior chance de encontrar uma coruja.</small></span><button class="small" data-a="egg" data-tier="rare" ${S.petEgg||S.coins<2500?"disabled":""}>Comprar · 💰2.500</button></div>${egg}<h3>Seus pets (${S.pets.length})</h3>${list||"<p>Você ainda não tem pets.</p>"}`;
  }
  function upgradeSkill(k){
    if(!SKILLS[k]||S.skillPoints<1||S.skills[k]>=5){ toast("Pontos insuficientes ou habilidade no máximo."); return; }
    S.skills[k]++; S.skillPoints--; toast(`${SKILLS[k].name} melhorado para o nível ${S.skills[k]}!`); beep(700); updateUI(); save();
  }
  function resetSkills(){
    const spent=Object.values(S.skills).reduce((a,b)=>a+b,0), cost=spent*1000;
    if(!spent){ toast("Você ainda não gastou pontos."); return; }
    if(S.coins<cost){ toast(`Redefinir custa 💰${money(cost)}.`); return; }
    if(!confirm(`Redefinir habilidades por 💰${money(cost)}?`)) return;
    S.coins-=cost; S.skillPoints+=spent; S.skills={alchemist:0,tycoon:0,botanist:0}; updateUI(); save();
  }
  function renderSkills(){
    $("tab-skills").innerHTML=`<h3>🌳 Árvore de habilidades</h3><p>⭐ Pontos disponíveis: <b>${S.skillPoints}</b></p>`+Object.entries(SKILLS).map(([k,v])=>`<div class="item"><span>${v.emoji} <b>${v.name}</b> · Nv ${S.skills[k]}/5<br><small>${v.desc}</small></span><button class="small" data-a="skill" data-k="${k}" ${S.skillPoints<1||S.skills[k]>=5?"disabled":""}>Melhorar</button></div>`).join("")+`<p class="hint">Cada nível do jogador concede 1 ponto. A redefinição custa 1.000 moedas por ponto já gasto.</p><button class="small danger" data-a="resetSkills">Redefinir habilidades</button>`;
  }
  function unlockBiome(id){
    const b=BIOMES[id]; if(!b)return;
    if(S.unlockedBiomes.includes(id)){ S.activeBiome=id; document.body.classList.toggle("biome-lunar",id==="moon"); document.body.classList.toggle("biome-greenhouse",id==="greenhouse"); toast(`${b.name} selecionada!`); updateUI(); save(); return; }
    if(S.level<b.level){ toast(`Requer nível ${b.level}.`); return; }
    if(S.coins<b.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=b.cost; S.unlockedBiomes.push(id); S.activeBiome=id;
    document.body.classList.toggle("biome-lunar",id==="moon"); document.body.classList.toggle("biome-greenhouse",id==="greenhouse");
    toast(`${b.emoji} ${b.name} desbloqueada!`); checkAchievements(); updateUI(); save();
  }
  function renderBiomes(){
    $("tab-biomes").innerHTML=`<h3>🗺️ Biomas</h3><p class="hint">Cada bioma compartilha o progresso do jogador, mas tem vantagens e sementes próprias.</p>`+Object.entries(BIOMES).map(([id,b])=>{
      const unlocked=S.unlockedBiomes.includes(id), active=S.activeBiome===id;
      return `<div class="item"><span>${b.emoji} <b>${b.name}</b>${active?" · ATIVO":""}<br><small>${b.desc}<br>Nível ${b.level} · ${unlocked?"Desbloqueado":"💰"+money(b.cost)}</small></span><button class="small" data-a="biome" data-id="${id}" ${!unlocked&&(S.level<b.level||S.coins<b.cost)?"disabled":""}>${active?"Selecionado":unlocked?"Visitar":"Desbloquear"}</button></div>`;
    }).join("")+`<h3>🌙 Sementes lunares</h3><p>Flor da Lua, Fruta Estelar e Abóbora Cósmica são exclusivas da Horta Lunar e exigem nível 25 ou superior.</p>`;
  }
  function buyStructure(type){
    const d=STRUCTURES[type]; if(!d)return;
    if(S.coins<d.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=d.cost; S.structureItems[type]=(S.structureItems[type]||0)+1;
    toast(`${d.name} comprado! Escolha um canteiro vazio para posicionar.`); placingStructure=type; updateUI(); save();
  }
  function placeStructure(type){ if((S.structureItems[type]||0)<1){toast("Você não possui esse item.");return;} placingStructure=type; toast(`Clique em um canteiro vazio para colocar ${STRUCTURES[type].name}.`); }
  function hasItems(c,q){ return have(c)>=q; }
  function consumeItems(c,q){
    const keys=Object.keys(S.items).filter(k=>parseKey(k).c===c).sort((a,b)=>unitValue(a)-unitValue(b));
    let left=q;
    for(const k of keys){ const take=Math.min(left,S.items[k]); S.items[k]-=take; left-=take; if(S.items[k]<=0) delete S.items[k]; if(!left) break; }
    return left===0;
  }
  function startRecipe(id){
    const r=RECIPES[id]; if(!r||S.level<r.level){ toast(`Receita requer nível ${r?.level||1}.`); return; }
    if(!Object.entries(r.inputs).every(([c,q])=>hasItems(c,q))){ toast("Você não possui os ingredientes necessários."); return; }
    Object.entries(r.inputs).forEach(([c,q])=>consumeItems(c,q));
    S.jobs.push({id:`job-${Date.now()}-${Math.random()}`,recipe:id,ends:Date.now()+r.time});
    toast(`${r.name} começou a ser produzido!`); beep(500); updateUI(); save();
  }
  function finishJobs(){
    const now=Date.now(), done=S.jobs.filter(j=>j.ends<=now); if(!done.length)return;
    S.jobs=S.jobs.filter(j=>j.ends>now);
    for(const j of done){ const r=RECIPES[j.recipe]; addItem(r.output,"normal",1); toast(`✅ Produção concluída: ${r.name}!`); }
    updateUI(); save();
  }
  const unitValueBase=unitValue;
  unitValue=function(k){
    const {c,m,x}=parseKey(k); if(GOODS[c]) return GOODS[c].sell*MUT[m].x*x*sellMul();
    return unitValueBase(k);
  };
  // A mochila aceita tanto culturas quanto produtos processados.
  renderBag=function(){
    const ks=Object.keys(S.items).sort((a,b)=>unitValue(b)-unitValue(a));
    $("tab-bag").innerHTML=`<h3>🎒 Colheita (${invTotal()})</h3>`+(ks.map(k=>{ const {c,m,x}=parseKey(k), cr=CROPS[c]||GOODS[c]; if(!cr)return "";
      return `<div class="item"><span>${cr.e}${MUT[m].i} ${cr.n}${m!=="normal"?" "+MUT[m].n:""} x${S.items[k]}<br><small>bônus ${x.toFixed(2)}x · 💰${money(unitValue(k))} cada</small></span><button class="small" data-a="sell" data-k="${k}">Vender</button></div>`; }).join("")||"<p>Vazia.</p>")+`<h3>🌰 Sementes</h3>`+(Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]).map(c=>`${CROPS[c].e} x${S.seeds[c]}`).join(" &nbsp; ")||"Nenhuma");
  };
  function renderWorkshop(){
    const structures=Object.entries(STRUCTURES).map(([k,d])=>`<div class="item"><span>${d.emoji} <b>${d.name}</b> · ${d.desc}<br><small>Em estoque: ${S.structureItems[k]||0} · 💰${money(d.cost)}</small></span><span class="btns"><button class="small" data-a="structureBuy" data-k="${k}" ${S.coins<d.cost?"disabled":""}>Comprar</button><button class="small" data-a="structurePlace" data-k="${k}" ${(S.structureItems[k]||0)<1?"disabled":""}>Colocar</button></span></div>`).join("");
    const recipes=Object.entries(RECIPES).map(([k,r])=>`<div class="item"><span>${r.emoji} <b>${r.name}</b><br><small>${Object.entries(r.inputs).map(([c,q])=>`${CROPS[c].e} x${q}`).join(" + ")} · ${Math.ceil(r.time/1000)}s · requer nv ${r.level}</small></span><button class="small" data-a="recipe" data-k="${k}" ${S.level<r.level||!Object.entries(r.inputs).every(([c,q])=>hasItems(c,q))?"disabled":""}>Produzir</button></div>`).join("");
    const jobs=S.jobs.map(j=>`<div class="item"><span>${RECIPES[j.recipe].emoji} ${RECIPES[j.recipe].name}<br><small>${Math.max(0,Math.ceil((j.ends-Date.now())/1000))}s restantes</small></span><b>Em produção</b></div>`).join("");
    $("tab-workshop").innerHTML=`<h3>🏭 Oficina e estruturas</h3><p class="hint">Compre uma estrutura e clique em "Colocar". Depois escolha um canteiro vazio na fazenda.</p><div class="item"><span>🧪 Fertilizantes: ${S.fertilizer}<br><small>Deixa uma planta em crescimento pronta para colher.</small></span><button class="small" data-a="fertilizerMode" ${S.fertilizer<1?"disabled":""}>Usar fertilizante</button></div>${structures}<h3>⚙️ Máquinas de produção</h3><p class="hint">Transforme colheitas em produtos de maior valor.</p>${recipes}<h3>⏳ Produções ativas</h3>${jobs||"<p>Nenhuma produção em andamento.</p>"}`;
  }
  function claimMission(id){
    const m=S.missions.find(x=>x.id===id); if(!m||m.claimed||m.progress<m.target)return;
    m.claimed=true; S.coins+=m.reward; addXp(m.xp); toast(`Missão concluída! +💰${money(m.reward)} +${m.xp} XP`); beep(900,.2); updateUI(); save();
  }
  function spinDaily(){
    if(S.lastDailySpin===dayKey()){ toast("Você já girou a roleta hoje. Volte amanhã!"); return; }
    const rewards=[ ["coins",500,35],["coins",1200,25],["coins",3000,12],["xp",250,15],["fertilizer",1,8],["seed",1,4],["rareSeed",1,1] ];
    const r=wpick(rewards.map(x=>[x,x[2]])); S.lastDailySpin=dayKey();
    if(r[0]==="coins") S.coins+=r[1];
    else if(r[0]==="xp") addXp(r[1]);
    else if(r[0]==="fertilizer") S.fertilizer=(S.fertilizer||0)+1;
    else if(r[0]==="seed"){ const c=rnd(Object.values(CROPS).filter(c=>c.seed>0&&c.r!=="special"&&c.lv<=S.level)); S.seeds[c.id]=(S.seeds[c.id]||0)+1; }
    else if(r[0]==="rareSeed"){ const eligible=Object.values(CROPS).filter(c=>c.r==="legendary"&&c.seed>0&&c.lv<=S.level); const pool=eligible.length?eligible:Object.values(CROPS).filter(c=>c.r==="epic"&&c.seed>0&&c.lv<=S.level); const c=pool.length?rnd(pool):null; if(c) S.seeds[c.id]=(S.seeds[c.id]||0)+1; }
    const labels={coins:`💰${money(r[1])}`,xp:`⭐${r[1]} XP`,fertilizer:"🧪 Fertilizante",seed:"🌱 Semente aleatória",rareSeed:"✨ Semente lendária"};
    toast(`🎡 Roleta diária: ${labels[r[0]]}!`); beep(1100,.35,"triangle"); updateUI(); save();
  }
  function selectTitle(title){
    if(title!==""&&!S.titles.includes(title)){ toast("Você ainda não desbloqueou esse título."); return; }
    S.activeTitle=title; toast(title?`Título equipado: ${title}`:"Título removido."); updateUI(); save();
  }
  function renderMissions(){
    const missionHtml=S.missions.map(m=>`<div class="item"><span><b>${esc(m.name)}</b><br><small>${esc(m.desc)} · ${m.progress}/${m.target}<br>Recompensa: 💰${money(m.reward)} + ${m.xp} XP</small><span class="prog"><i style="width:${Math.min(100,m.progress/m.target*100)}%"></i></span></span><button class="small" data-a="missionClaim" data-id="${m.id}" ${m.claimed||m.progress<m.target?"disabled":""}>${m.claimed?"Resgatada":"Resgatar"}</button></div>`).join("");
    const ach=ACHIEVEMENTS.map(a=>`<div class="item"><span><b>${S.achievements[a.id]?"🏆":"🔒"} ${a.name}</b><br><small>${a.desc}${S.achievements[a.id]?" · Título: "+a.title:""}</small></span><b>${S.achievements[a.id]?"Concluída":"Pendente"}</b></div>`).join("");
    const titleOptions=["",...S.titles].map(t=>`<option value="${esc(t)}" ${S.activeTitle===t?"selected":""}>${t?"["+esc(t)+"]":"Sem título"}</option>`).join("");
    $("tab-missions").innerHTML=`<h3>📋 Missões diárias</h3><p class="hint">As missões são renovadas diariamente.</p>${missionHtml}<h3>🎡 Roleta diária</h3><div class="item"><span>Gire uma vez por dia e ganhe moedas, XP, fertilizantes ou sementes.</span><button class="small" data-a="spin" ${S.lastDailySpin===dayKey()?"disabled":""}>${S.lastDailySpin===dayKey()?"Volte amanhã":"Girar grátis"}</button></div><h3>🏆 Conquistas</h3>${ach}<h3>🏷️ Título no chat</h3><div class="item"><span>Escolha um título já desbloqueado.</span><span class="btns"><select id="titleSelect">${titleOptions}</select><button class="small" data-a="titleApply">Aplicar</button></span></div>`;
    const select=$("titleSelect"); if(select) select.value=S.activeTitle||"";
  }
  function renderMPExtra(){
    const el=$("mpExtra"); if(!el)return;
    const challenge=roomChallenge;
    let ch="<p class='hint'>Os desafios de sala aparecem a cada 5 minutos quando há mais de um jogador conectado.</p>";
    if(challenge){
      const remaining=Math.max(0,Math.ceil((challenge.ends-Date.now())/1000));
      if(challenge.mode==="coop") ch=`<div class="item"><span>🤝 <b>${esc(challenge.name)}</b><br><small>Progresso coletivo: ${challenge.total}/${challenge.target} · ${remaining}s</small></span><b>💰${money(challenge.reward)}</b></div>`;
      else ch=`<div class="item"><span>🏁 <b>${esc(challenge.name)}</b><br><small>${challenge.crop?CROPS[challenge.crop].e+" ":""}Sua pontuação: ${(challenge.progress||{})[myId]||0}/${challenge.target} · ${remaining}s</small></span><b>💰${money(challenge.reward)}</b></div>`;
    }
    const others=Object.entries(players).filter(([id])=>id!==myId).map(([id,p])=>`<div class="item"><span>${esc(p.name)}</span><button class="small danger" data-a="sabotage" data-target="${id}" ${S.coins<250?"disabled":""}>🌀 Travessura · 250</button></div>`).join("");
    el.innerHTML=`<h3>🎯 Desafios da sala</h3>${ch}<h3>🌀 Loja de travessuras</h3><p class="hint">Atrase a horta de um amigo por 10 segundos. Custa 250 moedas.</p>${others||"<p class='hint'>Entre com um amigo para liberar as travessuras.</p>"}<h3>🏦 Banco comunitário</h3><div class="item"><span>Meta coletiva: 💰10.000<br><small>Saldo da sala: 💰${money(communityBank)}</small></span><span class="btns"><button class="small" data-a="contribute" data-value="100">+100</button><button class="small" data-a="contribute" data-value="500">+500</button></span></div><p class="hint">A contribuição é voluntária. Ao atingir a meta, os participantes conectados recebem uma recompensa.</p><p class="hint">Tempo nesta sala: ${Math.floor(S.roomSeconds/60)} min · Recompensas recebidas: ${S.roomRewardsClaimed}</p>`;
  }
  function startRoomChallenge(){
    const coop=Math.random()<.5;
    roomChallenge=coop?{mode:"coop",name:"Colheita comunitária",total:0,target:35,reward:1500,ends:Date.now()+60000}:{mode:"race",name:"Corrida da cenoura",crop:"carrot",progress:{},target:12,reward:2500,ends:Date.now()+60000};
    broadcast({t:"challengeState",challenge:roomChallenge}); renderMPExtra();
    addChat("Sala","#888",`Novo desafio: ${roomChallenge.name}!`);
  }
  function finishChallenge(message){ roomChallenge=null; broadcast({t:"challengeEnd",message}); renderMPExtra(); }
  function winChallenge(id){
    if(!roomChallenge)return;
    const reward=roomChallenge.reward, xp=100;
    if(id==="host"){ S.coins+=reward; addXp(xp); }
    else if(conns[id]&&conns[id].open) conns[id].send({t:"challengeReward",coins:reward,xp});
    finishChallenge(`${players[id]?.name||"Jogador"} venceu o desafio!`);
  }
  const hostApplyBase=hostApply;
  hostApply=function(m){
    if(m.t==="sabotage"){
      const target=String(m.target||"");
      if(players[target]&&target!==m.from){ slowUntil[target]=Date.now()+10000; if(conns[target]&&conns[target].open) conns[target].send({t:"sabotageEffect",text:"🌧️ Uma nuvem de chuva ácida atrasou sua horta por 10 segundos!"}); if(target==="host") toast("🌧️ Sua horta foi atrasada por 10 segundos!"); broadcast({t:"chatmsg",name:"Sala",color:"#888",text:`Uma travessura atingiu ${players[target].name}!`}); }
      return;
    }
    if(m.t==="bank"){
      const amount=Math.max(0,Math.min(500,+m.amount||0)); communityBank+=amount; broadcast({t:"bankState",amount:communityBank});
      if(communityBank>=10000){ communityBank=0; S.coins+=500; for(const [id,c] of Object.entries(conns)){ if(c.open)c.send({t:"bankReward",coins:500}); } broadcast({t:"bankState",amount:communityBank}); toast("🏗️ Meta comunitária concluída! Você recebeu 500 moedas."); }
      return;
    }
    const crop=(m.t==="harvest"&&F.t[m.i|0])?F.t[m.i|0].crop:null;
    hostApplyBase(m);
    if(m.t==="harvest"&&crop&&roomChallenge){
      if(roomChallenge.mode==="coop"){
        roomChallenge.total++;
        if(roomChallenge.total>=roomChallenge.target){
          S.coins+=roomChallenge.reward; addXp(100);
          for(const [id,c] of Object.entries(conns)){if(c.open)c.send({t:"challengeReward",coins:roomChallenge.reward,xp:100});}
          finishChallenge("A sala venceu o desafio cooperativo! Todos receberam a recompensa.");
        } else broadcast({t:"challengeState",challenge:roomChallenge});
      } else if(crop===roomChallenge.crop){
        roomChallenge.progress[m.from]=(roomChallenge.progress[m.from]||0)+1;
        if(roomChallenge.progress[m.from]>=roomChallenge.target) winChallenge(m.from);
        else broadcast({t:"challengeState",challenge:roomChallenge});
      }
    }
  };

  // Ações adicionais conectam as novas abas aos sistemas de jogo.
  actions.egg=d=>buyEgg(d.tier);
  actions.petEquip=d=>equipPet(d.id);
  actions.skill=d=>upgradeSkill(d.k);
  actions.resetSkills=resetSkills;
  actions.biome=d=>unlockBiome(d.id);
  actions.structureBuy=d=>buyStructure(d.k);
  actions.structurePlace=d=>placeStructure(d.k);
  actions.recipe=d=>startRecipe(d.k);
  actions.fertilizerMode=()=>{ if(S.fertilizer<1){toast("Você não tem fertilizantes.");return;} if(role==="client"){toast("Fertilizante só pode ser usado na fazenda do host ou sozinho.");return;} fertilizerMode=true; toast("Clique em uma planta em crescimento para aplicar o fertilizante."); };
  actions.missionClaim=d=>claimMission(d.id);
  actions.spin=spinDaily;
  actions.titleApply=()=>selectTitle($("titleSelect")?.value||"");
  actions.sabotage=d=>{
    if(S.coins<250){toast("Moedas insuficientes!");return;}
    if(role==="solo"){toast("Entre em uma sala multiplayer para usar travessuras.");return;}
    S.coins-=250;
    const m={t:"sabotage",target:d.target,from:myId};
    if(role==="client"&&hostConn&&hostConn.open) hostConn.send(m); else hostApply(m);
    toast("Travessura enviada!"); updateUI(); save();
  };
  actions.contribute=d=>{
    const amount=Math.max(0,Math.min(500,+d.value||0));
    if(S.coins<amount){toast("Moedas insuficientes!");return;}
    if(role==="solo"){toast("Entre em uma sala para contribuir com o banco.");return;}
    S.coins-=amount;
    const m={t:"bank",amount,from:myId};
    if(role==="client"&&hostConn&&hostConn.open) hostConn.send(m); else hostApply(m);
    updateUI(); save();
  };

  // Eventos de clique aparecem sobre a fazenda e desaparecem após alguns segundos.
  const eventButton=$("randomEvent");
  function spawnWorldEvent(){
    if(!eventButton||worldEvent||document.hidden)return;
    if(hasStructure("scarecrow")&&Math.random()<.65){nextWorldEvent=Date.now()+45000+Math.random()*45000;return;}
    const kind=rnd(["mole","rabbit","balloon"]);
    const labels={mole:"🐹 Toupeira! Clique para pegar!",rabbit:"🐰 Coelho! Clique rápido!",balloon:"🎈 Balão misterioso!"};
    worldEvent={kind,ends:Date.now()+9000};
    eventButton.textContent=labels[kind]; eventButton.classList.remove("hidden");
    eventButton.style.left=(12+Math.random()*60)+"%"; eventButton.style.top=(20+Math.random()*45)+"%";
    setTimeout(()=>{ if(worldEvent&&Date.now()>=worldEvent.ends){worldEvent=null;eventButton.classList.add("hidden");}},9100);
  }
  eventButton?.addEventListener("click",()=>{
    if(!worldEvent||Date.now()>worldEvent.ends)return;
    const kind=worldEvent.kind; worldEvent=null; eventButton.classList.add("hidden");
    const reward=Math.round((kind==="balloon"?250:kind==="rabbit"?120:180)+Math.random()*250);
    S.coins+=reward; addXp(kind==="balloon"?25:12);
    if(Math.random()<.12){ const c=rnd(Object.values(CROPS).filter(x=>x.r==="rare"||x.r==="epic")); S.seeds[c.id]=(S.seeds[c.id]||0)+1; toast(`🎁 Evento concluído! +💰${money(reward)} e uma semente ${c.n}!`); }
    else if(Math.random()<.18){ S.fertilizer=(S.fertilizer||0)+1; toast(`🎁 Evento concluído! +💰${money(reward)} e um fertilizante!`); }
    else toast(`🎉 Boa! Você capturou o evento e ganhou 💰${money(reward)}!`);
    beep(1000,.2,"triangle"); updateUI(); save();
  });

  // Tarefas periódicas: incubação, produção, cachorro, eventos e recompensas de sala.
  setInterval(()=>{
    hatchEgg(); finishJobs();
    const dog=petLevel("dog");
    if(dog&&Date.now()>=lastDogCoin){
      lastDogCoin=Date.now()+90000; const found=Math.round((15+Math.random()*25)*dog); S.coins+=found;
      toast(`🐶 Seu cachorro desenterrou 💰${money(found)}!`); floatText("+"+money(found),$("coins"),"#ffd54a"); updateUI(); save();
    }
    if(Date.now()>=nextWorldEvent&&!worldEvent){ spawnWorldEvent(); nextWorldEvent=Date.now()+55000+Math.random()*60000; }
  },1000);
  setInterval(()=>{
    if(role!=="solo"&&!document.hidden){
      S.roomSeconds=(S.roomSeconds||0)+1;
      const due=Math.floor(S.roomSeconds/600);
      if(due>(S.roomRewardsClaimed||0)){
        S.roomRewardsClaimed=due; const prize=300+Math.floor(Math.random()*300); S.coins+=prize;
        toast(`⏱️ Bônus de sala por 10 minutos: +💰${money(prize)}!`); addXp(30); updateUI(); save();
      }
    }
    if(role==="host"&&Object.keys(players).length>1){
      if(roomChallenge&&Date.now()>=roomChallenge.ends) finishChallenge("O tempo do desafio acabou.");
      if(!roomChallenge&&Date.now()>=nextRoomChallenge){startRoomChallenge();nextRoomChallenge=Date.now()+300000;}
    }
  },1000);

  // Integração visual dos biomas e informações dos novos sistemas.
  document.body.classList.toggle("biome-lunar",S.activeBiome==="moon");
  document.body.classList.toggle("biome-greenhouse",S.activeBiome==="greenhouse");

  const renderPlayersBase=renderPlayers;
  renderPlayers=function(){
    const list=Object.entries(players), rich=Math.max(...list.map(([,p])=>p.coins||0));
    $("players").innerHTML=list.map(([,p])=>`<li style="--c:${p.color}">${(p.coins||0)>=rich&&list.length>1?"👑 ":""}${esc(p.name)} ${p.title?`[${esc(p.title)}]`:""} · Nv ${p.lv||1} · 💰${money(p.coins||0)} · 🧺${p.hv||0}</li>`).join("");
  };
  // A cada três segundos, atualiza também o título escolhido no placar.
  ensureMissions(); checkAchievements(); updateUI(); renderFarm();
})();
