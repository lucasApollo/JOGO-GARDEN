"use strict";
  const $ = id => document.getElementById(id); const VER = 7, KEY = "gag-save-v" + VER, OLD = "gag-save"; const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); const rnd = a => a[Math.floor(Math.random()*a.length)];
   const COLORS = ["#e74c3c","#3498db","#f1c40f","#9b59b6","#e67e22"]; const RAR = {common:["Comum","#7f8c8d"],uncommon:["Incomum","#27ae60"],rare:["Rara","#2980b9"],epic:["Épica","#8e44ad"],legendary:["Lendária","#e67e22"],mythic:["Mítica","#6c5ce7"],special:["Especial","#e84393"]};
  const RAW = [ ["carrot","🥕","Cenoura",5,14,6,1,"common"],["potato","🥔","Batata",8,23,8,1,"common"], ["tomato","🍅","Tomate",15,42,12,2,"common"],["lettuce","🥬","Alface",12,36,10,2,"common"], ["cucumber","🥒","Pepino",25,75,15,3,"uncommon"],["berry","🍓","Morango",30,95,20,3,"uncommon"], ["grape","🍇","Uva",40,125,20,4,"uncommon"],["corn","🌽","Milho",60,210,30,4,"uncommon"], ["eggplant","🍆","Berinjela",55,175,25,5,"uncommon"],["melon","🍉","Melancia",150,540,50,5,"rare"], ["pepper","🫑","Pimentão",90,310,32,6,"rare"],["pumpkin","🎃","Abóbora",100,340,35,7,"rare"], ["onion","🧅","Cebola",130,450,40,8,"rare"],["pineapple","🍍","Abacaxi",220,780,55,10,"epic"], ["coconut","🥥","Coco",350,1300,70,12,"epic"],["broccoli","🥦","Brócolis",450,1700,80,14,"epic"], ["avocado","🥑","Abacate",600,2400,90,16,"legendary"],["pitaya","🪷","Pitaya",800,3300,100,18,"legendary"], ["coffee","☕","Café",1000,4200,110,20,"legendary"],["cacao","🍫","Cacau",1500,6500,130,22,"legendary"],  ["rainbowflower","🌈","Flor Arco-íris",0,2500,90,1,"special"],["mushroom","🍄","Cogumelo Mágico",0,3500,100,1,"special"], ["goldapple","🍎","Maçã Dourada",0,5000,120,1,"special"],["crystal","💎","Flor de Cristal",0,7000,150,1,"special"], ["dragon","🐲","Planta Dragão",0,20000,200,1,"special"], ["moonflower","🌙","Flor da Lua",2500,12000,180,25,"mythic"], ["starfruit","⭐","Fruta Estelar",4000,22000,210,27,"mythic"], ["cosmicpumpkin","🪐","Abóbora Cósmica",6500,36000,240,30,"mythic"],
  ["orange","🍊","Laranja",180,620,48,9,"rare"],["tangerine","🍊","Bergamota",210,720,52,10,"rare"],["kiwi","🥝","Kiwi",280,980,60,11,"epic"],["blackberry","🫐","Amora",320,1150,65,12,"epic"],["apple","🍎","Maçã",240,850,58,10,"rare"],["pear","🍐","Pera",260,920,60,11,"rare"],["banana","🍌","Banana",300,1050,62,12,"epic"],["cherry","🍒","Cereja",380,1450,70,14,"epic"],["peach","🍑","Pêssego",420,1600,75,15,"epic"],["lemon","🍋","Limão",160,560,45,8,"rare"],["papaya","🧡","Mamão",500,1900,82,16,"epic"],["mango","🥭","Manga",650,2500,90,18,"legendary"],["watermelongold","🍈","Melão Dourado",1200,5200,115,22,"legendary"],["dragonfruit","🐉","Fruta-dragão",1800,8000,140,25,"mythic"],["blueberry","🫐","Mirtilo",550,2100,85,17,"epic"],["raspberry","🍇","Framboesa",460,1750,78,15,"epic"],["starberry","🌟","Morango Estelar",3200,16000,190,28,"mythic"],["cloudberry","☁️","Amora Celeste",4200,21000,210,30,"mythic"],["fireapple","🔥","Maçã Flamejante",5000,26000,225,32,"mythic"],["moonmelon","🌕","Melancia Lunar",5800,31000,235,34,"mythic"], ["cactusfruit","🌵","Fruta de Cacto",2200,11000,130,28,"legendary"], ["datefruit","🌴","Tâmara do Deserto",2600,14000,145,30,"mythic"], ["sunmelon","☀️","Melão Solar",3200,19000,170,34,"mythic"], ["coralberry","🪸","Fruta Coral",4500,23000,180,33,"mythic"], ["pearlmelon","🫧","Melão Pérola",5500,30000,210,38,"mythic"], ["seagrape","🌿","Uva do Mar",3800,18000,160,32,"legendary"], ["emberberry","🔥","Fruta de Brasa",6200,31000,220,38,"mythic"], ["lavatomato","🌋","Tomate Vulcânico",7000,35000,230,40,"mythic"], ["obsidianpumpkin","🖤","Abóbora Obsidiana",9000,50000,260,43,"mythic"], ["pixieflower","🌸","Flor Encantada",7500,42000,240,42,"mythic"], ["fairyberry","🧚","Fruta das Fadas",10000,62000,280,45,"mythic"], ["faemushroom","🍄","Cogumelo Feérico",6500,35000,230,40,"mythic"], ["snowpea","🫛","Ervilha da Neve",5000,28000,210,38,"legendary"], ["frostberry","❄️","Amora Congelada",8500,50000,270,45,"mythic"], ["icemelon","🧊","Melão de Gelo",9500,59000,290,48,"mythic"], ["acaciaberry","🫐","Amora da Savana",5200,27000,205,36,"mythic"], ["baobabfruit","🌳","Fruta Baobá",6100,33000,225,38,"mythic"], ["sunlionmelon","🦁","Melão do Leão",7200,39000,245,40,"mythic"], ["crystalberry","🔮","Amora de Cristal",8800,48000,255,43,"mythic"], ["geodemelon","💠","Melão Geodo",10500,62000,285,46,"mythic"], ["glowmushroom","✨","Cogumelo Luminoso",7900,44000,250,44,"mythic"], ["sugarberry","🍬","Amora Açucarada",11000,65000,275,47,"mythic"], ["gumdropfruit","🍭","Fruta de Bala",12500,76000,300,49,"mythic"], ["cottoncandyflower","🍡","Flor Algodão-doce",14000,90000,320,50,"mythic"],["cloudpear","🍐","Pera das Nuvens",15500,98000,330,50,"mythic"],["auroragrape","🌌","Uva Aurora",17000,112000,340,50,"mythic"],["skyblossom","🌠","Flor Celeste",18500,125000,350,50,"mythic"],["junglefig","🪴","Figo da Selva",15000,94000,325,49,"mythic"],["vineberry","🌿","Amora Trepadeira",16500,108000,340,50,"mythic"],["elderflower","🌼","Flor Ancestral",18000,119000,350,50,"mythic"],["ghostberry","👻","Fruta Fantasma",16000,103000,330,49,"mythic"],["swamppear","🟢","Pera do Pântano",17500,115000,345,50,"mythic"],["bogmushroom","🍄","Cogumelo Sombrio",19500,132000,360,50,"mythic"]]; const CROPS = {}; RAW.forEach(r => CROPS[r[0]] = {id:r[0],e:r[1],n:r[2],seed:r[3],sell:r[4],grow:r[5]*1000,lv:r[6],r:r[7]}); ["moonflower","starfruit","cosmicpumpkin"].forEach(k => CROPS[k].biome="moon"); const BIOME_CROP_MAP={desert:["cactusfruit","datefruit","sunmelon"],ocean:["coralberry","pearlmelon","seagrape"],volcano:["emberberry","lavatomato","obsidianpumpkin"],enchanted:["pixieflower","fairyberry","faemushroom"],winter:["snowpea","frostberry","icemelon"],savanna:["acaciaberry","baobabfruit","sunlionmelon"],crystal:["crystalberry","geodemelon","glowmushroom"],candy:["sugarberry","gumdropfruit","cottoncandyflower"],sky:["cloudpear","auroragrape","skyblossom"],jungle:["junglefig","vineberry","elderflower"],marsh:["ghostberry","swamppear","bogmushroom"]}; Object.entries(BIOME_CROP_MAP).forEach(([b,ids])=>ids.forEach(id=>CROPS[id].biome=b)); const SPECIAL_W = {rainbowflower:30,mushroom:28,goldapple:24,crystal:13,dragon:5}; const MUT = {normal:{n:"Normal",x:1,i:""},gold:{n:"Dourada",x:3,i:"✨"},rainbow:{n:"Arco-íris",x:10,i:"🌈"},frozen:{n:"Congelada",x:4,i:"🧊"},giant:{n:"Gigante",x:6,i:"🦣"},electric:{n:"Elétrica",x:2,i:"⚡"}}; const WEATHER = {sun:"☀️ Sol",rain:"🌧️ Chuva (crescimento 2x)",storm:"⛈️ Tempestade (mutação elétrica)",snow:"❄️ Neve (mutação congelada)",fog:"🌫️ Neblina",rainbow:"🌈 Arco-íris (chance especial de mutação Arco-íris)",meteor:"☄️ Meteoros (colheitas valem 4x)"}; const WPOOL = [["rain",30],["storm",15],["snow",20],["fog",15],["rainbow",12],["meteor",8]]; const DIMS = [[3,3,1,0],[4,4,3,250],[5,5,5,1200],[6,6,8,5000],[8,6,12,20000],[8,8,16,60000],[9,9,20,150000],[10,10,25,400000],[12,12,30,750000],[15,15,35,1500000],[18,18,40,3000000],[20,20,45,6000000]];
  const PACK = {cost:2500,odds:[["common",54.6],["uncommon",25],["rare",12],["epic",5],["legendary",2.4],["mythic",0.4],["special",0.6]]}; const EXTRA_UPGRADES={harvest:{name:"Colheita dupla",emoji:"🌾",desc:"Aumenta a chance de receber uma fruta extra ao colher.",base:4500,max:10},mutation:{name:"Genética arco-íris",emoji:"🧬",desc:"Aumenta a chance de mutações especiais.",base:6000,max:10},orders:{name:"Negociador",emoji:"📦",desc:"Aumenta as moedas e o XP das encomendas.",base:5000,max:10},experience:{name:"Estudioso",emoji:"⭐",desc:"Concede mais XP em todas as atividades.",base:5500,max:10},irrigation:{name:"Irrigação avançada",emoji:"🚿",desc:"Aumenta a eficiência e o alcance dos irrigadores.",base:4000,max:10},market:{name:"Mestre do mercado",emoji:"💹",desc:"Aumenta o valor de venda de todas as colheitas em 3% por nível.",base:7000,max:10},growth:{name:"Botânica acelerada",emoji:"🌱",desc:"Acelera o crescimento das plantas em 3,5% por nível.",base:6500,max:10},seedSaver:{name:"Semeadura econômica",emoji:"🌰",desc:"Dá chance de não consumir a semente ao plantar.",base:8000,max:10},packLuck:{name:"Sorte misteriosa",emoji:"🍀",desc:"Aumenta as chances de receber sementes raras na Semente Misteriosa.",base:10000,max:10},seedBonus:{name:"Colheita de sementes",emoji:"🌾",desc:"Aumenta a chance de receber uma semente de volta ao colher (2% por nível).",base:9000,max:10},fertilizerSaver:{name:"Composto econômico",emoji:"🧪",desc:"Dá chance de preservar o fertilizante usado (3% por nível).",base:8500,max:10},weatherBoost:{name:"Sintonia climática",emoji:"🌦️",desc:"Acelera o crescimento em 2% por nível durante climas especiais.",base:9500,max:10}}; const extraUpgradeCost=k=>Math.round(EXTRA_UPGRADES[k].base*Math.pow(1.85,Math.max(0,S.upgrades?.[k]||0))); const PACK_MONEY = [["perda",65,0],["premio",25,3500],["jackpot",10,7000]]; const MAX_UPG = 8, CRIT_MS = 2000, FZ_NEED = 100, FZ_MS = 15000, MULT_CAP = 8, GROW_CAP = 3; const xpNeed = l => Math.round(30*Math.pow(l,1.7)); const comboMult = n => n<=0?1:n===1?1.1:n===2?1.2:n===3?1.5:Math.min(3,1.5+0.25*(n-3)); const upCost = l => Math.round(100*Math.pow(1.8,l)); const wpick = list => { let t=list.reduce((a,b)=>a+b[1],0)*Math.random(); for(const [k,w] of list){ if((t-=w)<=0) return k; } return list[0][0]; };
   const defState = () => ({v:VER,coins:30,seeds:{carrot:10},items:{},speed:0,bonus:0,upgrades:{harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0},xp:0,level:1,name:"",color:COLORS[0],stats:{planted:0,harvested:0,sold:0,earned:0,bestCombo:0,bestSale:0,orders:0},disc:{},orders:[],size:0,rebirths:0,sfx:1,reduce:0,time:0}); const mkTile = () => ({crop:null,stage:0,prog:0,grow:0,owner:null,mut:"normal",rdy:0,ra:-1}); const newFarm = (w,h) => ({w,h,t:Array.from({length:w*h},mkTile)}); function migrate(raw){   const s = Object.assign(defState(), raw);
   s.stats = Object.assign(defState().stats, raw.stats||{});
   if(raw && !raw.v && Object.keys(raw).length>0){      const m = raw.me || raw;
     s.coins = m.coins ?? 30; s.speed = m.speed||0; s.bonus = m.bonus||0; s.name = m.name||""; s.color = m.color||COLORS[0];
     s.items = {};
     for(const k in (m.inv||{})){ const n=m.inv[k], c=k.replace("_g",""); if(n>0 && CROPS[c]) s.items[`${c}|${k.endsWith("_g")?"gold":"normal"}|1.00`] = n; }     s.level = 5; s.size = 3; s.seeds = {carrot:5,tomato:5,berry:5,corn:5,melon:5};
    }   return s; }
function loadRaw(){
  // A versão indicada em VER usa uma chave de save nova: toda atualização reinicia a temporada.
  // Cada navegador cria seu próprio save limpo na primeira abertura da versão publicada.
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : null;
  } catch (e) {
    return null;
  }
}
function loadFarm(raw, S){   const f = raw && raw.farm;
   let farm;
   if(f && Array.isArray(f.t) && Number.isInteger(f.w) && Number.isInteger(f.h) && f.w>0 && f.h>0 && f.t.length===f.w*f.h) farm = f;
   else if(Array.isArray(f)) farm = {w:6,h:6,t:f.slice(0,36).map(o => o&&o.crop ? {crop:o.crop,stage:o.stage,prog:o.prog,grow:o.grow,owner:"host",mut:o.gold?"gold":"normal",rdy:0,ra:-1} : mkTile())};
   else { const d = DIMS[Math.max(0,Math.min(DIMS.length-1,Number(S.size)||0))]; farm = newFarm(d[0],d[1]); }
   if(!Array.isArray(farm.t)||farm.t.length!==farm.w*farm.h)farm=newFarm(3,3);
   farm.t = farm.t.map(t => (t.crop && !CROPS[t.crop]) ? mkTile() : Object.assign(mkTile(),t,{owner:t.crop?"host":null}));
   farm.t.forEach(t => { if(t.stage===3) t.rdy = Date.now()-5000; });
   return farm; }
const rawSave = loadRaw(); const S = migrate(rawSave || {}); let F = loadFarm(rawSave, S), ownFarm = F;
let personalRoomBackup = null; const cloneData = value => JSON.parse(JSON.stringify(value)); if(!S.name) S.name = "Jogador"+Math.floor(Math.random()*100); let lastBak = 0; function save(){   try{
     const stateToSave=(typeof role!=="undefined"&&role==="client"&&personalRoomBackup)?personalRoomBackup.state:S;
     const farmToSave=(typeof role!=="undefined"&&role==="client"&&personalRoomBackup)?personalRoomBackup.farm:ownFarm;
     if(Date.now()-lastBak>60000){const cur=localStorage.getItem(KEY);if(cur)localStorage.setItem(KEY+"-bak",cur);lastBak=Date.now();}
     localStorage.setItem(KEY,JSON.stringify(Object.assign({},cloneData(stateToSave),{farm:cloneData(farmToSave)})));
   }catch(e){} } setInterval(save,5000); addEventListener("beforeunload",save);
   let role="solo", myId="host", peer=null, hostConn=null; const conns={}, pendingConns=new Set(); let roomPacketHandler = null; let roomCommandHandler = null; const players = {host:{name:S.name,color:S.color,lv:S.level,coins:S.coins,hv:S.stats.harvested}}; let wk="sun", wLeft=0, nextW=60000, mk={crop:null,left:0}, nextM=120000; const book = {host:{cb:0,hc:0,fz:0}}; let myBook = {cb:0,hc:0,fl:0}, recvAt = performance.now(); let sel = null, tab = "shop";
   function toast(t){ const e=$("toast"); e.textContent=t; e.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove("show"),2200); }
function floatText(txt, el, color){   if(S.reduce || !el) return; const r=el.getBoundingClientRect(), d=document.createElement("div");
   d.className="float"; d.textContent=txt; d.style.left=(r.left+r.width/4)+"px"; d.style.top=r.top+"px"; if(color) d.style.color=color;
   document.body.appendChild(d); setTimeout(()=>d.remove(),1100); }
function animateTile(index,kind="plant"){if(S.reduce)return;const tile=tiles[index];if(!tile)return;const cls=kind==="harvest"?"harvest-burst":"plant-bloom";tile.classList.remove(cls);void tile.offsetWidth;tile.classList.add(cls);const particle=document.createElement("span");particle.className="tile-particle";particle.textContent=kind==="harvest"?"✨":kind==="grow"?"💚":"🌱";tile.appendChild(particle);setTimeout(()=>particle.remove(),850);setTimeout(()=>tile.classList.remove(cls),900);}
let actx; function beep(f=500,d=.1,type="sine"){   if(!S.sfx) return;
   try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)();
     const o=actx.createOscillator(), g=actx.createGain(); o.type=type; o.frequency.value=f;
     g.gain.setValueAtTime(.1,actx.currentTime); g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);
     o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+d); }catch(e){} }
const money = n => Math.round(n).toLocaleString("pt-BR");
   const ikey = (c,m,x) => `${c}|${m}|${x.toFixed(2)}`; function addItem(c,m,x,n=1){ const k=ikey(c,m,x); S.items[k]=(S.items[k]||0)+n; }
const parseKey = k => { const [c,m,x]=k.split("|"); return {c,m,x:parseFloat(x)}; }; const marketMul = c => (mk.crop===c && mk.left>0) ? 2 : 1; const sellMul = () => Math.min(2.5,(1 + 0.15*S.bonus) * (1 + ((S.skills&&S.skills.tycoon)||0)*0.05) * (1 + (S.upgrades?.market||0)*0.03)) * (1 + Math.max(0,Number(S.rebirths)||0)*0.035) * (S.activeBiome==="desert"?1.05:S.activeBiome==="candy"?1.10:S.activeBiome==="savanna"?1.03:1); function unitValue(k){ const {c,m,x}=parseKey(k); return CROPS[c].sell * MUT[m].x * x * marketMul(c) * sellMul(); }
const invTotal = () => Object.values(S.items).reduce((a,b)=>a+b,0);
   function addXp(n){   n=Math.max(0,Math.round(n*(1+(S.upgrades?.experience||0)*0.05))); S.xp += n;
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
function rollMut(i){   const p={gold:.05,rainbow:.003,frozen:.01,giant:.02,electric:.01};
   if(wk==="snow"&&S.activeBiome!=="greenhouse") p.frozen+=.08; if(wk==="storm"&&S.activeBiome!=="greenhouse") p.electric+=.08; if(wk==="rainbow"){ p.rainbow+=.12; p.gold+=.02; } if(S.activeBiome==="enchanted")p.rainbow+=.008; if(S.activeBiome==="winter")p.frozen+=.035; if(S.activeBiome==="volcano")p.electric+=.025; if(S.activeBiome==="crystal")p.gold+=.04;   p.gold += syn(i).gold;
   let r=Math.random(), a=0;
   for(const k of ["giant","rainbow","frozen","electric","gold"]){ a+=p[k]; if(r<a) return k; }   return "normal"; }
function act(m){ m.from=myId; if(role==="client") hostConn.send(m); else hostApply(m); }
function hostApply(m){
  const f=m.from||"host"; let tileFx=null;
  if(m.t==="plant"){
    const i=Number.isInteger(+m.i)?+m.i:-1, c=CROPS[m.crop];
    if(!c||i<0||i>=F.t.length||F.t[i].crop){reply(f,{t:"roomActionError",text:"Esse canteiro não está disponível."});return;}
    if((S.seeds[c.id]||0)<1){reply(f,{t:"roomActionError",text:`A fazenda não possui sementes de ${c.n}.`});return;}
    if(S.level<c.lv){reply(f,{t:"roomActionError",text:`A plantação exige nível ${c.lv}.`});return;}
    if(c.biome&&(!S.unlockedBiomes?.includes(c.biome)||S.activeBiome!==c.biome)){reply(f,{t:"roomActionError",text:"Essa planta só pode ser cultivada no bioma correspondente."});return;}
    const saveSeedChance=Math.min(.35,(S.upgrades?.seedSaver||0)*.025); if(Math.random()>=saveSeedChance){S.seeds[c.id]--;if(S.seeds[c.id]<=0)delete S.seeds[c.id];}else if(f==="host")toast("🌰 Semeadura econômica: a semente foi preservada!");
    S.stats.planted++;addXp(2);if(f!=="host"&&typeof progressMission==="function")progressMission("plant",1);
    const gm=Math.pow(0.9,Math.max(0,Math.min(8,S.speed||0)));
    F.t[i]={crop:c.id,stage:1,prog:0,grow:c.grow*gm,owner:f,mut:"normal",rdy:0,ra:-1};F.t[i].mut=rollMut(i);tileFx={i,kind:"plant"};
  }else if(m.t==="harvest"){
    const i=Number.isInteger(+m.i)?+m.i:-1,t=F.t[i];if(!t||!t.crop||t.stage!==3)return;
    const b=bk(f);let cb=0,label="";
    if(!m.bulk){if(Date.now()-t.rdy<=CRIT_MS){b.cb++;cb=b.cb;}else b.cb=0;label=cb>=4?"COMBO!":cb===3?"PERFECT!":cb===2?"GREAT!":cb===1?"GOOD!":"";}
    const x=Math.min(MULT_CAP,comboMult(cb)*(wk==="meteor"?4:1));b.hc++;
    if(b.hc>=FZ_NEED&&b.fz<Date.now()){b.hc=0;b.fz=Date.now()+FZ_MS;}
    const got={t:"got",i,crop:t.crop,mut:t.mut,x,cb,label}; tileFx={i,kind:"harvest"};
    handle(got);
    const extraChance=Math.min(.5,(S.upgrades?.harvest||0)*.025+(S.skills.gardener||0)*.02+(S.activeBiome==="savanna"?.03:0));
    if(Math.random()<extraChance){addItem(t.crop,t.mut,x,1);if(f!=="host")reply(f,{t:"extraHarvest",crop:t.crop,mut:t.mut,index:i});}
    const seedReturn=Math.min(.45,(S.upgrades?.seedBonus||0)*.02+(S.activeBiome==="jungle"?.04:0));
    if(Math.random()<seedReturn){S.seeds[t.crop]=(S.seeds[t.crop]||0)+1;if(f==="host")toast(`🌱 Você recuperou uma semente de ${CROPS[t.crop].n}!`);else reply(f,{t:"seedReturn",crop:t.crop,index:i});}
    if(f!=="host")reply(f,Object.assign({},got,{sharedApplied:true}));
    F.t[i]=mkTile();
  }else if(m.t==="expand"&&f==="host"){doExpand();return;}
  renderFarm();if(tileFx)setTimeout(()=>animateTile(tileFx.i,tileFx.kind),20);broadcastFarm();updateUI();save();
}
function reply(to,m){ if(to==="host") handle(m); else if(conns[to]&&conns[to].open) conns[to].send(m); }
function broadcast(m){ Object.values(conns).forEach(c=>c.open&&c.send(m)); }
const ROOM_SHARED_KEYS = [
  "coins","seeds","items","speed","bonus","xp","level","stats","disc","orders","size",
  "skills","skillPoints","unlockedBiomes","activeBiome","rebirths","rebirthShards","upgrades","structures","structureItems","jobs",
  "pets","petEgg","equippedPet","fertilizer","missions","missionDay","weeklyMissions","missionWeek",
  "achievements","titles","activeTitle","lastDailySpin","roomSeconds","roomRewardsClaimed"
];
function getSharedSnapshot(){
  const out={};
  for(const key of ROOM_SHARED_KEYS)if(S[key]!==undefined)out[key]=cloneData(S[key]);
  return out;
}
function applySharedSnapshot(snapshot){
  if(!snapshot||typeof snapshot!=="object")return;
  for(const key of ROOM_SHARED_KEYS)if(Object.prototype.hasOwnProperty.call(snapshot,key))S[key]=cloneData(snapshot[key]);
  S.coins=Math.max(0,Number(S.coins)||0);
  S.level=Math.max(1,Math.min(50,Math.floor(Number(S.level)||1)));
  S.seeds=S.seeds&&typeof S.seeds==="object"?S.seeds:{};
  S.items=S.items&&typeof S.items==="object"?S.items:{};
  S.stats=Object.assign({planted:0,harvested:0,sold:0,earned:0,bestCombo:0,bestSale:0,orders:0},S.stats||{});
}
function farmMsg(){
  const now=Date.now(),bks={};for(const id in book){const b=book[id];bks[id]={cb:b.cb,hc:b.hc,fl:Math.max(0,b.fz-now)};}
  return {t:"farm",version:VER,w:F.w,h:F.h,wk,wl:wLeft,mk,bks,shared:getSharedSnapshot(),tl:F.t.map(x=>({crop:x.crop,stage:x.stage,prog:Math.round(x.prog),grow:x.grow,owner:x.owner,mut:x.mut,ra:x.stage===3&&x.rdy?now-x.rdy:-1}))};
}
function broadcastFarm(){ if(Object.keys(conns).length) broadcast(farmMsg()); myBook = book.host?{cb:book.host.cb,hc:book.host.hc,fl:Math.max(0,book.host.fz-Date.now())}:myBook; updateHud(); }
function doExpand(){   const nx = S.size+1, d = DIMS[nx];
   if(!d){ toast("Fazenda no tamanho máximo!"); return; }   if(S.level<d[2]){ toast(`Requer nível ${d[2]}`); return; }   if(S.coins<d[3]){ toast("Moedas insuficientes!"); return; }   S.coins-=d[3]; S.size=nx;
   const nf=newFarm(d[0],d[1]);
   for(let y=0;y<F.h;y++) for(let x=0;x<F.w;x++) nf.t[y*d[0]+x]=F.t[y*F.w+x];
   F=nf; ownFarm=F; buildGrid(); renderFarm(); broadcastFarm(); beep(700,.2); toast(`Fazenda ${d[0]}x${d[1]}!`); updateUI(); } let tickN=0; setInterval(()=>{   if(role==="client") return;
   const dt=250; let ch=false;
   F.t.forEach((t,i)=>{ if(t.crop&&t.stage<3){ t.prog+=dt*growMult(i); const s=t.prog>=t.grow?3:t.prog>=t.grow/2?2:1; if(s!==t.stage){ const beforeStage=t.stage; t.stage=s; if(s===3) t.rdy=Date.now(); ch=true; const idx=i; if(s>beforeStage)setTimeout(()=>animateTile(idx,"grow"),30); } } });
   if(wk!=="sun"){ wLeft-=dt; if(wLeft<=0){ wk="sun"; nextW=50000+Math.random()*40000; ch=true; } }   else { nextW-=dt; if(nextW<=0){ wk=wpick(WPOOL); wLeft=(wk==="meteor"||wk==="rainbow"?30000:25000+Math.random()*15000); ch=true; toast("Clima: "+WEATHER[wk]); } }   if(mk.left>0){ mk.left-=dt; if(mk.left<=0){ mk={crop:null,left:0}; ch=true; } }   nextM-=dt; if(nextM<=0){ nextM=120000; const pool=Object.values(CROPS).filter(c=>c.r!=="special"); mk={crop:rnd(pool).id,left:120000}; ch=true; toast(`🔥 ${CROPS[mk.crop].n} em alta! 2x por 2 min`); }   if(++tickN%4===0||ch){ renderFarm(); broadcastFarm(); } },250);
   function handle(m){   if(m.t==="versionMismatch"){toast(`Versão incompatível. Atualize todos para a versão ${VER}.`);setStatus("Versão incompatível","bad");resetNet();return;} if(m.t==="farm"&&role==="client"&&m.version!==VER){toast("A sala está em outra versão. Atualize o jogo do host e entre novamente.");setStatus("Versão incompatível","bad");resetNet();return;} if(m.t==="packReveal"){showPackReveal(m.crop||{e:"🎁",n:"Prêmio"},m.rarity||"special",m.cashText||"");return;} if(m.t==="roomActionError"){toast(m.text||"A ação não pôde ser concluída.");return;} if(m.t==="refund"){ S.seeds[m.crop]=(S.seeds[m.crop]||0)+1; }   else if(m.t==="got"){
     if(!m.sharedApplied){addItem(m.crop,m.mut,m.x);const st=S.stats;st.harvested++;if(m.cb>st.bestCombo)st.bestCombo=m.cb;S.disc[m.crop+"|"+m.mut]=1;addXp(4+Math.floor(CROPS[m.crop].sell/50));}
     const el=tiles[m.i];
     floatText(m.label?`${m.label} x${m.x.toFixed(2)}`:"+1 "+CROPS[m.crop].e, el, m.label?"#ffd54a":"#fff");
     beep(m.cb?500+m.cb*120:600,.12,m.cb?"triangle":"sine");
     if(m.mut!=="normal") floatText(MUT[m.mut].i+MUT[m.mut].n+"!", el, "#7CFC00");
   }else if(m.t==="extraHarvest"){floatText("+1 extra",tiles[m.index]||$("coins"),"#b7ff80");}else if(m.t==="seedReturn"){floatText("+1 semente",tiles[m.index]||$("coins"),"#a8ffbd");}else if(m.t==="farm"){
     if(role==="client"&&m.shared){applySharedSnapshot(m.shared);const biomeClasses=["garden","greenhouse","moon","desert","ocean","volcano","enchanted","winter","savanna","crystal","candy","sky","jungle","marsh"].map(k=>"biome-"+k);document.body.classList.remove(...biomeClasses);document.body.classList.add("biome-"+(S.activeBiome||"garden"));for(const id of Object.keys(players)){players[id].coins=S.coins;players[id].lv=S.level;players[id].hv=S.stats.harvested;}renderPlayers();}
     if(F===ownFarm&&role==="client")F={w:m.w,h:m.h,t:[]};
     if(F.w!==m.w||F.h!==m.h)F={w:m.w,h:m.h,t:[]};
     const previousTiles=F.t||[];
     const nextTiles=m.tl.map(x=>Object.assign(mkTile(),x));
     const fxChanges=[];
     if(!S.reduce){for(let i=0;i<nextTiles.length;i++){const before=previousTiles[i]?.crop||null,after=nextTiles[i]?.crop||null;if(!before&&after)fxChanges.push({i,kind:"plant"});else if(before&&!after)fxChanges.push({i,kind:"harvest"});else if(before&&after&&before===after&&((previousTiles[i]?.stage||0)<(nextTiles[i]?.stage||0)))fxChanges.push({i,kind:"grow"});}}
     F.t=nextTiles;const g=F.t.length!==tiles.length;wk=m.wk;wLeft=m.wl;mk=m.mk;
     myBook=m.bks?.[myId]||myBook;recvAt=performance.now();if(g)buildGrid();renderFarm();fxChanges.forEach(fx=>setTimeout(()=>animateTile(fx.i,fx.kind),20));updateHud();
   }   else if(m.t==="players"){ for(const k in players) delete players[k]; Object.assign(players,m.players); renderPlayers(); renderFarm(); }   else if(m.t==="chatmsg") addChat(m.name,m.color,m.text);
   updateUI(); }   const area=$("gameArea"); let tiles=[]; function buildGrid(){   area.innerHTML=""; tiles=[]; area.style.gridTemplateColumns=`repeat(${F.w},minmax(0,1fr))`; area.style.width=Math.min(F.w*72,640)+"px"; area.style.maxWidth="100%";
   for(let i=0;i<F.t.length;i++){ const d=document.createElement("div"); d.className="tile"; d.onclick=()=>clickTile(i); area.appendChild(d); tiles.push(d); } }
const age = t => role==="client" ? (t.ra<0?1e9:t.ra+performance.now()-recvAt) : (t.rdy?Date.now()-t.rdy:1e9); function renderTile(i){   const d=tiles[i], t=F.t[i]; if(!d||!t) return; d.className="tile"; d.innerHTML=""; d.title="";
   if(!t.crop) return;
   const c=CROPS[t.crop]; d.classList.add("s"+t.stage,"m-"+t.mut);
   const o=players[t.owner]; if(o){ const e=document.createElement("div"); e.className="owner"; e.style.background=o.color; d.appendChild(e); }   const p=document.createElement("div"); p.className="plant"; p.textContent=t.stage===1?"🌱":t.stage===2?"🌿":c.e; d.appendChild(p);
   if(t.mut!=="normal"){ const e=document.createElement("span"); e.className="mk mk-"+t.mut; e.textContent=MUT[t.mut].i; d.appendChild(e); }   const sy=syn(i); if(sy.tip.length){ const e=document.createElement("span"); e.className="sy"; e.textContent="🤝"; d.appendChild(e); }   if(t.stage<3){ const b=document.createElement("div"); b.className="bar"; b.innerHTML=`<i style="width:${Math.min(100,t.prog/t.grow*100)}%"></i>`; d.appendChild(b); }   d.title=`${c.n}${t.mut!=="normal"?" "+MUT[t.mut].n+" ("+MUT[t.mut].x+"x)":""}`+(t.stage<3?` — faltam ~${Math.ceil((t.grow-t.prog)/1000/growMultSafe(i))}s`:" — pronta!")+(sy.tip.length?"\n🤝 "+sy.tip.join("\n🤝 "):""); }
const growMultSafe = i => role==="client" ? 1 : Math.max(.1,growMult(i)); function renderFarm(){ F.t.forEach((_,i)=>renderTile(i)); } setInterval(()=>{ F.t.forEach((t,i)=>{ const d=tiles[i]; if(d&&t.stage===3) d.classList.toggle("crit", age(t)<=CRIT_MS); }); },150);
   function clickTile(i){   const t=F.t[i];
   if(!t.crop){     if(!sel||!(S.seeds[sel]>0)){ toast("Escolha uma semente disponível na mochila da fazenda"); return; }
     act({t:"plant",i,crop:sel}); beep(450,.08);
   } else if(t.stage===3) act({t:"harvest",i});
   updateUI(); }
function sellKeys(keys){   let total=0,n=0;
   keys.forEach(k=>{ const q=S.items[k]||0; if(q>0){ total+=unitValue(k)*q; n+=q; delete S.items[k]; } });
   if(!n){ toast("Nada para vender!"); return; }   total=Math.round(total); S.coins+=total; S.stats.sold+=n; S.stats.earned+=total; if(total>S.stats.bestSale) S.stats.bestSale=total;
   addXp(Math.ceil(n/2)); beep(900,.2); toast(`Vendeu ${n} itens por 💰${money(total)}`); floatText("+"+money(total),$("coins"),"#ffd54a"); updateUI(); save(); }
function buySeed(c,n){   const cr=CROPS[c]; if(!cr||cr.r==="special"||cr.seed<=0) return;
   if(S.level<cr.lv){ toast(`Requer nível ${cr.lv}`); return; }   if(S.coins<cr.seed*n){ toast("Moedas insuficientes!"); beep(150,.2,"square"); return; }   S.coins-=cr.seed*n; S.seeds[c]=(S.seeds[c]||0)+n; if(!sel) sel=c; beep(500); updateUI(); }
let packRevealTarget=null; function showPackReveal(c,r,cashText=""){ const el=$("reveal"); if(!el)return; el.classList.remove("hidden"); el.textContent="🎁 Abrindo..."; beep(300,.6,"sawtooth"); setTimeout(()=>{el.innerHTML=`<div><div style="font-size:5rem">${c.e}</div>${c.n}<br><span style="color:${RAR[r]?.[1]||"#e84393"}">${RAR[r]?.[0]||"Especial"}</span><br><b style="display:block;margin-top:14px;font-size:1.15rem">${cashText}</b><br><small>clique para fechar</small></div>`;beep(r==="special"||r==="legendary"||r==="mythic"?1200:700,.4,"triangle");},S.reduce?100:1100); el.onclick=()=>el.classList.add("hidden"); } function openPack(){   if(S.coins<PACK.cost){ toast("Moedas insuficientes!"); return; }   S.coins-=PACK.cost;
   const luck=Math.max(0,Number(S.upgrades?.packLuck)||0); const odds=PACK.odds.map(([rar,w])=>[rar,w*(rar==="special"?1+luck*.16:rar==="mythic"||rar==="legendary"?1+luck*.08:1)]); const r=wpick(odds); const pool=r==="special"?Object.entries(SPECIAL_W):Object.values(CROPS).filter(c=>c.r===r).map(c=>[c.id,1]);
   const id=wpick(pool), c=CROPS[id]; S.seeds[id]=(S.seeds[id]||0)+1; if(!sel) sel=id;
   const payoutKey=wpick(PACK_MONEY.map(x=>[x[0],x[1]])); const payout=PACK_MONEY.find(x=>x[0]===payoutKey)[2];
   S.coins+=payout; S.stats.earned=(S.stats.earned||0)+payout;
   const cashText=payout===7000?"🎉 JACKPOT! +7.000 moedas (lucro líquido: 4.500)":payout===3500?"💰 Prêmio! +3.500 moedas (lucro líquido: 1.000)":"💸 Não veio prêmio em moedas. Você perdeu 2.500 moedas.";
   if(packRevealTarget && packRevealTarget!=="host") reply(packRevealTarget,{t:"packReveal",crop:{e:c.e,n:c.n},rarity:r,cashText});
   else showPackReveal(c,r,cashText);
   packRevealTarget=null; updateUI(); save(); }
function buyUpgrade(k){
  if(["speed","bonus"].includes(k)){const level=Number(S[k])||0,cost=upCost(level);if(level>=MAX_UPG||S.coins<cost){toast("Saldo insuficiente ou melhoria no máximo.");return false;}S.coins-=cost;S[k]=level+1;toast(`Melhoria ${k==="speed"?"Crescimento":"Bônus de venda"} no nível ${S[k]}!`);beep(700);updateUI();save();return true;}
  const meta=EXTRA_UPGRADES[k];if(!meta){toast("Melhoria desconhecida.");return false;}const level=S.upgrades[k]||0,cost=extraUpgradeCost(k);if(level>=meta.max||S.coins<cost){toast("Saldo insuficiente ou melhoria no máximo.");return false;}S.coins-=cost;S.upgrades[k]=level+1;toast(`${meta.name} melhorada para o nível ${S.upgrades[k]}!`);beep(800,.15,"triangle");updateUI();save();return true;
}
const actions = {   tab:d=>{ tab=d.tab; document.querySelectorAll(".tab").forEach(e=>e.classList.add("hidden")); $("tab-"+tab).classList.remove("hidden");
     document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab)); updateUI(); },   sel:d=>{ sel=d.c; updateUI(); },   buy:d=>buySeed(d.c,+d.n), pack:openPack,   sell:d=>sellKeys([d.k]), sellAll:()=>sellKeys(Object.keys(S.items)),   harvestAll:()=>{ let n=0; F.t.forEach((t,i)=>{ if(t.crop&&t.stage===3){ act({t:"harvest",i,bulk:true}); n++; } }); if(!n) toast("Nada pronto"); },   upg:d=>{const k=String(d.w||"");if(role==="client")return sendRoomCommand("upgrade",{which:k});return buyUpgrade(k);},   expand:()=>{ if(role==="client"){ toast("Só o host expande a fazenda compartilhada"); return; }
const d=DIMS[S.size+1]; if(!d){ toast("Tamanho máximo!"); return; }     if(confirm(`Expandir para ${d[0]}x${d[1]} por 💰${money(d[3])}?`)) act({t:"expand"}); },   deliver:d=>deliver(d.id), buyOrder:d=>buyOrderMissing(d.id), }; document.addEventListener("click",e=>{ const b=e.target.closest("[data-a]"); if(b&&actions[b.dataset.a]) actions[b.dataset.a](b.dataset); });
   const CLIENTS=["👨‍🍳 Chef Bruno","🧁 Confeitaria Doce Mel","👵 Dona Maria","🍕 Pizzaria Napoli","🧑‍🌾 Seu João","🏪 Mercadinho Sol","🍹 Bar do Zé","🎪 Circo Alegria"]; function genOrder(){   const pool=Object.values(CROPS).filter(c=>c.lv<=S.level&&c.r!=="special"&&(!c.biome||(S.unlockedBiomes.includes(c.biome)&&S.activeBiome===c.biome))); if(pool.length<1) return;
   const roll=Math.random(), diff=roll<.5?0:roll<.8?1:roll<.95?2:3, n=Math.min(pool.length,diff===0?1:diff===1?2:3);
   const src = diff===3 ? pool.slice().sort((a,b)=>b.sell-a.sell).slice(0,5) : pool;
   const chosen=[]; while(chosen.length<n){ const c=rnd(src); if(!chosen.includes(c)) chosen.push(c); if(src.length<n) break; }   const ramp=1+Math.min(8,Math.floor((S.stats.orders||0)/3)); const budget=[250,900,2600,7000][diff]*(1+S.level/12)*ramp, need={}; let value=0;
   chosen.forEach(c=>{ const q=Math.max(1,Math.min(250,Math.max(2,Math.round(budget/chosen.length/c.sell)))); need[c.id]=q; value+=q*c.sell; });
   const coins=Math.round(value*(1.25+diff*.1));
   S.orders.push({id:Date.now().toString(36)+Math.floor(Math.random()*999),who:diff===3?"🦄 Cliente Misterioso":rnd(CLIENTS),diff,need,coins,xp:Math.round(coins/5),     seed:Math.random()<.1+diff*.1,exp:diff>=2?Date.now()+600000:0}); }
const have = c => Object.keys(S.items).filter(k=>k.startsWith(c+"|")).reduce((a,k)=>a+S.items[k],0);
function orderPlan(o){
  const picks=[];let directValue=0,complete=true,totalQty=0;
  for(const [c,q] of Object.entries(o.need)){
    let remaining=q;totalQty+=q;
    const ks=Object.keys(S.items).filter(k=>k.startsWith(c+"|")).sort((a,b)=>unitValue(a)-unitValue(b));
    for(const k of ks){const take=Math.min(remaining,S.items[k]||0);if(take>0){picks.push({key:k,qty:take});directValue+=take*unitValue(k);remaining-=take;}if(!remaining)break;}
    if(remaining>0)complete=false;
  }
  return {picks,directValue,complete,totalQty};
}
function orderPayout(o){const plan=orderPlan(o);const base=plan.complete?Math.max(o.coins,Math.ceil(plan.directValue*1.25)):o.coins;return Math.ceil(base*(1+(S.upgrades?.orders||0)*0.03));}
function orderXp(o){const qty=Object.values(o.need).reduce((a,b)=>a+b,0);return Math.ceil(Math.max(o.xp,Math.ceil(qty*.75))*(1+(S.upgrades?.orders||0)*0.025));}
function orderSeedPlan(o){
  const entries=[];let cost=0,blocked="";
  for(const [c,q] of Object.entries(o.need)){
    const missing=Math.max(0,q-have(c)); if(!missing)continue;
    const crop=CROPS[c]; if(!crop||crop.seed<=0){blocked=`Não existe semente comprável para ${crop?.n||c}.`;continue;}
    if(S.level<crop.lv){blocked=`${crop.n} exige nível ${crop.lv}.`;continue;}
    if(crop.biome&&(!S.unlockedBiomes.includes(crop.biome)||S.activeBiome!==crop.biome)){blocked=`Desbloqueie e selecione o bioma ${BIOMES[crop.biome]?.name||crop.biome} para comprar essa semente.`;continue;}
    const owned=Math.max(0,Number(S.seeds[c])||0); const buy=Math.max(0,missing-owned);
    entries.push({crop:c,missing,owned,buy}); cost+=buy*crop.seed;
  }
  return {entries,cost,blocked};
}
function orderBuyCost(o){return orderSeedPlan(o).cost;}
function buyOrderMissing(id){
  const o=S.orders.find(x=>x.id===id);if(!o){toast("Essa encomenda não existe mais.");return false;}
  const plan=orderSeedPlan(o);
  if(plan.blocked){toast(plan.blocked);return false;}
  const toBuy=plan.entries.filter(x=>x.buy>0);
  if(!toBuy.length){toast("Você já tem as sementes necessárias no inventário. Plante-as para completar a encomenda.");return false;}
  if(S.coins<plan.cost){toast(`Faltam moedas. As sementes custam 💰${money(plan.cost)}.`);return false;}
  S.coins-=plan.cost;toBuy.forEach(x=>{S.seeds[x.crop]=(S.seeds[x.crop]||0)+x.buy;});
  const first=toBuy[0]; if(!sel||!(S.seeds[sel]>0))sel=first.crop;
  toast(`🌱 ${toBuy.reduce((n,x)=>n+x.buy,0)} sementes adicionadas ao inventário por 💰${money(plan.cost)}. Plante e colha para entregar.`);updateUI();save();return true;
}
function deliver(id){
  const idx=S.orders.findIndex(o=>o.id===id);if(idx<0)return;const o=S.orders[idx];const plan=orderPlan(o);
  if(!plan.complete){toast("Faltam itens!");return;}
  const payout=Math.ceil(Math.max(o.coins,Math.ceil(plan.directValue*1.25))*(1+(S.upgrades?.orders||0)*0.03)),xp=orderXp(o);
  S.orders.splice(idx,1);
  for(const pick of plan.picks){S.items[pick.key]-=pick.qty;if(S.items[pick.key]<=0)delete S.items[pick.key];}
  S.coins+=payout;S.stats.orders++;S.stats.earned+=payout;addXp(xp);beep(800,.25,"triangle");
  let extra="";if(o.seed){const pool=Object.values(CROPS).filter(c=>c.r!=="special"&&c.lv<=S.level+3);const c=rnd(pool);S.seeds[c.id]=(S.seeds[c.id]||0)+3;extra=` + 3 sementes de ${c.n}`;}
  toast(`Encomenda entregue! 💰${money(payout)} ⭐${xp}${extra}`);updateUI();save();
} setInterval(()=>{ if(role==="client")return; const now=Date.now(); S.orders=S.orders.filter(o=>!o.exp||o.exp>now); if(S.orders.length<5&&Math.random()<.35){ genOrder(); if(tab==="orders") updateUI(); } },10000); while(S.orders.length<3) genOrder();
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
function renderShop(){   let h=`<h3>⬆ Melhorias básicas</h3>`+[["speed","⚡ Crescimento"],["bonus","💎 Bônus de venda"]].map(([k,n])=>     `<div class="item"><span>${n} nv ${S[k]}/${MAX_UPG}</span><button class="small" data-a="upg" data-w="${k}" ${S[k]>=MAX_UPG||S.coins<upCost(S[k])?"disabled":""}>${S[k]>=MAX_UPG?"MAX":"💰"+money(upCost(S[k]))}</button></div>`).join("");
   h+=`<h3>✨ Melhorias avançadas</h3>`+Object.entries(EXTRA_UPGRADES).map(([k,u])=>{const lv=S.upgrades[k]||0,cost=extraUpgradeCost(k);return `<div class="item upgrade-item"><span>${u.emoji} <b>${u.name}</b> · Nv ${lv}/${u.max}<br><small>${u.desc}</small></span><button class="small" data-a="upg" data-w="${k}" ${lv>=u.max||S.coins<cost?"disabled":""}>${lv>=u.max?"MAX":"💰"+money(cost)}</button></div>`;}).join("");
   h+=`<h3>🎁 Semente Misteriosa — 💰${money(PACK.cost)}</h3><div class="item"><small>Fruta surpresa + aposta em moedas: 65% sem prêmio (perde 2.500), 25% recebe 3.500 e 10% recebe 7.000. Chances de fruta: ${PACK.odds.map(o=>`${RAR[o[0]][0]} ${o[1]}%`).join(" · ")}.</small><button class="small" data-a="pack" ${S.coins<PACK.cost?"disabled":""}>Abrir</button></div>`;
   for(const r of Object.keys(RAR)){     const list=Object.values(CROPS).filter(c=>c.r===r&&c.seed>0); if(!list.length) continue;
     h+=`<div class="rar" style="--rc:${RAR[r][1]}">${RAR[r][0]}</div>`;
     list.forEach(c=>{ const lk=S.level<c.lv || (c.biome && (!S.unlockedBiomes || !S.unlockedBiomes.includes(c.biome) || S.activeBiome!==c.biome));
       h+=`<div class="item ${lk?"lock":""}" style="--rc:${RAR[r][1]}"><span>${c.e} <b>${c.n}</b><br><small>Semente 💰${money(c.seed)} · Venda 💰${money(c.sell)} · ${c.grow/1000}s${lk?" · 🔒 Nv "+c.lv:""}</small></span><span class="btns">`+         [1,5,10,25].map(n=>`<button class="small" data-a="buy" data-c="${c.id}" data-n="${n}" ${lk||S.coins<c.seed*n?"disabled":""}>x${n}</button>`).join("")+`</span></div>`; });
   }   $("tab-shop").innerHTML=h; }
function renderBag(){   const ks=Object.keys(S.items).sort((a,b)=>unitValue(b)-unitValue(a));
   $("tab-bag").innerHTML=`<h3>🎒 Colheita (${invTotal()})</h3>`+(ks.map(k=>{ const {c,m,x}=parseKey(k), cr=CROPS[c];
     return `<div class="item"><span>${cr.e}${MUT[m].i} ${cr.n}${m!=="normal"?" "+MUT[m].n:""} x${S.items[k]}<br><small>bônus ${x.toFixed(2)}x · 💰${money(unitValue(k))} cada</small></span><button class="small" data-a="sell" data-k="${k}">Vender</button></div>`; }).join("")||"<p>Vazia.</p>")+     `<h3>🌰 Sementes</h3>`+(Object.keys(S.seeds).filter(c=>S.seeds[c]>0&&CROPS[c]).map(c=>`${CROPS[c].e} x${S.seeds[c]}`).join(" &nbsp; ")||"Nenhuma"); }
function renderOrders(){ $("tab-orders").innerHTML=`<h3>📋 Encomendas</h3><p class="hint">O botão compra somente as sementes que faltam e coloca todas diretamente no seu inventário de sementes. Depois plante e colha as frutas para entregar a encomenda. Sementes que você já possui são descontadas da compra.</p>`+(S.orders.map(o=>{
     const ok=Object.entries(o.need).every(([c,q])=>have(c)>=q),payout=orderPayout(o),xp=orderXp(o),plan=orderSeedPlan(o),buyCost=plan.cost,missing=!ok,buyQty=plan.entries.reduce((n,x)=>n+x.buy,0);
     const label=plan.blocked?"Semente indisponível":buyQty?`🌱 Comprar sementes (${buyQty}) · ${money(buyCost)}`:"🌱 Sementes no inventário";
     return `<div class="item order-item" style="--rc:${["#7f8c8d","#2980b9","#8e44ad","#e84393"][o.diff]}"><span class="order-info"><b>${esc(o.who)}</b><br>`+Object.entries(o.need).map(([c,q])=>`${CROPS[c].e} ${Math.min(have(c),q)}/${q}`).join(" ")+
       `<br><small>💰${money(payout)} ⭐${xp}${o.seed?" 🎁 sementes":""}${o.exp?` · <span class="cd" data-exp="${o.exp}"></span>`:""}</small></span><span class="order-buttons"><button class="small" data-a="buyOrder" data-id="${o.id}" ${!missing||!!plan.blocked||!buyQty||S.coins<buyCost?"disabled":""} title="Comprar sementes faltantes para esta encomenda">${missing?label:"Itens completos"}</button><button class="small" data-a="deliver" data-id="${o.id}" ${ok?"":"disabled"}>Entregar</button></span></div>`;
   }).join("")||"<p>Nenhum cliente agora...</p>"); }
function renderMarket(){   $("tab-market").innerHTML=`<h3>🔥 Mercado</h3><p>${mk.crop?`<b>${CROPS[mk.crop].e} ${CROPS[mk.crop].n}</b> vale 2x por <span class="cd" data-left="${mk.left}" data-t="${Date.now()}"></span>`:"Nenhum produto em alta agora. A cada 2 minutos uma planta entra em alta."}</p>   <h3>🌦️ Clima atual</h3><p>${WEATHER[wk]}</p><p class="hint">Chuva: 2x crescimento. Neve: mais mutação congelada. Tempestade: elétrica. Arco-íris: chance muito maior de mutação Arco-íris. Meteoros: colheitas valem 4x (registrado no item). Bônus de crescimento é limitado a ${GROW_CAP}x e o de venda por colheita a ${MULT_CAP}x.</p>`; }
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
   if(hostConn) hostConn.close(); hostConn=null; if(peer) peer.destroy(); peer=null; pendingConns.clear();
   role="solo"; myId="host"; F=ownFarm; buildGrid(); for(const k in players) delete players[k]; players.host={name:S.name,color:S.color};
   for(const k in book) delete book[k]; book.host={cb:0,hc:0,fz:0}; myBook={cb:0,hc:0,fl:0};
   ["roomArea","joinArea","leaveBtn"].forEach(i=>$(i).classList.add("hidden")); $("createBtn").disabled=$("joinBtn").disabled=false;
   setStatus("Jogando sozinho"); renderFarm(); updateUI(); }
function readName(){ S.name=($("nameInput").value.trim()||S.name).slice(0,14); $("nameInput").value=S.name; S.color=rnd(COLORS); players.host={name:S.name,color:S.color}; }
const randCode=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*32)]).join(""); function pushPlayers(){ broadcast({t:"players",players}); renderPlayers(); } $("createBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   resetNet(); readName(); role="host"; myId="host"; setStatus("Criando sala...");
   const go=()=>{     const code=randCode(); peer=new Peer("gag-"+code);
     peer.on("open",()=>{ $("roomCode").textContent=code; $("roomArea").classList.remove("hidden"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; setStatus("Sala aberta! Passe o código ao amigo","ok"); });
     peer.on("error",e=>{ if(e.type==="unavailable-id"){ peer.destroy(); go(); } else setStatus("Erro: "+e.type,"bad"); });
     peer.on("connection",conn=>{       if(Object.keys(players).length+pendingConns.size>=10){ conn.on("open",()=>conn.close()); return; }       pendingConns.add(conn.peer); conn.on("open",()=>{ conns[conn.peer]=conn; });
       conn.on("data",m=>{         if(!m||typeof m!=="object") return;
         if(m.t==="hello"){ pendingConns.delete(conn.peer); if(Number(m.version)!==VER){conn.send({t:"versionMismatch",required:VER});setTimeout(()=>conn.close(),150);return;} const used=Object.values(players).map(p=>p.color);
           players[conn.peer]={name:String(m.name).slice(0,14),color:COLORS.find(c=>!used.includes(c))||COLORS[0],lv:1,coins:0,hv:0,title:""}; bk(conn.peer);
           pushPlayers(); conn.send(farmMsg()); const j=players[conn.peer].name+" entrou"; addChat("Sala","#888",j); broadcast({t:"chatmsg",name:"Sala",color:"#888",text:j});
         } else if(!players[conn.peer]) return;
         else if(m.t==="roomRelay"){
           const target=String(m.to||""), packet=m.packet;
           if(!packet||typeof packet!=="object"||!target||target===conn.peer) return;
           packet.from=conn.peer; packet.to=target;
           if(target==="host"){ if(roomPacketHandler) roomPacketHandler(packet,conn.peer); }
           else if(conns[target]&&conns[target].open) conns[target].send({t:"roomRelay",from:conn.peer,packet});
         }
         else if(m.t==="chat"){ const p=players[conn.peer], o={t:"chatmsg",name:`${p.name}${p.title?" ["+p.title+"]":""} [Nv ${p.lv||1}]`,color:p.color,text:String(m.text).slice(0,120)}; broadcast(o); handle(o); }
         else if(m.t==="stat"){ players[conn.peer].title=String(m.title||"").slice(0,30); }
         else if(m.t==="roomCommand"){if(roomCommandHandler)roomCommandHandler(m,conn.peer);}
         else if(["plant","harvest"].includes(m.t)){m.from=conn.peer;hostApply(m);}       });
       conn.on("close",()=>{ pendingConns.delete(conn.peer); const p=players[conn.peer]; delete conns[conn.peer]; delete players[conn.peer]; delete book[conn.peer]; pushPlayers(); if(p) addChat("Sala","#888",p.name+" saiu"); });
     });
   }; go(); }; $("joinBtn").onclick=()=>$("joinArea").classList.toggle("hidden"); $("connectBtn").onclick=()=>{   if(typeof Peer==="undefined"){ toast("PeerJS não carregou (sem internet?)"); return; }   const code=$("codeInput").value.trim().toUpperCase(); if(code.length!==4){ toast("Digite o código de 4 letras"); return; }   resetNet(); readName(); role="client"; setStatus("Conectando..."); peer=new Peer();
   peer.on("open",id=>{ myId=id; hostConn=peer.connect("gag-"+code,{reliable:true});
     const to=setTimeout(()=>{ if(!hostConn.open){ setStatus("Não encontrou a sala","bad"); resetNet(); } },8000);
     hostConn.on("open",()=>{ clearTimeout(to); hostConn.send({t:"hello",name:S.name,version:VER}); setStatus("Conectado à sala "+code,"ok"); $("leaveBtn").classList.remove("hidden"); $("createBtn").disabled=$("joinBtn").disabled=true; $("joinArea").classList.add("hidden"); });
     hostConn.on("data",m=>{ if(m&&m.t) handle(m); });
     hostConn.on("close",()=>{ toast("Host desconectou"); resetNet(); }); });
   peer.on("error",e=>setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro: "+e.type,"bad")); }; $("leaveBtn").onclick=resetNet; $("copyBtn").onclick=()=>{ navigator.clipboard&&navigator.clipboard.writeText($("roomCode").textContent); toast("Código copiado!"); }; function sendChat(){ const t=$("chatInput").value.trim(); if(!t) return; $("chatInput").value="";
   if(role==="client") hostConn.send({t:"chat",text:t}); else { const o={t:"chatmsg",name:`${S.name}${S.activeTitle?" ["+S.activeTitle+"]":""} [Nv ${S.level}]`,color:S.color,text:t}; broadcast(o); handle(o); } } $("chatBtn").onclick=sendChat; $("chatInput").onkeydown=e=>{ if(e.key==="Enter") sendChat(); }; setInterval(()=>{ if(role==="client"&&hostConn&&hostConn.open) hostConn.send({t:"stat",lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""});
   if(role==="host"){ players.host=Object.assign(players.host,{lv:S.level,coins:Math.floor(S.coins),hv:S.stats.harvested,title:S.activeTitle||""}); pushPlayers(); } },3000);
   async function toggleFullscreen(){
     try{
       const active=document.fullscreenElement||document.webkitFullscreenElement;
       if(active){const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)await exit.call(document);return;}
       const root=document.documentElement,request=root.requestFullscreen||root.webkitRequestFullscreen;
       if(!request){toast("Tela cheia não é compatível com este navegador.");return;}
       await request.call(root);
     }catch(error){console.warn("Fullscreen indisponível:",error);toast("O navegador bloqueou a tela cheia. Tente usar F11.");}
   }
   function refreshFullscreenButton(){const active=!!(document.fullscreenElement||document.webkitFullscreenElement);$("fsBtn").textContent=active?"↙ Sair da tela cheia":"🖥️ Tela cheia";document.body.classList.toggle("fullscreen-mode",active);}
   $("fsBtn").onclick=toggleFullscreen;
   document.addEventListener("fullscreenchange",refreshFullscreenButton);
   document.addEventListener("webkitfullscreenchange",refreshFullscreenButton);
   refreshFullscreenButton(); $("sfxChk").checked=!!S.sfx; $("redChk").checked=!!S.reduce; $("sfxChk").onchange=$("redChk").onchange=updateUI; $("exportBtn").onclick=()=>{ save(); const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.assign({},S,{farm:ownFarm}))],{type:"application/json"})); a.download="grow-a-garden-save.json"; a.click(); }; $("importBtn").onclick=()=>$("importFile").click(); $("importFile").onchange=e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
   r.onload=()=>{ try{ const j=JSON.parse(r.result); if(typeof j!=="object"||j===null) throw 0; localStorage.setItem(KEY+"-bak",localStorage.getItem(KEY)||""); localStorage.setItem(KEY,JSON.stringify(Object.assign({},migrate(j),{farm:j.farm}))); location.reload(); }catch(x){ toast("Arquivo de save inválido"); } }; r.readAsText(f); }; $("resetBtn").onclick=()=>{
    if(confirm("Apagar TODO o progresso deste navegador? Esta ação não pode ser desfeita.")){
      const keysToClear = [
        KEY, KEY+"-bak",
        OLD, OLD+"-bak",
        "gag-save-v1", "gag-save-v1-bak",
        "gag-save-v2", "gag-save-v2-bak"
      ];
      keysToClear.forEach(k=>localStorage.removeItem(k));
      location.reload();
    }
  }; $("nameInput").value=S.name;
   buildGrid(); renderFarm(); updateHud(); updateUI(); if(!S.tut){ S.tut=1; toast("Bem-vindo! Plante uma semente, colhe quando brilhar ✨ e venda na Mochila."); }

// ===== Grow a Garden 2D v7 — sistemas, biomas, melhorias e rebirth progressivo =====
// Os dados abaixo são adicionados ao save existente; nenhum progresso antigo é descartado.
(() => {
  const EXTRA_DEFAULTS = {
    pets: [], petEgg: null, equippedPet: null,
    skills: {alchemist:0, tycoon:0, botanist:0}, skillPoints: 0,
    unlockedBiomes: ["garden"], activeBiome: "garden",
    structures: [], structureItems: {irrigator:0, scarecrow:0, flower:0, fountain:0},
    jobs: [], missions: [], missionDay: "", weeklyMissions: [], missionWeek: "",
    achievements: {}, titles: [], activeTitle: "",
    lastDailySpin: "", roomSeconds: 0, roomRewardsClaimed: 0,
    tradeInbox: [], tradeOutbox: {}, tradeLedger: [], tradeHistory: [], visitRequests: [], upgrades:{harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0}, rebirthShards:0
  };
  for (const [k,v] of Object.entries(EXTRA_DEFAULTS)) {
    if (S[k] === undefined || S[k] === null) S[k] = v === null ? null : (Array.isArray(v) ? [...v] : (typeof v === "object" ? {...v} : v));
  }
  S.skills = Object.assign({alchemist:0,tycoon:0,botanist:0,harvester:0,gardener:0,merchant:0,meteorologist:0,petmaster:0,explorer:0,botanistPlus:0,logistics:0,rainDancer:0}, S.skills || {});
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
  S.upgrades = Object.assign({harvest:0,mutation:0,orders:0,experience:0,irrigation:0,market:0,growth:0,seedSaver:0,packLuck:0,seedBonus:0,fertilizerSaver:0,weatherBoost:0},S.upgrades||{});
  S.rebirthShards = Math.max(0,Number(S.rebirthShards)||0);

  const PETS = [
    {id:"bee",name:"Abelha",emoji:"🐝",rarity:"Comum",weight:45,ability:"Acelera o crescimento em 5% por nível."},
    {id:"dog",name:"Cachorro",emoji:"🐶",rarity:"Comum",weight:30,ability:"Encontra moedas periodicamente."},
    {id:"frog",name:"Sapo",emoji:"🐸",rarity:"Raro",weight:18,ability:"Aumenta a chance de mutação durante a chuva."},
    {id:"owl",name:"Coruja",emoji:"🦉",rarity:"Épico",weight:7,ability:"Concede 20% mais experiência."},
    {id:"cat",name:"Gato",emoji:"🐱",rarity:"Comum",weight:28,ability:"Encontra sementes extras ocasionalmente."},
    {id:"rabbit",name:"Coelho",emoji:"🐰",rarity:"Comum",weight:25,ability:"Aumenta a chance de colheita dupla."},
    {id:"fox",name:"Raposa",emoji:"🦊",rarity:"Raro",weight:16,ability:"Aumenta o valor de venda em 3% por nível."},
    {id:"turtle",name:"Tartaruga",emoji:"🐢",rarity:"Raro",weight:14,ability:"Reduz efeitos negativos do clima."},
    {id:"parrot",name:"Papagaio",emoji:"🦜",rarity:"Épico",weight:9,ability:"Aumenta recompensas de encomendas."},
    {id:"unicorn",name:"Unicórnio",emoji:"🦄",rarity:"Lendário",weight:3,ability:"Aumenta chance de mutações raras."},
    {id:"dragonpet",name:"Dragãozinho",emoji:"🐉",rarity:"Mítico",weight:1,ability:"Acelera crescimento e melhora mutações."},
    {id:"penguin",name:"Pinguim",emoji:"🐧",rarity:"Raro",weight:12,ability:"Melhora mutações congeladas."},
    {id:"hamster",name:"Hamster",emoji:"🐹",rarity:"Comum",weight:22,ability:"Gera pequenas moedas periodicamente."}
  ];
  const SKILLS = {
    alchemist:{name:"Alquimista",emoji:"🧪",desc:"Aumenta a chance de mutações raras em 1,5% por nível."},
    tycoon:{name:"Magnata",emoji:"💰",desc:"Aumenta o valor de venda em 5% por nível."},
    botanist:{name:"Botânico",emoji:"🌿",desc:"Acelera o crescimento em 4% por nível."},
    harvester:{name:"Colhedor",emoji:"🧺",desc:"Aumenta em 3% o valor das colheitas."},
    gardener:{name:"Jardineiro",emoji:"🪴",desc:"Aumenta em 2% a chance de colheita dupla."},
    merchant:{name:"Comerciante",emoji:"🏪",desc:"Melhora em 4% as recompensas de encomendas."},
    meteorologist:{name:"Meteorologista",emoji:"🌦️",desc:"Aumenta a duração dos bônus climáticos em 3%."},
    petmaster:{name:"Mestre dos Pets",emoji:"🐾",desc:"Melhora em 5% as habilidades dos pets."},
    explorer:{name:"Explorador",emoji:"🧭",desc:"Aumenta em 3% as recompensas de eventos."},
    botanistPlus:{name:"Geneticista",emoji:"🧬",desc:"Aumenta em 1% a chance de mutação por nível."},
    logistics:{name:"Logística",emoji:"📦",desc:"Aumenta em 5% a capacidade/recompensas de encomendas."},
    rainDancer:{name:"Dançarino da Chuva",emoji:"💧",desc:"Melhora em 4% o crescimento durante chuva."}
  };
  const BIOMES = {
    garden:{name:"Horta Principal",emoji:"🌻",level:1,cost:0,desc:"Sua fazenda original, clima equilibrado e crescimento padrão."},
    greenhouse:{name:"Estufa",emoji:"🏡",level:15,cost:20000,desc:"Ambiente protegido: chuva não acelera as plantas, mas reduz os efeitos ruins do clima."},
    moon:{name:"Horta Lunar",emoji:"🌙",level:25,cost:100000,desc:"Solo cósmico e frutas lunares exclusivas."},
    desert:{name:"Deserto Dourado",emoji:"🏜️",level:28,cost:160000,desc:"Areia quente, plantas resistentes e +5% no valor das vendas."},
    ocean:{name:"Costa Oceânica",emoji:"🌊",level:32,cost:300000,desc:"Um jardim submerso com frutos marinhos e crescimento favorecido pela chuva."},
    volcano:{name:"Vale Vulcânico",emoji:"🌋",level:38,cost:650000,desc:"Terreno vulcânico, colheitas valiosas e mutações de fogo."},
    enchanted:{name:"Floresta Encantada",emoji:"🧚",level:40,cost:900000,desc:"Cogumelos mágicos, flores raras e maior chance de mutações especiais."},
    winter:{name:"Vale Invernal",emoji:"❄️",level:45,cost:1500000,desc:"Neve permanente, frutos gelados e mutações congeladas mais frequentes."},
    savanna:{name:"Savana Dourada",emoji:"🦒",level:36,cost:520000,desc:"Planícies ensolaradas, frutos selvagens e +3% de chance de colheita extra."},
    crystal:{name:"Caverna de Cristal",emoji:"💎",level:43,cost:1800000,desc:"Cavernas brilhantes com frutos cristalinos e mais mutações douradas."},
    candy:{name:"Reino dos Doces",emoji:"🍭",level:47,cost:3200000,desc:"Um bioma açucarado com frutas raras e +10% no valor das vendas."},
    sky:{name:"Ilhas Celestes",emoji:"☁️",level:49,cost:5000000,desc:"Ilhas flutuantes, frutos de nuvem e +8% de experiência."},
    jungle:{name:"Selva Ancestral",emoji:"🌴",level:49,cost:6500000,desc:"Uma floresta antiga com plantas resistentes e mais sementes de volta na colheita."},
    marsh:{name:"Pântano Fantasma",emoji:"🪷",level:50,cost:8500000,desc:"Um pântano misterioso com cogumelos sombrios e mais mutações douradas."}
  };
  function applyBiomeTheme(id=S.activeBiome){const ids=Object.keys(BIOMES);document.body.classList.remove(...ids.map(k=>"biome-"+k));document.body.classList.add("biome-"+(ids.includes(id)?id:"garden"));}
  const STRUCTURES = {
    irrigator:{name:"Irrigador",emoji:"💧",cost:1200,desc:"Acelera as plantas em até duas casas de distância. Pode ser colocado em cima de uma planta."},
    scarecrow:{name:"Espantalho",emoji:"🪶",cost:1800,desc:"Reduz a frequência de eventos de pragas."},
    flower:{name:"Vaso de flores",emoji:"🌷",cost:500,desc:"Decoração para personalizar a fazenda."},
    fountain:{name:"Fonte",emoji:"⛲",cost:2500,desc:"Decoração para personalizar a fazenda."}
  };
  Object.assign(STRUCTURES, {
    fence:{name:"Cerca de madeira",emoji:"🪵",cost:700,desc:"Decoração para marcar os limites da horta."},
    goldenFence:{name:"Cerca dourada",emoji:"🌟",cost:4500,desc:"Uma cerca brilhante para fazendas especiais."},
    stonePath:{name:"Caminho de pedra",emoji:"🪨",cost:900,desc:"Caminho decorativo para sua fazenda."},
    tree:{name:"Árvore decorativa",emoji:"🌳",cost:1100,desc:"Deixa a fazenda mais arborizada."},
    house:{name:"Casinha",emoji:"🏡",cost:6500,desc:"Uma pequena casa decorativa."},
    barn:{name:"Celeiro",emoji:"🏚️",cost:9000,desc:"Um celeiro para completar o visual rural."},
    windmill:{name:"Moinho",emoji:"🌬️",cost:12000,desc:"Um moinho decorativo de fazenda."},
    statue:{name:"Estátua",emoji:"🗿",cost:3500,desc:"Uma estátua para destacar sua horta."},
    lamp:{name:"Lampião",emoji:"🏮",cost:800,desc:"Iluminação decorativa para a fazenda."}
  });
  for (const k of Object.keys(STRUCTURES)) if (S.structureItems[k] === undefined) S.structureItems[k] = 0;
  S.weeklyMissions = Array.isArray(S.weeklyMissions) ? S.weeklyMissions : [];
  S.tradeInbox = Array.isArray(S.tradeInbox) ? S.tradeInbox : [];
  S.tradeOutbox = S.tradeOutbox && typeof S.tradeOutbox === "object" ? S.tradeOutbox : {};
  S.tradeLedger = Array.isArray(S.tradeLedger) ? S.tradeLedger : [];
  S.tradeHistory = Array.isArray(S.tradeHistory) ? S.tradeHistory : [];
  S.visitRequests = Array.isArray(S.visitRequests) ? S.visitRequests : [];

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
  function weekKey(){
    const d=new Date();
    const monday=new Date(d.getFullYear(),d.getMonth(),d.getDate());
    monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
    return `${monday.getFullYear()}-${String(monday.getMonth()+1).padStart(2,"0")}-${String(monday.getDate()).padStart(2,"0")}`;
  }
  function ensureWeeklyMissions(){
    const key=weekKey();
    if(S.missionWeek===key && S.weeklyMissions.length) return;
    S.missionWeek=key;
    S.weeklyMissions=[
      {id:"weeklyHarvest",type:"harvest",name:"Grande colheita",desc:"Colha 250 plantas nesta semana.",target:250,progress:0,reward:5000,xp:350,claimed:false},
      {id:"weeklySell",type:"sell",name:"Feira da semana",desc:"Venda 100 produtos.",target:100,progress:0,reward:6500,xp:400,claimed:false},
      {id:"weeklyOrders",type:"order",name:"Fornecedor de confiança",desc:"Complete 8 encomendas.",target:8,progress:0,reward:7000,xp:450,claimed:false},
      {id:"weeklyMutations",type:"mutation",name:"Colecionador de mutações",desc:"Descubra 10 plantas com mutações.",target:10,progress:0,reward:8500,xp:500,claimed:false},
      {id:"weeklyCraft",type:"craft",name:"Produção artesanal",desc:"Conclua 5 produções na oficina.",target:5,progress:0,reward:6000,xp:400,claimed:false},
      {id:"weeklyEvents",type:"event",name:"Caçador de eventos",desc:"Participe de 4 eventos aleatórios.",target:4,progress:0,reward:4500,xp:300,claimed:false},
      {id:"weeklyVisits",type:"visit",name:"Conheça a comunidade",desc:"Visite 2 fazendas de amigos.",target:2,progress:0,reward:3500,xp:250,claimed:false}
    ];
  }
  ensureWeeklyMissions();
  setInterval(()=>{
    if(role==="client")return;
    const beforeDay=S.missionDay,beforeWeek=S.missionWeek;
    ensureMissions();ensureWeeklyMissions();
    if(beforeDay!==S.missionDay||beforeWeek!==S.missionWeek){updateUI();save();}
  },60000);
  const progressMissionDailyBase=progressMission;
  progressMission=function(type,amount=1){
    progressMissionDailyBase(type,amount);
    let changed=false;
    for(const m of S.weeklyMissions){
      if(m.type===type&&!m.claimed){m.progress=Math.min(m.target,(m.progress||0)+amount);changed=true;}
    }
    if(changed&&tab==="missions") renderMissions();
  };

  // A experiência do pet Coruja e os pontos de habilidade são integrados ao XP atual.
  const addXpBase = addXp;
  addXp = function(n){
    const before=S.level, owl=petLevel("owl")>0;
    addXpBase(Math.max(0,Math.round(n*(owl?1.2:1)*(1+(S.activeBiome==="sky"?.08:0))*(1+Math.max(0,Number(S.rebirths)||0)*0.06))));
    const gained=S.level-before;
    if(gained>0){ const points=gained*3; S.skillPoints=(S.skillPoints||0)+points; toast(`🌟 Você recebeu ${points} pontos de habilidade!`); }
    checkAchievements();
  };
  const growMultBase = growMult;
  growMult = function(i){
    let mult=growMultBase(i);
    const bee=petLevel("bee"),bot=(S.skills.botanist||0);
    if(bee) mult*=1+Math.min(.25,bee*.05);
    if(bot) mult*=1+bot*.04;
    if(structureNear("irrigator",i,2+Math.floor((S.upgrades?.irrigation||0)/5))) mult*=1.15+(S.upgrades?.irrigation||0)*0.025;
    mult*=1+(S.upgrades?.growth||0)*0.035;if(wk!=="sun")mult*=1+(S.upgrades?.weatherBoost||0)*0.02;
    if(S.activeBiome==="ocean"&&wk==="rain")mult*=1.2;
    if(S.activeBiome==="volcano")mult*=1.05;
    if(S.activeBiome==="candy")mult*=.97;
    const owner=F.t[i]&&F.t[i].owner;
    if(owner&&slowUntil[owner]>Date.now()) mult*=.5;
    if(S.activeBiome==="greenhouse" && wk==="rain") mult/=2; // estufa não recebe o bônus climático normal
    return Math.max(.25,Math.min(GROW_CAP,mult)) * (1 + Math.max(0,Number(S.rebirths)||0)*0.025);
  };
  rollMut = function(i){
    const frog=petLevel("frog"), alchemy=S.skills.alchemist||0, mutation=S.upgrades?.mutation||0;
    const p={gold:.025,rainbow:.0025,frozen:.008,giant:.012,electric:.008};
    if(wk==="snow"&&S.activeBiome!=="greenhouse")p.frozen+=.035;
    if(wk==="storm"&&S.activeBiome!=="greenhouse")p.electric+=.035;
    if(wk==="rainbow")p.rainbow+=.025;
    if(S.activeBiome==="enchanted")p.rainbow+=.006;
    if(S.activeBiome==="winter")p.frozen+=.025;
    if(S.activeBiome==="volcano")p.electric+=.02;
    if(S.activeBiome==="crystal")p.gold+=.025;
    if(S.activeBiome==="marsh")p.gold+=.015;
    p.gold+=syn(i).gold+alchemy*.001+mutation*.0005;
    p.rainbow+=mutation*.0015+(S.activeBiome==="sky"?.006:0);
    if(wk==="rain"&&frog)p.gold+=Math.min(.02,frog*.003);
    let r=Math.random(),a=0;
    for(const k of ["rainbow","giant","frozen","electric","gold"]){a+=p[k];if(r<a)return k;}
    return "normal";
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
    if(m.t==="challengeReward"){ toast(`🏆 Desafio concluído! A recompensa foi adicionada ao saldo compartilhado.`); updateUI(); return; }
    if(m.t==="challengeEnd"){ roomChallenge=null; renderMPExtra(); toast(m.message||"Desafio encerrado."); return; }
    if(m.t==="bankState"){ communityBank=m.amount||0; renderMPExtra(); return; }
    if(m.t==="bankReward"){ toast(`🏗️ Projeto comunitário concluído! A recompensa entrou na carteira da equipe.`); updateUI(); return; }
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
    if(crop&&crop.biome&&(!S.unlockedBiomes.includes(crop.biome)||S.activeBiome!==crop.biome)){ toast(`Essa semente só pode ser comprada no bioma ${BIOMES[crop.biome]?.name||crop.biome} desbloqueado e selecionado.`); return; }
    buySeedBase(c,n);
  };
  const clickTileBase = clickTile;
  clickTile = function(i){
    if(fertilizerMode){
      if(role==="client"){fertilizerMode=false;return sendRoomCommand("fertilize",{index:i});}
      const tile=F.t[i]; if(!tile||!tile.crop||tile.stage>=3){toast("Escolha uma planta que ainda esteja crescendo.");return;}
      if(S.fertilizer<1){toast("Você não tem fertilizantes.");fertilizerMode=false;updateUI();return;}
      if(Math.random()>Math.min(.3,(S.upgrades?.fertilizerSaver||0)*.03))S.fertilizer--;else toast("🧪 Composto econômico preservou seu fertilizante!"); tile.prog=tile.grow; tile.stage=3; tile.rdy=Date.now(); fertilizerMode=false; renderFarm(); broadcastFarm(); toast("🧪 Planta fertilizada e pronta para colher!"); updateUI(); save(); return;
    }
    if(placingStructure){
      if(role==="client"){ toast("Estruturas só podem ser colocadas na fazenda do host."); placingStructure=null; return; }
      if(F.t[i]&&F.t[i].crop&&placingStructure!=="irrigator"){ toast("Somente o irrigador pode ficar sobre uma planta."); return; }
      if(S.structures.some(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w))){ toast("Já existe uma estrutura nesse local."); return; }
      S.structures.push({type:placingStructure,x:i%F.w,y:Math.floor(i/F.w)});
      S.structureItems[placingStructure]=Math.max(0,(S.structureItems[placingStructure]||0)-1);
      toast(`${STRUCTURES[placingStructure].name} colocado!`); placingStructure=null; renderFarm(); updateUI(); save(); return;
    }
    const before=S.stats.planted;
    if(F.t[i]&&F.t[i].crop===null&&sel&&CROPS[sel]?.biome&&S.activeBiome!==CROPS[sel].biome){ toast(`Essa planta só cresce no bioma ${BIOMES[CROPS[sel].biome]?.name||CROPS[sel].biome}.`); return; }
    clickTileBase(i);
    if(S.stats.planted>before){ progressMission("plant",1); }
  };
  const clickTileWithPlacement = clickTile;
  clickTile=function(i){
    const x=i%F.w,y=Math.floor(i/F.w);
    if(placingStructure==="remove"){
      const idx=S.structures.findIndex(o=>o.x===x&&o.y===y);
      if(idx<0){toast("Não há decoração neste canteiro.");return;}
      const [removed]=S.structures.splice(idx,1);
      S.structureItems[removed.type]=(S.structureItems[removed.type]||0)+1;
      placingStructure=null; toast(`${STRUCTURES[removed.type]?.name||"Decoração"} voltou ao inventário.`); renderFarm(); updateUI(); save(); return;
    }
    if(!placingStructure&&!F.t[i]?.crop&&hasStructureAt(x,y)){toast("Este espaço já tem uma decoração. Remova-a na aba Decorações para plantar aqui.");return;}
    return clickTileWithPlacement(i);
  };
  function hasStructureAt(x,y){ return S.structures.some(o=>o.x===x&&o.y===y); }
  const renderTileBase = renderTile;
  renderTile = function(i){
    renderTileBase(i);
    const tile=tiles[i]; if(!tile) return;
    const st=S.structures.find(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w));
    if(st){ const icon=document.createElement("span"); icon.className="structure-mark structure-"+st.type; icon.textContent=STRUCTURES[st.type]?.emoji||"🏡"; tile.appendChild(icon); }
  };
  const updateUIBase = updateUI;
  updateUI = function(){
    const current=tab;
    const extras=["pets","skills","biomes","workshop","missions","decor","rebirth"];
    if(extras.includes(tab)) tab="shop";
    updateUIBase();
    tab=current;
    if(current==="pets") renderPets();
    else if(current==="skills") renderSkills();
    else if(current==="rebirth") renderRebirth();
    else if(current==="biomes") renderBiomes();
    else if(current==="workshop") renderWorkshop();
    else if(current==="missions") renderMissions();
    else if(current==="decor") renderDecor();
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
    if(!SKILLS[k]||S.skillPoints<1||S.skills[k]>=10){ toast("Pontos insuficientes ou habilidade no máximo."); return; }
    S.skills[k]++; S.skillPoints--; toast(`${SKILLS[k].name} melhorado para o nível ${S.skills[k]}!`); beep(700); updateUI(); save();
  }
  function resetSkills(){
    const spent=Object.values(S.skills).reduce((a,b)=>a+b,0), cost=spent*1000;
    if(!spent){ toast("Você ainda não gastou pontos."); return; }
    if(S.coins<cost){ toast(`Redefinir custa 💰${money(cost)}.`); return; }
    if(!confirm(`Redefinir habilidades por 💰${money(cost)}?`)) return;
    S.coins-=cost; S.skillPoints+=spent; S.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0])); updateUI(); save();
  }
  function renderSkills(){
    $("tab-skills").innerHTML=`<h3>🌳 Árvore de habilidades</h3><p>⭐ Pontos disponíveis: <b>${S.skillPoints}</b></p>`+Object.entries(SKILLS).map(([k,v])=>`<div class="item"><span>${v.emoji} <b>${v.name}</b> · Nv ${S.skills[k]}/10<br><small>${v.desc}</small></span><button class="small" data-a="skill" data-k="${k}" ${S.skillPoints<1||S.skills[k]>=10?"disabled":""}>Melhorar</button></div>`).join("")+`<p class="hint">Cada nível do jogador concede 3 pontos, permitindo completar toda a árvore. A redefinição custa 1.000 moedas por ponto já gasto.</p><button class="small danger" data-a="resetSkills">Redefinir habilidades</button>`;
  }
  function rebirthChecks(){
    const count=Math.max(0,Number(S.rebirths)||0);
    const plantCrops=Object.values(CROPS).filter(c=>c.seed>0);
    const unlockedPlants=plantCrops.filter(c=>S.level>=c.lv&&(!c.biome||S.unlockedBiomes.includes(c.biome))).length;
    const plantTargetCount=Math.min(plantCrops.length,Math.ceil(plantCrops.length*(.45+Math.min(.55,count*.08))));
    const biomeCount=Object.keys(BIOMES).length, biomeTarget=Math.min(biomeCount,2+count);
    const skillCount=Object.keys(SKILLS).length, skillTarget=Math.min(skillCount,3+count*2);
    const skillsAtMax=Object.keys(SKILLS).filter(k=>(S.skills[k]||0)>=10).length;
    const upgradeMax=Object.values(EXTRA_UPGRADES).reduce((sum,u)=>sum+u.max,0);
    const upgradeLevels=Object.values(S.upgrades||{}).reduce((sum,v)=>sum+Math.max(0,Number(v)||0),0);
    const upgradeTarget=Math.min(upgradeMax,5+count*3);
    const levelTarget=Math.min(50,45+count);
    const moneyTarget=Math.round(7500000*Math.pow(count+1,1.35));
    const harvestTarget=100+count*100, orderTarget=3+count*3, plantTarget=50+count*50;
    const biomesUnlocked=S.unlockedBiomes.filter(x=>BIOMES[x]).length;
    return [
      {id:"size",label:"Expandir a fazenda até 20×20",ok:S.size>=DIMS.length-1,progress:`${DIMS[S.size]?.[0]||3}×${DIMS[S.size]?.[1]||3} / 20×20`},
      {id:"level",label:`Alcançar nível ${levelTarget}`,ok:S.level>=levelTarget,progress:`Nível ${S.level}/${levelTarget}`},
      {id:"plants",label:`Desbloquear ${plantTargetCount} de ${plantCrops.length} tipos de sementes`,ok:unlockedPlants>=plantTargetCount,progress:`${unlockedPlants}/${plantTargetCount} disponíveis`},
      {id:"biomes",label:`Desbloquear ${biomeTarget} biomas`,ok:biomesUnlocked>=biomeTarget,progress:`${biomesUnlocked}/${biomeTarget} biomas`},
      {id:"skills",label:`Levar ${skillTarget} habilidades ao nível 10`,ok:skillsAtMax>=skillTarget,progress:`${skillsAtMax}/${skillTarget} habilidades no máximo`},
      {id:"upgrades",label:`Comprar ${upgradeTarget} níveis de melhorias avançadas`,ok:upgradeLevels>=upgradeTarget,progress:`${upgradeLevels}/${upgradeTarget} níveis`},
      {id:"coins",label:`Acumular ${money(moneyTarget)} moedas`,ok:S.coins>=moneyTarget,progress:`${money(S.coins)} / ${money(moneyTarget)}`},
      {id:"harvest",label:`Colher ${money(harvestTarget)} plantas nesta temporada`,ok:(S.stats.harvested||0)>=harvestTarget,progress:`${money(S.stats.harvested||0)} / ${money(harvestTarget)}`},
      {id:"orders",label:`Completar ${orderTarget} encomendas nesta temporada`,ok:(S.stats.orders||0)>=orderTarget,progress:`${S.stats.orders||0} / ${orderTarget}`},
      {id:"planted",label:`Plantar ${money(plantTarget)} sementes nesta temporada`,ok:(S.stats.planted||0)>=plantTarget,progress:`${money(S.stats.planted||0)} / ${money(plantTarget)}`}
    ];
  }
  function renderRebirth(){
    const checks=rebirthChecks(),ready=checks.every(x=>x.ok),hostCanAct=role!=="client";
    const count=Math.max(0,Number(S.rebirths)||0);
    const pct=Math.round(checks.filter(x=>x.ok).length/checks.length*100);
    $("tab-rebirth").innerHTML=`<h3>♻️ Renascimento (Rebirth)</h3>
      <div class="rebirth-hero"><div class="rebirth-emblem">♻️</div><div><b>Rebirth #${count+1}</b><small>Você já renasceu ${count} vez(es).</small></div></div>
      <p>Os requisitos aumentam a cada renascimento: você precisará desbloquear mais sementes e biomas, completar mais habilidades e melhorias, além de acumular mais moedas, colheitas, plantios e encomendas. Não existe limite de rebirths.</p>
      <div class="rebirth-progress"><i style="width:${pct}%"></i></div><b>${checks.filter(x=>x.ok).length}/${checks.length} requisitos concluídos</b>
      ${checks.map(x=>`<div class="item rebirth-check"><span>${x.ok?"✅":"🔒"} ${x.label}</span><small>${x.progress}</small></div>`).join("")}
      <h4>✨ Bônus permanentes acumulados</h4>
      <div class="rebirth-boosts"><span>💰 +${count*3.5}% valor de venda</span><span>⭐ +${count*6}% experiência</span><span>🌱 +${count*2.5}% velocidade de crescimento</span><span>♻️ ${count} renascimentos acumulados</span></div>
      <h4>Próximo rebirth adiciona</h4>
      <div class="rebirth-boosts"><span>💰 +3,5% valor de venda</span><span>⭐ +6% experiência</span><span>🌱 +2,5% velocidade de crescimento</span></div>
      <p class="hint">A cada renascimento aumentam também as metas de nível, sementes, biomas, habilidades, melhorias, moedas, colheitas, encomendas e plantio. Ao renascer, moedas, nível, XP, sementes, frutas, melhorias, pets, biomas, decorações, encomendas e tamanho da fazenda voltam ao início. O contador e os bônus permanentes permanecem.</p>
      ${hostCanAct?`<button class="rebirth-button" data-a="rebirth" ${ready?"":"disabled"}>♻️ Fazer rebirth${ready?` · #${count+1}`:" · requisitos pendentes"}</button>`:`<p class="rebirth-host-note">Somente o host pode iniciar o rebirth da fazenda compartilhada. Quando ele fizer, todos os jogadores da sala receberão o novo progresso.</p>`}`;
  }
  function performRebirth(){
    if(role==="client"){toast("Somente o host pode fazer o rebirth da fazenda compartilhada.");return;}
    const checks=rebirthChecks(),missing=checks.filter(x=>!x.ok);
    if(missing.length){toast("Ainda faltam requisitos para o rebirth.");return;}
    const nextCount=(Number(S.rebirths)||0)+1;
    if(!confirm(`Fazer o REBIRTH #${nextCount}?\n\nTodos os jogadores da sala voltarão ao início. Você manterá ${nextCount} rebirth(s) e receberá +3,5% em vendas, +6% de XP e +2,5% de crescimento por rebirth. Os requisitos da próxima temporada serão maiores.`))return;
    const keep={name:S.name,color:S.color,sfx:S.sfx,reduce:S.reduce,rebirths:nextCount};
    const fresh=defState();
    for(const [k,v] of Object.entries(EXTRA_DEFAULTS))fresh[k]=JSON.parse(JSON.stringify(v));
    fresh.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]));
    fresh.skillPoints=0;
    fresh.structureItems=Object.fromEntries(Object.keys(STRUCTURES).map(k=>[k,0]));
    Object.assign(fresh,keep,{v:VER,tut:1});
    for(const key of Object.keys(S))delete S[key];
    Object.assign(S,fresh);
    F=newFarm(DIMS[0][0],DIMS[0][1]);ownFarm=F;sel=null;
    wk="sun";wLeft=0;nextW=60000;mk={crop:null,left:0};nextM=120000;
    if(worldEvent){worldEvent=null;eventButton?.classList.add("hidden");}
    roomChallenge=null;communityBank=0;nextRoomChallenge=Date.now()+300000;nextWorldEvent=Date.now()+50000;lastDogCoin=Date.now()+60000;
    for(const id of Object.keys(slowUntil))delete slowUntil[id];
    if(role==="host")broadcast({t:"rebirthReset",rebirths:nextCount});
    for(const id of Object.keys(book))delete book[id];
    for(const id of Object.keys(players)){
      book[id]={cb:0,hc:0,fz:0};
      players[id]=Object.assign(players[id],{lv:1,coins:S.coins,hv:0,title:""});
    }
    book.host=book.host||{cb:0,hc:0,fz:0};
    S.orders=[];while(S.orders.length<3)genOrder();
    ensureMissions();ensureWeeklyMissions();
    applyBiomeTheme("garden");
    document.body.classList.remove("frenzy","w-rain","w-storm","w-snow","w-fog","w-rainbow","w-meteor");
    document.body.classList.add("w-sun");
    buildGrid();renderFarm();updateHud();updateUI();
    if(role==="host")publishSharedState();else save();
    toast(`♻️ Rebirth #${nextCount} concluído! Seus bônus permanentes aumentaram.`);
  }
  actions.rebirth=performRebirth;
  function unlockBiome(id){
    const b=BIOMES[id]; if(!b)return;
    if(S.unlockedBiomes.includes(id)){ S.activeBiome=id; applyBiomeTheme(id); toast(`${b.name} selecionada!`); updateUI(); save(); return; }
    if(S.level<b.level){ toast(`Requer nível ${b.level}.`); return; }
    if(S.coins<b.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=b.cost; S.unlockedBiomes.push(id); S.activeBiome=id;
    applyBiomeTheme(id);
    toast(`${b.emoji} ${b.name} desbloqueada!`); checkAchievements(); updateUI(); save();
  }
  function renderBiomes(){
    $("tab-biomes").innerHTML=`<h3>🗺️ Biomas</h3><p class="hint">Cada bioma compartilha o progresso do jogador, mas tem vantagens e sementes próprias.</p>`+Object.entries(BIOMES).map(([id,b])=>{
      const unlocked=S.unlockedBiomes.includes(id), active=S.activeBiome===id;
      return `<div class="item"><span>${b.emoji} <b>${b.name}</b>${active?" · ATIVO":""}<br><small>${b.desc}<br>Nível ${b.level} · ${unlocked?"Desbloqueado":"💰"+money(b.cost)}</small></span><button class="small" data-a="biome" data-id="${id}" ${!unlocked&&(S.level<b.level||S.coins<b.cost)?"disabled":""}>${active?"Selecionado":unlocked?"Visitar":"Desbloquear"}</button></div>`;
    }).join("")+`<h3>🌱 Dica de exploração</h3><p>Cada bioma tem sementes exclusivas. Desbloqueie-o, selecione-o e visite a Loja para comprar suas plantas especiais.</p>`;
  }
  function buyStructure(type){
    const d=STRUCTURES[type]; if(!d)return;
    if(S.coins<d.cost){ toast("Moedas insuficientes!"); return; }
    S.coins-=d.cost; S.structureItems[type]=(S.structureItems[type]||0)+1;
    toast(type==="irrigator"?`${d.name} comprado! Você pode posicioná-lo sobre uma planta ou em um canteiro vazio.`:`${d.name} comprado! Escolha um canteiro vazio para posicionar.`); placingStructure=type; updateUI(); save();
  }
  function placeStructure(type){ if((S.structureItems[type]||0)<1){toast("Você não possui esse item.");return;} placingStructure=type; toast(type==="irrigator"?"Clique em qualquer canteiro, inclusive em cima de uma planta, para colocar o irrigador.":`Clique em um canteiro vazio para colocar ${STRUCTURES[type].name}.`); }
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
    for(const j of done){ const r=RECIPES[j.recipe]; addItem(r.output,"normal",1); progressMission("craft",1); toast(`✅ Produção concluída: ${r.name}!`); }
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
    $("tab-workshop").innerHTML=`<h3>🏭 Oficina e estruturas</h3><p class="hint">Compre uma estrutura e clique em "Colocar". Escolha um canteiro; o irrigador também pode ficar em cima de uma planta.</p><div class="item"><span>🧪 Fertilizantes: ${S.fertilizer}<br><small>Deixa uma planta em crescimento pronta para colher.</small></span><button class="small" data-a="fertilizerMode" ${S.fertilizer<1?"disabled":""}>Usar fertilizante</button></div>${structures}<h3>⚙️ Máquinas de produção</h3><p class="hint">Transforme colheitas em produtos de maior valor.</p>${recipes}<h3>⏳ Produções ativas</h3>${jobs||"<p>Nenhuma produção em andamento.</p>"}`;
  }
  function claimMission(id){
    const m=S.missions.find(x=>x.id===id)||S.weeklyMissions.find(x=>x.id===id);
    if(!m||m.claimed||m.progress<m.target)return;
    m.claimed=true; S.coins+=m.reward; addXp(m.xp);
    toast(`Missão concluída! +💰${money(m.reward)} +${m.xp} XP`); beep(900,.2); updateUI(); save();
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
    const makeMission=m=>`<div class="item"><span><b>${esc(m.name)}</b><br><small>${esc(m.desc)} · ${m.progress}/${m.target}<br>Recompensa: 💰${money(m.reward)} + ${m.xp} XP</small><span class="prog"><i style="width:${Math.min(100,m.progress/m.target*100)}%"></i></span></span><button class="small" data-a="missionClaim" data-id="${m.id}" ${m.claimed||m.progress<m.target?"disabled":""}>${m.claimed?"Resgatada":"Resgatar"}</button></div>`;
    const missionHtml=S.missions.map(makeMission).join("");
    const weeklyHtml=S.weeklyMissions.map(makeMission).join("");
    const ach=ACHIEVEMENTS.map(a=>`<div class="item"><span><b>${S.achievements[a.id]?"🏆":"🔒"} ${a.name}</b><br><small>${a.desc}${S.achievements[a.id]?" · Título: "+a.title:""}</small></span><b>${S.achievements[a.id]?"Concluída":"Pendente"}</b></div>`).join("");
    const titleOptions=["",...S.titles].map(t=>`<option value="${esc(t)}" ${S.activeTitle===t?"selected":""}>${t?"["+esc(t)+"]":"Sem título"}</option>`).join("");
    $("tab-missions").innerHTML=`<h3>📋 Missões diárias</h3><p class="hint">As missões diárias são renovadas a cada dia.</p>${missionHtml}<h3>🗓️ Missões semanais</h3><p class="hint">As missões semanais são renovadas na segunda-feira. Complete várias para ganhar recompensas maiores.</p>${weeklyHtml}<h3>🎡 Roleta diária</h3><div class="item"><span>Gire uma vez por dia e ganhe moedas, XP, fertilizantes ou sementes.</span><button class="small" data-a="spin" ${S.lastDailySpin===dayKey()?"disabled":""}>${S.lastDailySpin===dayKey()?"Volte amanhã":"Girar grátis"}</button></div><h3>🏆 Conquistas</h3>${ach}<h3>🏷️ Título no chat</h3><div class="item"><span>Escolha um título já desbloqueado.</span><span class="btns"><select id="titleSelect">${titleOptions}</select><button class="small" data-a="titleApply">Aplicar</button></span></div>`;
    const select=$("titleSelect"); if(select) select.value=S.activeTitle||"";
  }
  function renderMPExtra(){
    const el=$("mpExtra"); if(!el)return;
    const challenge=roomChallenge;
    let ch="<p class='hint'>Os desafios de sala aparecem a cada 5 minutos quando há mais de um jogador conectado.</p>";
    if(challenge){
      const remaining=Math.max(0,Math.ceil((challenge.ends-Date.now())/1000));
      const goalLabel=challenge.goal==="mutation"?"mutações especiais":challenge.goal==="gold"?"plantas douradas":challenge.goal==="crop"?(CROPS[challenge.crop]?.n||"produto específico"):"colheitas";
      if(challenge.mode==="coop") ch=`<div class="item"><span>🤝 <b>${esc(challenge.name)}</b><br><small>Objetivo: ${goalLabel} · Progresso coletivo: ${challenge.total}/${challenge.target} · ${remaining}s</small></span><b>💰${money(challenge.reward)}</b></div>`;
      else ch=`<div class="item"><span>🏁 <b>${esc(challenge.name)}</b><br><small>Objetivo: ${goalLabel} · Sua pontuação: ${(challenge.progress||{})[myId]||0}/${challenge.target} · ${remaining}s</small></span><b>💰${money(challenge.reward)}</b></div>`;
    }
    const others=Object.entries(players).filter(([id])=>id!==myId).map(([id,p])=>`<div class="item"><span>${esc(p.name)}</span><button class="small danger" data-a="sabotage" data-target="${id}" ${S.coins<250?"disabled":""}>🌀 Travessura · 250</button></div>`).join("");
    el.innerHTML=`<h3>🎯 Desafios da sala</h3>${ch}<h3>🌀 Loja de travessuras</h3><p class="hint">Atrase a horta de um amigo por 10 segundos. Custa 250 moedas.</p>${others||"<p class='hint'>Entre com um amigo para liberar as travessuras.</p>"}<h3>🏦 Banco comunitário</h3><div class="item"><span>Meta coletiva: 💰10.000<br><small>Saldo da sala: 💰${money(communityBank)}</small></span><span class="btns"><button class="small" data-a="contribute" data-value="100">+100</button><button class="small" data-a="contribute" data-value="500">+500</button></span></div><p class="hint">A contribuição é voluntária. Ao atingir a meta, os participantes conectados recebem uma recompensa.</p><p class="hint">Tempo nesta sala: ${Math.floor(S.roomSeconds/60)} min · Recompensas recebidas: ${S.roomRewardsClaimed}</p>`;
  }
  function startRoomChallenge(){
    const variants=[
      {mode:"coop",goal:"harvest",name:"Colheita comunitária",total:0,target:35,reward:1800},
      {mode:"coop",goal:"mutation",name:"Caça às mutações",total:0,target:5,reward:3200},
      {mode:"race",goal:"crop",name:"Corrida da cenoura",crop:"carrot",progress:{},target:8,reward:2400},
      {mode:"race",goal:"gold",name:"Caçadores de ouro",progress:{},target:3,reward:4000},
      {mode:"race",goal:"harvest",name:"Maratona da colheita",progress:{},target:25,reward:3000}
    ];
    roomChallenge=Object.assign(rnd(variants),{ends:Date.now()+60000});
    broadcast({t:"challengeState",challenge:roomChallenge}); renderMPExtra();
    addChat("Sala","#888",`Novo desafio: ${roomChallenge.name}!`);
  }
  function finishChallenge(message){ roomChallenge=null; broadcast({t:"challengeEnd",message}); renderMPExtra(); }
  function winChallenge(id){
    if(!roomChallenge)return;
    const reward=roomChallenge.reward, xp=100;
    // A carteira é da equipe: qualquer vitória credita uma única vez no saldo do host.
    S.coins+=reward; addXp(xp); progressMission("challenge",1);
    finishChallenge(`${players[id]?.name||"Jogador"} venceu! A equipe recebeu 💰${money(reward)}.`);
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
    const tile=(m.t==="harvest"&&F.t[m.i|0])?F.t[m.i|0]:null;
    const validHarvest=!!(tile&&tile.crop&&tile.stage===3);
    const crop=validHarvest?tile.crop:null, mutation=validHarvest?tile.mut:"normal";
    hostApplyBase(m);
    if(validHarvest&&roomChallenge){
      const goal=roomChallenge.goal||"harvest";
      const qualifies=goal==="harvest" || (goal==="crop"&&crop===roomChallenge.crop) || (goal==="gold"&&mutation==="gold") || (goal==="mutation"&&mutation!=="normal");
      if(qualifies&&roomChallenge.mode==="coop"){
        roomChallenge.total++;
        if(roomChallenge.total>=roomChallenge.target){
          S.coins+=roomChallenge.reward; addXp(100); progressMission("challenge",1);
          for(const [id,c] of Object.entries(conns)){if(c.open)c.send({t:"challengeReward",coins:roomChallenge.reward,xp:100});}
          finishChallenge("A sala venceu o desafio cooperativo! Todos receberam a recompensa.");
        } else broadcast({t:"challengeState",challenge:roomChallenge});
      } else if(qualifies&&roomChallenge.mode==="race"){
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
    eventButton.style.left="50%"; eventButton.style.top="12px"; eventButton.style.transform="translateX(-50%)";
    setTimeout(()=>{ if(worldEvent&&Date.now()>=worldEvent.ends){worldEvent=null;eventButton.classList.add("hidden");}},9100);
  }
  eventButton?.addEventListener("click",()=>{
    if(!worldEvent||Date.now()>worldEvent.ends)return;
    const kind=worldEvent.kind; worldEvent=null; eventButton.classList.add("hidden");
    const reward=Math.round((kind==="balloon"?250:kind==="rabbit"?120:180)+Math.random()*250);
    S.coins+=reward; addXp(kind==="balloon"?25:12); progressMission("event",1);
    if(Math.random()<.12){ const c=rnd(Object.values(CROPS).filter(x=>x.r==="rare"||x.r==="epic")); S.seeds[c.id]=(S.seeds[c.id]||0)+1; toast(`🎁 Evento concluído! +💰${money(reward)} e uma semente ${c.n}!`); }
    else if(Math.random()<.18){ S.fertilizer=(S.fertilizer||0)+1; toast(`🎁 Evento concluído! +💰${money(reward)} e um fertilizante!`); }
    else toast(`🎉 Boa! Você capturou o evento e ganhou 💰${money(reward)}!`);
    beep(1000,.2,"triangle"); updateUI(); save();
  });

  // Tarefas periódicas: incubação, produção, cachorro, eventos e recompensas de sala.
  setInterval(()=>{
    if(role==="client")return;
    hatchEgg(); finishJobs();
    const dog=petLevel("dog");
    if(dog&&Date.now()>=lastDogCoin){
      lastDogCoin=Date.now()+90000; const found=Math.round((15+Math.random()*25)*dog); S.coins+=found;
      toast(`🐶 Seu cachorro desenterrou 💰${money(found)}!`); floatText("+"+money(found),$("coins"),"#ffd54a"); updateUI(); save();
    }
    if(Date.now()>=nextWorldEvent&&!worldEvent){ spawnWorldEvent(); nextWorldEvent=Date.now()+55000+Math.random()*60000; }
  },1000);
  setInterval(()=>{
    if(role==="host"&&!document.hidden){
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

  // ===== SISTEMAS PENDENTES: TROCAS, VISITAS, DECORAÇÕES E MISSÕES SEMANAIS =====

  function safeOffer(raw){
    const out={coins:Math.max(0,Math.min(10000000,Math.floor(Number(raw&&raw.coins)||0))),asset:null};
    const a=raw&&raw.asset;
    if(a&&a.kind==="seed"&&CROPS[a.id]&&CROPS[a.id].seed>0){
      out.asset={kind:"seed",id:a.id,qty:Math.max(1,Math.min(999,Math.floor(Number(a.qty)||1)))};
    }else if(a&&a.kind==="item"&&typeof a.key==="string"){
      const parsed=parseKey(a.key), product=CROPS[parsed.c]||GOODS[parsed.c];
      if(product&&MUT[parsed.m]&&Number.isFinite(parsed.x)&&parsed.x>0&&parsed.x<=10){
        out.asset={kind:"item",key:a.key,qty:Math.max(1,Math.min(999,Math.floor(Number(a.qty)||1)))};
      }
    }
    return out;
  }
  function offerHasValue(o){return !!(o&&(o.coins>0||o.asset));}
  function canPayOffer(raw){
    const o=safeOffer(raw);
    if(S.coins<o.coins)return false;
    if(!o.asset)return true;
    return o.asset.kind==="seed"?(S.seeds[o.asset.id]||0)>=o.asset.qty:(S.items[o.asset.key]||0)>=o.asset.qty;
  }
  function debitOffer(raw){
    const o=safeOffer(raw);
    if(!canPayOffer(o))return false;
    S.coins-=o.coins;
    if(o.asset){
      if(o.asset.kind==="seed"){
        S.seeds[o.asset.id]-=o.asset.qty;
        if(S.seeds[o.asset.id]<=0)delete S.seeds[o.asset.id];
      }else{
        S.items[o.asset.key]-=o.asset.qty;
        if(S.items[o.asset.key]<=0)delete S.items[o.asset.key];
      }
    }
    return true;
  }
  function creditOffer(raw){
    const o=safeOffer(raw); S.coins+=o.coins;
    if(o.asset){
      if(o.asset.kind==="seed")S.seeds[o.asset.id]=(S.seeds[o.asset.id]||0)+o.asset.qty;
      else S.items[o.asset.key]=(S.items[o.asset.key]||0)+o.asset.qty;
    }
  }
  function sameOffer(a,b){return JSON.stringify(safeOffer(a))===JSON.stringify(safeOffer(b));}
  function offerText(raw){
    const o=safeOffer(raw), parts=[];
    if(o.coins)parts.push(`💰${money(o.coins)}`);
    if(o.asset){
      if(o.asset.kind==="seed")parts.push(`${CROPS[o.asset.id].e} ${CROPS[o.asset.id].n} x${o.asset.qty} (sementes)`);
      else {const q=parseKey(o.asset.key),p=CROPS[q.c]||GOODS[q.c];parts.push(`${p.e}${MUT[q.m].i} ${p.n} x${o.asset.qty}`);}
    }
    return parts.join(" + ")||"Nada";
  }
  function tradeAssetOptions(){
    let h='<option value="">Sem item</option>';
    Object.entries(S.seeds).filter(([id,n])=>n>0&&CROPS[id]&&CROPS[id].seed>0).forEach(([id,n])=>{h+=`<option value="seed:${id}">${CROPS[id].e} ${CROPS[id].n} · sementes x${n}</option>`;});
    Object.entries(S.items).filter(([,n])=>n>0).forEach(([key,n])=>{
      const q=parseKey(key),p=CROPS[q.c]||GOODS[q.c];if(!p||!MUT[q.m])return;
      h+=`<option value="item:${encodeURIComponent(key)}">${p.e}${MUT[q.m].i} ${p.n} · x${n}</option>`;
    });
    return h;
  }
  function readOffer(prefix){
    const select=$(`${prefix}-asset`),qtyEl=$(`${prefix}-qty`),coinsEl=$(`${prefix}-coins`);
    if(!select||!coinsEl)return null;
    const val=select.value,qty=Math.max(1,Math.min(999,Math.floor(Number(qtyEl?.value)||1)));
    let asset=null;
    if(val.startsWith("seed:"))asset={kind:"seed",id:val.slice(5),qty};
    else if(val.startsWith("item:"))asset={kind:"item",key:decodeURIComponent(val.slice(5)),qty};
    const offer=safeOffer({asset,coins:coinsEl.value});
    return offer;
  }
  function offerControls(prefix){
    return `<div class="trade-controls"><label>Item oferecido<select id="${prefix}-asset">${tradeAssetOptions()}</select></label><label>Quantidade<input id="${prefix}-qty" type="number" min="1" max="999" value="1"></label><label>Moedas<input id="${prefix}-coins" type="number" min="0" max="10000000" value="0"></label></div>`;
  }
  function sendRoomPacket(target,packet){
    if(role==="solo"){toast("Entre em uma sala multiplayer para usar este recurso.");return false;}
    const msg=Object.assign({},packet,{from:myId,to:target});
    if(role==="host"){
      if(target==="host"){receiveRoomPacket(msg,"host");return true;}
      if(conns[target]&&conns[target].open){conns[target].send({t:"roomRelay",from:"host",packet:msg});return true;}
    }else if(role==="client"&&hostConn&&hostConn.open){hostConn.send({t:"roomRelay",to:target,packet:msg});return true;}
    toast("Jogador desconectado ou não encontrado.");return false;
  }
  function makeVisitSnapshot(){
    const farm=ownFarm||F,tiles=(farm.t||[]).slice(0,400).map(t=>({crop:CROPS[t.crop]?t.crop:null,stage:Math.max(0,Math.min(3,t.stage||0)),mut:MUT[t.mut]?t.mut:"normal"}));
    return {w:Math.max(1,Math.min(20,farm.w||6)),h:Math.max(1,Math.min(20,farm.h||6)),tiles,biome:S.activeBiome||"garden",structures:(S.structures||[]).slice(0,100).filter(o=>STRUCTURES[o.type]&&Number.isInteger(o.x)&&Number.isInteger(o.y)).map(o=>({type:o.type,x:o.x,y:o.y})),name:S.name,level:S.level,title:S.activeTitle||""};
  }
  let visitOverlay=null;
  function closeVisit(){if(visitOverlay){visitOverlay.remove();visitOverlay=null;}}
  function showVisit(snapshot,visitorName){
    closeVisit();
    const snap=snapshot||{},w=Math.max(1,Math.min(20,Math.floor(snap.w)||3)),h=Math.max(1,Math.min(20,Math.floor(snap.h)||3));
    const validTiles=Array.isArray(snap.tiles)?snap.tiles.slice(0,w*h):[];
    const decor=Array.isArray(snap.structures)?snap.structures.slice(0,100):[];
    visitOverlay=document.createElement("div");visitOverlay.className="visit-overlay";
    const biomeName=BIOMES[snap.biome]?.name||"Horta Principal";
    const title=esc(String(snap.name||visitorName||"Jogador").slice(0,20));
    visitOverlay.innerHTML=`<div class="visit-card"><div class="visit-head"><div><b>🏡 Visitando: ${title}</b><small>${biomeName} · Nível ${Math.max(1,Math.floor(snap.level)||1)} ${snap.title?" · ["+esc(String(snap.title).slice(0,30))+"]":""}</small></div><button type="button" class="small" id="closeVisitBtn">Fechar ✕</button></div><div class="visit-grid" style="grid-template-columns:repeat(${w},minmax(0,1fr))"></div><p class="hint">Modo de visita: somente visualização. Você não pode plantar, colher ou alterar esta fazenda.</p></div>`;
    const grid=visitOverlay.querySelector(".visit-grid");
    for(let i=0;i<w*h;i++){
      const t=validTiles[i]||{},crop=CROPS[t.crop],deco=decor.find(o=>o.x===i%w&&o.y===Math.floor(i/w));
      const cell=document.createElement("div");cell.className="visit-tile";
      if(crop){cell.textContent=t.stage>=3?crop.e:t.stage===2?"🌿":"🌱";if(t.mut&&t.mut!=="normal")cell.classList.add("m-"+t.mut);cell.title=crop.n+(MUT[t.mut]?.n?" · "+MUT[t.mut].n:"");}
      else if(deco){cell.textContent=STRUCTURES[deco.type]?.emoji||"🏡";cell.title=STRUCTURES[deco.type]?.name||"Decoração";}
      else cell.textContent="";
      grid.appendChild(cell);
    }
    document.body.appendChild(visitOverlay);visitOverlay.querySelector("#closeVisitBtn").addEventListener("click",closeVisit);
    visitOverlay.addEventListener("click",e=>{if(e.target===visitOverlay)closeVisit();});
  }
  function receiveRoomPacket(packet,senderId){
    if(!packet||typeof packet!=="object"||packet.to!==myId)return;
    const from=String(senderId||packet.from||"");
    if(!from||from===myId)return;
    const known=players[from];
    if(packet.t==="tradeInvite"){
      if(!known||!packet.id||S.tradeInbox.some(x=>x.id===packet.id)||S.tradeLedger.includes("recv:"+packet.id))return;
      S.tradeInbox.push({id:String(packet.id).slice(0,80),from,fromName:known.name,offer:safeOffer(packet.offer),status:"open",created:Date.now()});
      toast(`🤝 ${known.name} enviou uma proposta de troca.`);renderMPExtra();save();return;
    }
    if(packet.t==="tradeCounter"){
      const trade=S.tradeOutbox[packet.id];if(!trade||trade.target!==from||trade.status!=="waiting")return;
      trade.counterOffer=safeOffer(packet.offer);trade.status="countered";trade.updated=Date.now();toast("🤝 Você recebeu uma contraproposta. Confira antes de confirmar.");renderMPExtra();save();return;
    }
    if(packet.t==="tradeCommit"){
      const ledger="recv:"+packet.id;
      if(S.tradeLedger.includes(ledger)){sendRoomPacket(from,{t:"tradeDone",id:packet.id,received:safeOffer(packet.toOffer)});return;}
      const incoming=S.tradeInbox.find(x=>x.id===packet.id&&x.from===from);
      if(!incoming||incoming.status!=="countered"||!sameOffer(incoming.offer,packet.fromOffer)||!sameOffer(incoming.myOffer,packet.toOffer)){
        sendRoomPacket(from,{t:"tradeFail",id:packet.id,reason:"A proposta mudou ou expirou."});
        if(incoming){incoming.status="open";delete incoming.myOffer;renderMPExtra();save();}
        return;
      }
      const theirs=safeOffer(packet.fromOffer),mine=safeOffer(packet.toOffer);
      if(!canPayOffer(mine)){
        sendRoomPacket(from,{t:"tradeFail",id:packet.id,reason:"Você não possui mais os itens ou moedas da contraproposta."});
        incoming.status="open";delete incoming.myOffer;renderMPExtra();save();return;
      }
      debitOffer(mine);creditOffer(theirs);S.tradeLedger.push(ledger);S.tradeLedger=S.tradeLedger.slice(-200);
      S.tradeInbox=S.tradeInbox.filter(x=>x.id!==packet.id);S.tradeHistory.unshift({id:packet.id,text:`Troca concluída com ${known?.name||"jogador"}`,date:Date.now()});
      sendRoomPacket(from,{t:"tradeDone",id:packet.id,received:mine});toast("✅ Troca concluída! Seus itens foram atualizados.");updateUI();save();renderMPExtra();return;
    }
    if(packet.t==="tradeDone"){
      const trade=S.tradeOutbox[packet.id];if(!trade||trade.target!==from||trade.status!=="commit")return;
      const ledger="sent:"+packet.id;if(!S.tradeLedger.includes(ledger)){creditOffer(packet.received||trade.counterOffer);S.tradeLedger.push(ledger);S.tradeLedger=S.tradeLedger.slice(-200);}
      delete S.tradeOutbox[packet.id];S.tradeHistory.unshift({id:packet.id,text:`Troca concluída com ${known?.name||"jogador"}`,date:Date.now()});toast("✅ A troca foi concluída com sucesso!");updateUI();save();renderMPExtra();return;
    }
    if(packet.t==="tradeFail"){
      const trade=S.tradeOutbox[packet.id];if(!trade||trade.target!==from)return;
      if(trade.status==="commit"&&!S.tradeLedger.includes("refund:"+packet.id)){creditOffer(trade.offer);S.tradeLedger.push("refund:"+packet.id);}
      delete S.tradeOutbox[packet.id];toast("Troca não concluída: "+String(packet.reason||"não foi possível validar a oferta."));updateUI();save();renderMPExtra();return;
    }
    if(packet.t==="tradeDecline"){
      if(S.tradeOutbox[packet.id]?.target===from){delete S.tradeOutbox[packet.id];toast(`${known?.name||"O jogador"} recusou a troca.`);renderMPExtra();save();}return;
    }
    if(packet.t==="tradeCancel"){
      S.tradeInbox=S.tradeInbox.filter(x=>!(x.id===packet.id&&x.from===from));
      renderMPExtra();save();return;
    }
    if(packet.t==="visitRequest"){
      if(!known||S.visitRequests.some(x=>x.from===from))return;
      S.visitRequests.push({from,name:known.name,created:Date.now()});toast(`🏡 ${known.name} quer visitar sua fazenda.`);renderMPExtra();save();return;
    }
    if(packet.t==="visitSnapshot"){
      const snap=packet.snapshot;if(!snap||!Array.isArray(snap.tiles))return;
      S.visitRequests=S.visitRequests.filter(x=>!(x.outgoing&&x.target===from));
      showVisit(snap,known?.name||"Jogador");progressMission("visit",1);save();renderMPExtra();return;
    }
    if(packet.t==="visitDecline"){
      S.visitRequests=S.visitRequests.filter(x=>!(x.outgoing&&x.target===from));
      toast(`${known?.name||"O jogador"} não aceitou a visita.`);renderMPExtra();save();return;
    }
  }
  roomPacketHandler=receiveRoomPacket;

  // Intercepta o envelope encaminhado pelo host sem misturar mensagens sociais com o estado da horta.
  const handleRoomRelayBase=handle;
  handle=function(m){
    if(m&&m.t==="roomRelay"){
      const packet=m.packet||{};receiveRoomPacket(packet,packet.from||m.from);return;
    }
    if(m&&m.t==="rebirthReset"){
      roomChallenge=null;communityBank=0;worldEvent=null;eventButton?.classList.add("hidden");
      for(const id of Object.keys(slowUntil))delete slowUntil[id];
      // O rebirth da sala também reinicia o save individual dos participantes conectados.
      if(role==="client"&&personalRoomBackup){
        const keep={name:personalRoomBackup.state.name,color:personalRoomBackup.state.color,sfx:personalRoomBackup.state.sfx,reduce:personalRoomBackup.state.reduce};
        const fresh=defState();
        for(const [k,v] of Object.entries(EXTRA_DEFAULTS))fresh[k]=JSON.parse(JSON.stringify(v));
        fresh.skills=Object.fromEntries(Object.keys(SKILLS).map(k=>[k,0]));
        fresh.structureItems=Object.fromEntries(Object.keys(STRUCTURES).map(k=>[k,0]));
        Object.assign(fresh,keep,{rebirths:Math.max(0,Number(m.rebirths)||0),tut:1});
        personalRoomBackup={state:fresh,farm:newFarm(3,3)};
        save();
      }
      renderMPExtra();return;
    }
    handleRoomRelayBase(m);
  };

  function beginTrade(target){
    if(role==="solo"||!target||target===myId||!players[target]){toast("Escolha um jogador conectado.");return;}
    const offer=readOffer("tradeOffer");
    if(!offer||!offerHasValue(offer)){toast("Escolha pelo menos um item ou uma quantidade de moedas.");return;}
    if(!canPayOffer(offer)){toast("Você não possui o que está oferecendo.");return;}
    const id="trade-"+Date.now().toString(36)+"-"+Math.floor(Math.random()*1e6).toString(36);
    S.tradeOutbox[id]={id,target,targetName:players[target].name,offer,status:"waiting",created:Date.now()};
    if(sendRoomPacket(target,{t:"tradeInvite",id,offer})){toast(`Proposta enviada para ${players[target].name}.`);updateUI();save();renderMPExtra();}
    else delete S.tradeOutbox[id];
  }
  function counterTrade(id){
    const incoming=S.tradeInbox.find(x=>x.id===id);if(!incoming||incoming.status!=="open")return;
    const offer=readOffer("counter-"+id);if(!offer||!offerHasValue(offer)){toast("Ofereça algum item ou moedas para continuar.");return;}
    if(!canPayOffer(offer)){toast("Você não possui essa contraproposta.");return;}
    incoming.myOffer=offer;incoming.status="countered";
    if(sendRoomPacket(incoming.from,{t:"tradeCounter",id,offer})){toast("Contraproposta enviada. Aguarde a confirmação do outro jogador.");save();renderMPExtra();}
    else incoming.status="open";
  }
  function confirmTrade(id){
    const trade=S.tradeOutbox[id];if(!trade||trade.status!=="countered"||!trade.counterOffer)return;
    if(!canPayOffer(trade.offer)){toast("Você não possui mais a oferta original.");return;}
    if(!debitOffer(trade.offer)){toast("Não foi possível reservar sua oferta.");return;}
    trade.status="commit";trade.updated=Date.now();
    const ok=sendRoomPacket(trade.target,{t:"tradeCommit",id,fromOffer:trade.offer,toOffer:trade.counterOffer});
    if(!ok){creditOffer(trade.offer);delete S.tradeOutbox[id];toast("Não foi possível enviar a confirmação. Sua oferta foi devolvida.");}
    else toast("Oferta reservada. Aguardando confirmação final do outro jogador.");
    updateUI();save();renderMPExtra();
  }
  function declineTrade(id){
    const incoming=S.tradeInbox.find(x=>x.id===id);if(!incoming)return;
    sendRoomPacket(incoming.from,{t:"tradeDecline",id});S.tradeInbox=S.tradeInbox.filter(x=>x.id!==id);renderMPExtra();save();
  }
  function cancelTrade(id){
    const trade=S.tradeOutbox[id];if(!trade)return;
    if(trade.status==="commit"){toast("A troca já foi enviada para confirmação. Aguarde a resposta para evitar duplicação de itens.");return;}
    sendRoomPacket(trade.target,{t:"tradeCancel",id});
    delete S.tradeOutbox[id];renderMPExtra();save();
  }
  function retryTrade(id){
    const trade=S.tradeOutbox[id];if(!trade||trade.status!=="commit")return;
    sendRoomPacket(trade.target,{t:"tradeCommit",id,fromOffer:trade.offer,toOffer:trade.counterOffer});toast("Confirmação reenviada com o mesmo código de troca.");
  }
  function requestVisit(target){
    if(role==="solo"||!target||target===myId||!players[target]){toast("Escolha um amigo conectado para visitar.");return;}
    if(S.visitRequests.some(x=>x.target===target)){toast("Você já enviou um pedido para esse jogador.");return;}
    if(sendRoomPacket(target,{t:"visitRequest"})){S.visitRequests.push({target,name:players[target].name,outgoing:true,created:Date.now()});toast(`Pedido de visita enviado para ${players[target].name}.`);renderMPExtra();save();}
  }
  function acceptVisit(from){
    const req=S.visitRequests.find(x=>x.from===from);if(!req)return;
    S.visitRequests=S.visitRequests.filter(x=>x.from!==from);
    sendRoomPacket(from,{t:"visitSnapshot",snapshot:makeVisitSnapshot()});toast(`Você permitiu que ${req.name} visitasse sua fazenda.`);renderMPExtra();save();
  }
  function declineVisit(from){
    const req=S.visitRequests.find(x=>x.from===from);if(!req)return;
    S.visitRequests=S.visitRequests.filter(x=>x.from!==from);sendRoomPacket(from,{t:"visitDecline"});renderMPExtra();save();
  }
  function renderDecor(){
    const keys=Object.keys(STRUCTURES).filter(k=>!['irrigator','scarecrow'].includes(k));
    const list=keys.map(k=>{const d=STRUCTURES[k],owned=S.structureItems[k]||0,placed=S.structures.filter(o=>o.type===k).length;
      return `<div class="item"><span>${d.emoji} <b>${d.name}</b><br><small>${d.desc}<br>Em estoque: ${owned} · Colocados: ${placed} · 💰${money(d.cost)}</small></span><span class="btns"><button class="small" data-a="decorBuy" data-k="${k}" ${S.coins<d.cost?"disabled":""}>Comprar</button><button class="small" data-a="decorPlace" data-k="${k}" ${owned<1?"disabled":""}>Colocar</button></span></div>`;
    }).join("");
    const placed=S.structures.map((o,i)=>`<div class="item"><span>${STRUCTURES[o.type]?.emoji||"🏡"} ${STRUCTURES[o.type]?.name||"Decoração"} · posição ${o.x+1}, ${o.y+1}</span></div>`).join("");
    $("tab-decor").innerHTML=`<h3>🎨 Personalização da fazenda</h3><p class="hint">Compre uma decoração e escolha um espaço vazio. Para mover uma peça, use o modo de remoção e coloque-a novamente.</p>${list}<h3>🧹 Decorações colocadas</h3>${placed||"<p>Nenhuma decoração colocada.</p>"}<button class="small danger" data-a="structureRemoveMode" ${S.structures.length?"":"disabled"}>Remover uma decoração</button>`;
  }
  function renderSocialPanel(){
    const el=$("mpExtra");if(!el)return;
    const connected=Object.entries(players).filter(([id])=>id!==myId);
    const targetOptions=connected.map(([id,p])=>`<option value="${esc(id)}">${esc(p.name)} · Nv ${p.lv||1}</option>`).join("");
    const incomingTrades=S.tradeInbox.filter(x=>x.status==="open"||x.status==="countered").map(x=>`<div class="item"><div><b>🤝 ${esc(x.fromName||players[x.from]?.name||"Jogador")}</b><br><small>Oferece: ${esc(offerText(x.offer))}</small>${x.status==="countered"?"<br><small>Contraproposta enviada; aguardando confirmação.</small>":offerControls("counter-"+esc(x.id))}</div><span class="btns">${x.status==="open"?`<button class="small" data-a="tradeCounter" data-id="${esc(x.id)}">Enviar contraproposta</button>`:""}<button class="small danger" data-a="tradeDecline" data-id="${esc(x.id)}">Recusar</button></span></div>`).join("");
    const outgoing=Object.values(S.tradeOutbox).map(t=>`<div class="item"><div><b>Para ${esc(t.targetName||players[t.target]?.name||"jogador")}</b><br><small>Sua oferta: ${esc(offerText(t.offer))}</small>${t.status==="countered"?`<br><small>Contraproposta: ${esc(offerText(t.counterOffer))}</small>`:t.status==="commit"?"<br><small>Oferta reservada; aguardando o outro jogador.</small>":"<br><small>Aguardando contraproposta.</small>"}</div><span class="btns">${t.status==="countered"?`<button class="small" data-a="tradeConfirm" data-id="${esc(t.id)}">Confirmar troca</button>`:""}${t.status==="commit"?`<button class="small" data-a="tradeRetry" data-id="${esc(t.id)}">Reenviar</button>`:`<button class="small danger" data-a="tradeCancel" data-id="${esc(t.id)}">Cancelar</button>`}</span></div>`).join("");
    const incomingVisits=S.visitRequests.filter(x=>x.from).map(r=>`<div class="item"><span>🏡 <b>${esc(r.name||players[r.from]?.name||"Jogador")}</b><br><small>Quer visitar sua fazenda.</small></span><span class="btns"><button class="small" data-a="visitAccept" data-target="${esc(r.from)}">Permitir</button><button class="small danger" data-a="visitDecline" data-target="${esc(r.from)}">Recusar</button></span></div>`).join("");
    const outgoingVisits=S.visitRequests.filter(x=>x.outgoing).map(r=>`<div class="item"><span>Pedido enviado para ${esc(r.name||"jogador")}</span><b>Aguardando</b></div>`).join("");
    el.insertAdjacentHTML("beforeend",`<h3>🤝 Trocas entre jogadores</h3>${connected.length?`<label>Enviar proposta para<select id="tradeTarget">${targetOptions}</select></label>${offerControls("tradeOffer")}<button class="small" data-a="tradeInvite">Enviar proposta</button>`:"<p class='hint'>Conecte-se com um amigo para trocar itens e sementes.</p>"}<h4>Propostas recebidas</h4>${incomingTrades||"<p class='hint'>Nenhuma proposta recebida.</p>"}<h4>Suas propostas</h4>${outgoing||"<p class='hint'>Nenhuma proposta enviada.</p>"}<h3>🏡 Visitas às fazendas</h3>${connected.map(([id,p])=>`<div class="item"><span>${esc(p.name)}<br><small>Solicite uma visita à fazenda pessoal.</small></span><button class="small" data-a="visitRequest" data-target="${esc(id)}">Pedir visita</button></div>`).join("")||"<p class='hint'>Nenhum amigo conectado no momento.</p>"}<h4>Pedidos recebidos</h4>${incomingVisits||"<p class='hint'>Nenhum pedido de visita.</p>"}${outgoingVisits}<h4>Trocas recentes</h4>${S.tradeHistory.slice(0,5).map(x=>`<p class="hint">${esc(x.text)}</p>`).join("")||"<p class='hint'>Nenhuma troca concluída ainda.</p>"}`);
  }
  const renderMPExtraSocialBase=renderMPExtra;
  renderMPExtra=function(){renderMPExtraSocialBase();renderSocialPanel();};

  actions.decorBuy=d=>buyStructure(d.k);
  actions.decorPlace=d=>placeStructure(d.k);
  actions.structureRemoveMode=()=>{if(!S.structures.length){toast("Não há decorações para remover.");return;}placingStructure="remove";toast("Clique na decoração que deseja retirar.");};
  actions.tradeInvite=()=>beginTrade($("tradeTarget")?.value||"");
  actions.tradeCounter=d=>counterTrade(d.id);
  actions.tradeConfirm=d=>confirmTrade(d.id);
  actions.tradeDecline=d=>declineTrade(d.id);
  actions.tradeCancel=d=>cancelTrade(d.id);
  actions.tradeRetry=d=>retryTrade(d.id);
  actions.visitRequest=d=>requestVisit(d.target);
  actions.visitAccept=d=>acceptVisit(d.target);
  actions.visitDecline=d=>declineVisit(d.target);
  actions.visitClose=closeVisit;

  // Remove pedidos de visita e propostas antigas que já expiraram; propostas confirmadas permanecem recuperáveis.
  setInterval(()=>{
    const cutoff=Date.now()-10*60*1000;
    const oldInbox=S.tradeInbox.filter(x=>x.created<cutoff&&x.status!=="countered");
    if(oldInbox.length){S.tradeInbox=S.tradeInbox.filter(x=>!oldInbox.includes(x));save();renderMPExtra();}
    S.visitRequests=S.visitRequests.filter(x=>!x.created||x.created>Date.now()-5*60*1000);
    for(const [id,t] of Object.entries(S.tradeOutbox)){
      if(t.status!=="commit"&&t.created<cutoff)delete S.tradeOutbox[id];
    }
  },15000);

  // Botões de navegação para a aba de decoração e controles das novas telas.
  const updateUIDecorBase=updateUI;
  updateUI=function(){
    const current=tab;
    if(current==="decor"){
      tab="shop";updateUIDecorBase();tab=current;renderDecor();
    }else updateUIDecorBase();
  };

  // ===== ECONOMIA COOPERATIVA COMPARTILHADA =====
  // No modo sala, o host é a autoridade do saldo, sementes, inventário e fazenda.
  // Cada cliente guarda seu save solo e recebe temporariamente a cópia compartilhada.
  function sendRoomCommand(action,payload={}){
    if(role!=="client"||!hostConn||!hostConn.open){toast("Você não está conectado à fazenda compartilhada.");return false;}
    hostConn.send({t:"roomCommand",action,payload});
    return true;
  }
  function publishSharedState(){
    if(role!=="host")return;
    for(const id of Object.keys(players))players[id]=Object.assign(players[id],{coins:S.coins,lv:S.level,hv:S.stats.harvested});
    players.host=Object.assign(players.host||{name:S.name,color:S.color},{coins:S.coins,lv:S.level,hv:S.stats.harvested});
    broadcastFarm();pushPlayers();save();updateUI();
  }
  function capturePersonalRoomState(){
    personalRoomBackup={state:cloneData(S),farm:cloneData(ownFarm)};
  }
  function restorePersonalRoomState(){
    if(!personalRoomBackup)return;
    for(const key of Object.keys(S))delete S[key];
    Object.assign(S,cloneData(personalRoomBackup.state));
    ownFarm=cloneData(personalRoomBackup.farm);F=ownFarm;personalRoomBackup=null;
    buildGrid();renderFarm();updateUI();save();
  }

  function dispatchRoomCommand(message,from){
    if(role!=="host"||!players[from]||!message||typeof message.action!=="string")return;
    const p=message.payload&&typeof message.payload==="object"?message.payload:{};
    const fail=text=>reply(from,{t:"roomActionError",text});
    try{
      switch(message.action){
        case "buySeed": buySeed(String(p.crop||""),Math.max(1,Math.min(25,Math.floor(Number(p.qty)||1))));break;
        case "sell": {const keys=Array.isArray(p.keys)?p.keys.filter(k=>typeof k==="string").slice(0,100):[];if(!keys.length){fail("Nenhum produto foi selecionado.");return;}sellKeys(keys);break;}
        case "pack": packRevealTarget=from; openPack();break;
        case "upgrade": {const k=String(p.which||"");if(!["speed","bonus",...Object.keys(EXTRA_UPGRADES)].includes(k)){fail("Melhoria inválida.");return;}if(!buyUpgrade(k)){fail("Saldo insuficiente ou melhoria no máximo.");return;}break;}
        case "expand": doExpand();break;
        case "deliver": deliver(String(p.id||""));break;
        case "buyOrder": buyOrderMissing(String(p.id||""));break;
        case "egg": buyEgg(p.tier==="rare"?"rare":"common");break;
        case "biome": unlockBiome(String(p.id||""));break;
        case "structureBuy": buyStructure(String(p.kind||""));break;
        case "recipe": startRecipe(String(p.id||""));break;
        case "missionClaim": claimMission(String(p.id||""));break;
        case "spin": spinDaily();break;
        case "skill": upgradeSkill(String(p.kind||""));break;
        case "resetSkills": resetSkills();break;
        case "petEquip": equipPet(String(p.id||""));break;
        case "sabotage": actions.sabotage({target:String(p.target||"")});break;
        case "bank": actions.contribute({value:Math.max(0,Math.min(500,Number(p.amount)||0))});break;
        case "placeStructure": {
          const kind=String(p.kind||""),i=Math.floor(Number(p.index));
          if(!STRUCTURES[kind]||i<0||i>=F.t.length||(S.structureItems[kind]||0)<1||(F.t[i].crop&&kind!=="irrigator")||S.structures.some(o=>o.x===i%F.w&&o.y===Math.floor(i/F.w))){fail("Não foi possível colocar essa estrutura nesse espaço.");return;}
          S.structureItems[kind]--;S.structures.push({type:kind,x:i%F.w,y:Math.floor(i/F.w)});placingStructure=null;toast(`${STRUCTURES[kind].name} colocada na horta compartilhada!`);renderFarm();break;
        }
        case "removeStructure": {
          const i=Math.floor(Number(p.index));if(i<0||i>=F.t.length){fail("Posição inválida.");return;}
          const x=i%F.w,y=Math.floor(i/F.w),idx=S.structures.findIndex(o=>o.x===x&&o.y===y);if(idx<0){fail("Não há decoração nesse espaço.");return;}
          const [removed]=S.structures.splice(idx,1);S.structureItems[removed.type]=(S.structureItems[removed.type]||0)+1;placingStructure=null;toast("Decoração devolvida ao estoque compartilhado.");renderFarm();break;
        }
        case "fertilize": {
          const i=Math.floor(Number(p.index)),tile=F.t[i];if(!tile||!tile.crop||tile.stage>=3||S.fertilizer<1){fail("Não foi possível aplicar fertilizante.");return;}
          if(Math.random()>Math.min(.3,(S.upgrades?.fertilizerSaver||0)*.03))S.fertilizer--;else toast("🧪 Composto econômico preservou seu fertilizante!");tile.prog=tile.grow;tile.stage=3;tile.rdy=Date.now();toast("Fertilizante aplicado na horta compartilhada!");renderFarm();break;
        }
        default: fail("Ação cooperativa desconhecida.");return;
      }
      publishSharedState();
    }catch(error){console.error("Ação cooperativa falhou:",error);fail("Não foi possível concluir a ação compartilhada.");}
  }
  roomCommandHandler=dispatchRoomCommand;

  // Encaminha pedidos dos clientes para o host; no host, executa as funções normais.
  const buySeedBeforeCoop=buySeed;
  buySeed=function(c,n){if(role==="client")return sendRoomCommand("buySeed",{crop:c,qty:n});const r=buySeedBeforeCoop(c,n);if(role==="host")publishSharedState();return r;};
  const sellKeysBeforeCoop=sellKeys;
  sellKeys=function(keys){if(role==="client")return sendRoomCommand("sell",{keys:Array.isArray(keys)?keys:[]});const r=sellKeysBeforeCoop(keys);if(role==="host")publishSharedState();return r;};
  const openPackBeforeCoop=openPack;
  openPack=function(){if(role==="client")return sendRoomCommand("pack");const r=openPackBeforeCoop();if(role==="host")publishSharedState();return r;};
  const deliverBeforeCoop=deliver;
  deliver=function(id){if(role==="client")return sendRoomCommand("deliver",{id});const before=S.stats.orders,r=deliverBeforeCoop(id);if(role==="host"&&S.stats.orders!==before)publishSharedState();return r;};
  const buyOrderBeforeCoop=buyOrderMissing;
  buyOrderMissing=function(id){if(role==="client")return sendRoomCommand("buyOrder",{id});const r=buyOrderBeforeCoop(id);if(role==="host"&&r)publishSharedState();return r;};
  const buyEggBeforeCoop=buyEgg;
  buyEgg=function(tier){if(role==="client")return sendRoomCommand("egg",{tier});const r=buyEggBeforeCoop(tier);if(role==="host")publishSharedState();return r;};
  const unlockBiomeBeforeCoop=unlockBiome;
  unlockBiome=function(id){if(role==="client")return sendRoomCommand("biome",{id});const r=unlockBiomeBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const buyStructureBeforeCoop=buyStructure;
  buyStructure=function(kind){if(role==="client")return sendRoomCommand("structureBuy",{kind});const r=buyStructureBeforeCoop(kind);if(role==="host")publishSharedState();return r;};
  const startRecipeBeforeCoop=startRecipe;
  startRecipe=function(id){if(role==="client")return sendRoomCommand("recipe",{id});const r=startRecipeBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const claimMissionBeforeCoop=claimMission;
  claimMission=function(id){if(role==="client")return sendRoomCommand("missionClaim",{id});const r=claimMissionBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const spinDailyBeforeCoop=spinDaily;
  spinDaily=function(){if(role==="client")return sendRoomCommand("spin");const r=spinDailyBeforeCoop();if(role==="host")publishSharedState();return r;};
  const upgradeSkillBeforeCoop=upgradeSkill;
  upgradeSkill=function(k){if(role==="client")return sendRoomCommand("skill",{kind:k});const r=upgradeSkillBeforeCoop(k);if(role==="host")publishSharedState();return r;};
  const equipPetBeforeCoop=equipPet;
  equipPet=function(id){if(role==="client")return sendRoomCommand("petEquip",{id});const r=equipPetBeforeCoop(id);if(role==="host")publishSharedState();return r;};
  const resetSkillsBeforeCoop=resetSkills;
  resetSkills=function(){if(role==="client")return sendRoomCommand("resetSkills");const r=resetSkillsBeforeCoop();if(role==="host")publishSharedState();return r;};

  // Substitui as ações de interface para que todos possam gastar o mesmo saldo.
  const upgActionBeforeCoop=actions.upg;
  actions.upg=d=>{if(role==="client")return sendRoomCommand("upgrade",{which:d.w});const r=upgActionBeforeCoop(d);if(role==="host")publishSharedState();return r;};
  actions.expand=()=>{
    const d=DIMS[S.size+1];if(!d){toast("Fazenda no tamanho máximo!");return;}
    if(S.level<d[2]){toast(`Requer nível ${d[2]}`);return;}
    if(S.coins<d[3]){toast("Moedas insuficientes!");return;}
    if(role==="client")return sendRoomCommand("expand");
    if(confirm(`Expandir para ${d[0]}x${d[1]} por 💰${money(d[3])}?`))doExpand();
  };
  actions.pack=()=>{if(role==="client")return sendRoomCommand("pack");return openPack();};actions.buy=d=>buySeed(d.c,+d.n);actions.sell=d=>sellKeys([d.k]);actions.sellAll=()=>sellKeys(Object.keys(S.items));actions.buyOrder=d=>buyOrderMissing(d.id);
  actions.harvestAll=()=>{if(role==="client"){let count=0;F.t.forEach((t,i)=>{if(t.crop&&t.stage===3){act({t:"harvest",i,bulk:true});count++;}});if(!count)toast("Nada pronto para colher.");return;}let count=0;F.t.forEach((t,i)=>{if(t.crop&&t.stage===3){act({t:"harvest",i,bulk:true});count++;}});if(!count)toast("Nada pronto para colher.");};
  actions.egg=d=>buyEgg(d.tier);actions.biome=d=>unlockBiome(d.id);actions.structureBuy=d=>buyStructure(d.k);actions.recipe=d=>startRecipe(d.k);
  actions.missionClaim=d=>claimMission(d.id);actions.spin=spinDaily;actions.skill=d=>upgradeSkill(d.k);actions.petEquip=d=>equipPet(d.id);actions.resetSkills=resetSkills;
  actions.sabotage=d=>{if(role==="client")return sendRoomCommand("sabotage",{target:d.target});if(role==="solo"){toast("Entre em uma sala para usar travessuras.");return;}if(S.coins<250){toast("Moedas insuficientes!");return;}S.coins-=250;hostApply({t:"sabotage",target:d.target,from:"host"});publishSharedState();};
  actions.contribute=d=>{if(role==="client")return sendRoomCommand("bank",{amount:+d.value||0});if(role==="solo"){toast("Entre em uma sala para contribuir com o banco.");return;}const amount=Math.max(0,Math.min(500,+d.value||0));if(S.coins<amount){toast("Moedas insuficientes!");return;}S.coins-=amount;hostApply({t:"bank",amount,from:"host"});publishSharedState();};

  const clickTileBeforeCoop=clickTile;
  clickTile=function(i){
    if(role==="client"&&fertilizerMode){fertilizerMode=false;return sendRoomCommand("fertilize",{index:i});}
    if(role==="client"&&placingStructure&&placingStructure!=="remove"){const kind=placingStructure;placingStructure=null;return sendRoomCommand("placeStructure",{kind,index:i});}
    if(role==="client"&&placingStructure==="remove"){placingStructure=null;return sendRoomCommand("removeStructure",{index:i});}
    return clickTileBeforeCoop(i);
  };
  actions.fertilizerMode=()=>{if(S.fertilizer<1){toast("Você não tem fertilizante.");return;}fertilizerMode=true;toast("Clique em uma planta em crescimento para fertilizá-la na horta compartilhada.");};
  actions.structureRemoveMode=()=>{if(!S.structures.length){toast("Não há decorações para remover.");return;}placingStructure="remove";toast("Clique na decoração que deseja retirar.");};

  // Recompensas e desafios são creditados uma única vez no saldo do host.
  const hostApplyBeforeCoop=hostApply;
  hostApply=function(m){hostApplyBeforeCoop(m);if(role==="host")publishSharedState();};

  // Cliente conserva o save individual durante a sessão cooperativa.
  const resetNetForPersonalSave=resetNet;
  resetNet=function(){const wasClient=role==="client";resetNetForPersonalSave();if(wasClient)restorePersonalRoomState();const badge=$("roomMode");if(badge)badge.classList.add("hidden");};
  const updateHudForCoop=updateHud;
  updateHud=function(){updateHudForCoop();const badge=$("roomMode");if(badge)badge.classList.toggle("hidden",role==="solo");};

  // Ao conectar, o cliente guarda seus dados locais; depois recebe o inventário e o dinheiro do host.
  $("connectBtn").onclick=function(){
    if(role==="client")resetNet();
    const code=$("codeInput").value.trim().toUpperCase();if(code.length!==4){toast("Digite o código de 4 letras");return;}
    capturePersonalRoomState();resetNet();readName();role="client";setStatus("Conectando à fazenda compartilhada...");
    if(typeof Peer==="undefined"){toast("PeerJS não carregou (sem internet?)");role="solo";restorePersonalRoomState();return;}
    peer=new Peer();peer.on("open",id=>{
      myId=id;hostConn=peer.connect("gag-"+code,{reliable:true});
      const timeout=setTimeout(()=>{if(!hostConn.open){setStatus("Sala não encontrada","bad");resetNet();}},8000);
      hostConn.on("open",()=>{clearTimeout(timeout);hostConn.send({t:"hello",name:S.name,version:VER});setStatus("Conectado! Fazenda, sementes, inventário e moedas compartilhados.","ok");$("leaveBtn").classList.remove("hidden");$("createBtn").disabled=$("joinBtn").disabled=true;$("joinArea").classList.add("hidden");const badge=$("roomMode");if(badge)badge.classList.remove("hidden");});
      hostConn.on("data",m=>{if(m&&m.t)handle(m);});hostConn.on("close",()=>{toast("Host desconectou");resetNet();});
    });
    peer.on("error",e=>{setStatus(e.type==="peer-unavailable"?"Sala não existe":"Erro ao conectar: "+e.type,"bad");if(e.type==="peer-unavailable"||e.type==="network"||e.type==="server-error"){toast("Não foi possível conectar. Confira o código e sua internet.");}});
  };
  const createButtonBeforeCoop=$("createBtn").onclick;
  $("createBtn").onclick=function(){const result=createButtonBeforeCoop.call(this);if(role==="host"){publishSharedState();const badge=$("roomMode");if(badge)badge.classList.remove("hidden");toast("🤝 Sala cooperativa criada! Todos usam a mesma fazenda e o mesmo saldo.");}return result;};

  // O host mantém os saldos de todos iguais no placar. O campo moedas é o saldo da equipe.
  const renderPlayersBeforeCoop=renderPlayers;
  renderPlayers=function(){if(role==="host")for(const id of Object.keys(players)){players[id].coins=S.coins;players[id].lv=S.level;players[id].hv=S.stats.harvested;}return renderPlayersBeforeCoop();};
  // Integração visual dos biomas e informações dos novos sistemas.
  applyBiomeTheme(S.activeBiome);

  const renderPlayersBase=renderPlayers;
  renderPlayers=function(){
    const list=Object.entries(players), rich=Math.max(...list.map(([,p])=>p.coins||0));
    $("players").innerHTML=list.map(([,p])=>`<li style="--c:${p.color}">${(p.coins||0)>=rich&&list.length>1?"👑 ":""}${esc(p.name)} ${p.title?`[${esc(p.title)}]`:""} · Nv ${p.lv||1} · 💰${money(p.coins||0)} · 🧺${p.hv||0}</li>`).join("");
  };
  // A cada três segundos, atualiza também o título escolhido no placar.
  ensureMissions(); ensureWeeklyMissions(); checkAchievements(); updateUI(); renderFarm();
})();
