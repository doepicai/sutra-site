// The card game on the front page: altar of boxes, pack ritual, puzzles, library.
const ruN=(n,a,b,c)=>n+" "+(n%10==1&&n%100!=11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c);
const T={
ru:{h1:"<em>Карточная игра</em>, где побеждают не только ударом",lead:"Одиннадцать наборов по эпохам индийской мысли, от Хараппы до Ганди. Кроме победы уроном есть победа знанием: соберите три Праманы. Бесплатно, без покупных паков. Сорвите печать с коробки.",
 cta:"Скачать игру",unseal:"Сорвать печать",rip:"Вскрыть пак",solve:"Решить задачу",all:"Все карты набора",cards:"карты",
 chips:[n=>ruN(CCG.sets.length,"набор","набора","наборов"),n=>ruN(n,"карта","карты","карт"),n=>ruN(CCG.sets.reduce((a,s)=>a+s.packs.length,0),"пак","пака","паков")+" рассказов","3 задачи в браузере","Без доната"],
 pk:"Ритуал печати",ph:"Вскройте пак прямо здесь",pp:"Выберите набор и рассказ, затем проведите по верхней кромке пака. Свечение из-под рубашки выдаёт редкую карту.",
 swipe:"Проведите по пунктиру или нажмите кнопку",tear:"Разорвать",flipAll:"Открыть все",again:"Ещё пак",tap:"Нажимайте на карты, чтобы перевернуть",owned:(a,b)=>`Ваша коллекция: ${a} из ${b}`,
 dk:"Задачи дуэли",dh:"Победите, не нанеся удара",dp:"Кроме урона есть второй путь: собрать три Праманы, три способа верного знания. Три задачи на один ход, по одной на колоду.",
 pr:[["प्रत्यक्ष","Пратьякша","прямое восприятие"],["अनुमान","Анумана","вывод"],["शब्द","Шабда","свидетельство"]],
 foeHp:"Здоровье",mana:"Мана",power:"Сила героя: 1 урон (2 маны)",reset:"Начать заново",hint:"Подсказка",self:"На само это существо",cancel:"Отмена",
 how:"Нажмите карту в руке или готовое существо, затем цель. Весь ход ваш: соперник не отвечает.",win:"Победа!",winP:"Победа Просветлением!",stuck:"Ходов не осталось. Начните заново.",
 solved:"решена",trophy:"Все три задачи решены. Это ваша печать.",save:"Сохранить печать",share:"Поделиться",copied:"Ссылка скопирована",seal:["Три колоды пройдены","Решено задач: 3 из 3"],
 gk:"Открытая библиотека",gh:"Все карты на ладони",gp:"Фильтры, кривая маны и осмотр каждой карты. Ссылкой на любую можно поделиться.",
 allSets:"Все наборы",types:{all:"Все",minion:"Существа",spell:"Заклинания",rare:"Редкие"},deckOnly:"Только колода",copyList:"Копировать колоду",listDone:"Список скопирован",
 shown:n=>`Показано: ${n}`,close:"Закрыть",link:"Ссылка на карту",hear:"Услышать",got:"в коллекции"},
en:{h1:"A <em>card game</em> where a blow is not the only way to win",lead:"Eleven sets across the eras of Indian thought, from Harappa to Gandhi. Besides winning by damage you can win by knowledge: gather three Pramanas. Free, with no packs for sale. Break the seal on a box.",
 cta:"Download the game",unseal:"Break the seal",rip:"Open a pack",solve:"Solve the puzzle",all:"All cards of the set",cards:"cards",
 chips:[n=>CCG.sets.length+" sets",n=>n+" cards",n=>CCG.sets.reduce((a,s)=>a+s.packs.length,0)+" story packs","3 puzzles in the browser","No purchases"],
 pk:"The seal ritual",ph:"Open a pack right here",pp:"Pick a set and a story, then swipe along the top edge of the pack. A glow under the card back gives away a rare one.",
 swipe:"Swipe along the dotted edge, or use the button",tear:"Tear open",flipAll:"Reveal all",again:"Another pack",tap:"Tap the cards to flip them",owned:(a,b)=>`Your collection: ${a} of ${b}`,
 dk:"Duel puzzles",dh:"Win without striking a blow",dp:"Besides damage there is a second road: gather three Pramanas, three means of true knowledge. Three one-turn puzzles, one per deck.",
 pr:[["प्रत्यक्ष","Pratyaksha","direct perception"],["अनुमान","Anumana","inference"],["शब्द","Shabda","testimony"]],
 foeHp:"Health",mana:"Mana",power:"Hero power: 1 damage (2 mana)",reset:"Start over",hint:"Hint",self:"On this creature itself",cancel:"Cancel",
 how:"Tap a card in hand or a ready creature, then a target. The turn is all yours: the opponent does not answer.",win:"Victory!",winP:"Victory by Enlightenment!",stuck:"No moves left. Start over.",
 solved:"solved",trophy:"All three puzzles solved. This seal is yours.",save:"Save the seal",share:"Share",copied:"Link copied",seal:["Three decks mastered","Puzzles solved: 3 of 3"],
 gk:"Open library",gh:"Every card in the palm of your hand",gp:"Filters, mana curve and a close look at each card. Any card has a link you can share.",
 allSets:"All sets",types:{all:"All",minion:"Creatures",spell:"Spells",rare:"Rare"},deckOnly:"Deck only",copyList:"Copy decklist",listDone:"Decklist copied",
 shown:n=>`Showing: ${n}`,close:"Close",link:"Link to card",hear:"Hear it",got:"collected"},
hi:{h1:"एक <em>कार्ड खेल</em> जहाँ केवल प्रहार से नहीं जीता जाता",lead:"भारतीय विचार के युगों में ग्यारह सेट, हड़प्पा से गांधी तक। क्षति से जीत के अलावा ज्ञान से भी जीत सकते हैं: तीन प्रमाण जुटाइए। मुफ़्त, बिकाऊ पैक के बिना। डिब्बे की मुहर तोड़िए।",
 cta:"खेल डाउनलोड करें",unseal:"मुहर तोड़ें",rip:"पैक खोलें",solve:"पहेली हल करें",all:"सेट के सभी कार्ड",cards:"कार्ड",
 chips:[n=>CCG.sets.length+" सेट",n=>n+" कार्ड",n=>CCG.sets.reduce((a,s)=>a+s.packs.length,0)+" कथा पैक","ब्राउज़र में 3 पहेलियाँ","कोई ख़रीदारी नहीं"],
 pk:"मुहर का अनुष्ठान",ph:"यहीं एक पैक खोलिए",pp:"सेट और कथा चुनिए, फिर पैक के ऊपरी किनारे पर स्वाइप कीजिए। कार्ड की पीठ के नीचे की चमक दुर्लभ कार्ड का पता देती है।",
 swipe:"बिंदीदार किनारे पर स्वाइप करें, या बटन दबाएँ",tear:"फाड़कर खोलें",flipAll:"सब खोलें",again:"एक और पैक",tap:"पलटने के लिए कार्डों पर टैप करें",owned:(a,b)=>`आपका संग्रह: ${b} में से ${a}`,
 dk:"द्वंद्व पहेलियाँ",dh:"बिना प्रहार के जीतिए",dp:"क्षति के अलावा दूसरा रास्ता भी है: तीन प्रमाण जुटाइए, सच्चे ज्ञान के तीन साधन। एक चाल की तीन पहेलियाँ, हर डेक की एक।",
 pr:[["प्रत्यक्ष","प्रत्यक्ष","सीधा अनुभव"],["अनुमान","अनुमान","निष्कर्ष"],["शब्द","शब्द","साक्ष्य"]],
 foeHp:"स्वास्थ्य",mana:"मना",power:"नायक की शक्ति: 1 क्षति (2 मना)",reset:"फिर से शुरू करें",hint:"संकेत",self:"इसी प्राणी पर",cancel:"रद्द करें",
 how:"हाथ के किसी कार्ड या तैयार प्राणी पर टैप करें, फिर लक्ष्य पर। पूरी चाल आपकी है: प्रतिद्वंद्वी उत्तर नहीं देता।",win:"विजय!",winP:"ज्ञान से विजय!",stuck:"कोई चाल नहीं बची। फिर से शुरू करें।",
 solved:"हल हुई",trophy:"तीनों पहेलियाँ हल हो गईं। यह मुहर आपकी है।",save:"मुहर सहेजें",share:"साझा करें",copied:"लिंक कॉपी हुआ",seal:["तीनों डेक जीते","हल पहेलियाँ: 3 में से 3"],
 gk:"खुला पुस्तकालय",gh:"हर कार्ड आपकी हथेली पर",gp:"फ़िल्टर, मना वक्र और हर कार्ड को पास से देखना। किसी भी कार्ड का लिंक साझा किया जा सकता है।",
 allSets:"सभी सेट",types:{all:"सभी",minion:"प्राणी",spell:"मंत्र",rare:"दुर्लभ"},deckOnly:"केवल डेक",copyList:"डेक सूची कॉपी करें",listDone:"डेक सूची कॉपी हुई",
 shown:n=>`दिखाए गए: ${n}`,close:"बंद करें",link:"कार्ड का लिंक",hear:"सुनें",got:"संग्रह में"}
};
const Cards=(()=>{
const $=s=>document.querySelector(s);
const ids=Object.keys(CCG.cards);
const setOf=id=>CCG.sets.find(s=>s.id===id);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const owned=new Set(read("sutra-cards",[])),solved=new Set(read("sutra-puzzles",[]));
let L="ru",set=null,packSet="forest",pack=0,pulls=null,flipped=new Set();
let pz=2,game=null,sel=null,showHint=false;
let gSet="all",gType="all",gCost=null,gDeck=false,viewing=null;
const t=()=>T[L];
 const img=name=>`img/sets/${name}.webp`;
 const cardLabels={
   ru:{minion:"Существо",spell:"Заклинание",common:"Обычная",rare:"Редкая",sutra:"Сутра",sankhya:"Санкхья",nyaya:"Ньяя",vedanta:"Веданта",taunt:"Страж",charge:"Рывок",battlecry:"Клич",deathrattle:"Последний вздох",divineShield:"Щит Света",lifesteal:"Живая связь",attack:"Атака",health:"Здоровье",cost:"Мана"},
   en:{minion:"Creature",spell:"Spell",common:"Common",rare:"Rare",sutra:"Sutra",sankhya:"Sankhya",nyaya:"Nyaya",vedanta:"Vedanta",taunt:"Taunt",charge:"Charge",battlecry:"Battlecry",deathrattle:"Deathrattle",divineShield:"Divine Shield",lifesteal:"Lifesteal",attack:"Attack",health:"Health",cost:"Mana"},
   hi:{minion:"प्राणी",spell:"मंत्र",common:"सामान्य",rare:"दुर्लभ",sutra:"सूत्र",sankhya:"सांख्य",nyaya:"न्याय",vedanta:"वेदांत",taunt:"रक्षक",charge:"धावा",battlecry:"रणनाद",deathrattle:"अंतिम साँस",divineShield:"प्रकाश की ढाल",lifesteal:"जीवन बंधन",attack:"आक्रमण",health:"स्वास्थ्य",cost:"मना"}
 };

 function cardHtml(id,{m,cls="",attr="",full=false,tag="button"}={}){
   const c=CCG.cards[id],minion=c.kind==="minion";
   const pr=c.pramana?`<span class="pr">${t().pr[["pratyaksha","anumana","shabda"].indexOf(c.pramana)][1]}</span>`:"";
   const kw=m?(m.taunt?" taunt":"")+(m.shield?" shield":""):"";
   if(full){
     const x=cardLabels[L];
     const stats=minion?`<span title="${x.attack}"><img src="${img("ccg_icon_atk")}" alt="${x.attack}">${c.atk}</span><span title="${x.health}"><img src="${img("ccg_icon_hp")}" alt="${x.health}">${c.hp}</span>`:"";
     return `<${tag}${tag==="button"?' type="button"':""} class="tc tc-full ${c.rarity}" ${attr}>
       <span class="card-head"><span class="nm">${c.name[L]}</span><span class="card-mana" title="${x.cost}"><img src="${img("ccg_mana_bead")}" alt="${x.cost}">${c.cost}</span></span>
       <span class="pic" style="background-image:url(${img(c.art)})"></span>
       <span class="card-type">${[x[c.kind],x[c.rarity],x[c.darshana]].filter(Boolean).join(" · ")}<b lang="sa">${c.sa}</b></span>
       <span class="card-rules">${c.kw.length?`<span class="card-keywords">${c.kw.map(k=>x[k]||k).join(" · ")}</span>`:""}<span class="tx">${c.desc[L]}</span>${pr}</span>
       ${stats?`<span class="card-stats">${stats}</span>`:""}</${tag}>`;
   }
   return `<button type="button" class="tc ${c.rarity}${kw} ${cls}" ${attr} aria-label="${c.name[L]}"><span class="pic" style="background-image:url(${img(c.art)})"></span>${pr}<span class="nm">${c.name[L]}</span><span class="tx">${c.desc[L]}</span><span class="cost">${c.cost}</span>${minion?`<span class="atk">${m?m.atk:c.atk}</span><span class="hpv">${m?m.hp:c.hp}</span>`:""}</button>`;
}
function say(id){
  const c=CCG.cards[id];
  if(c.voice){new Audio("voice/"+c.voice).play().catch(()=>{});return}
  if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(c.sa);u.lang="hi-IN";u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}
}
function theme(id){document.body.dataset.set=id}

/* Altar */
const HERO=3;
function altar(){
  $("#shelf").innerHTML=CCG.sets.slice(HERO).map(s=>`<button type="button" class="spine${set===s.id?" on":""}" data-box="${s.id}" aria-label="${t().unseal}: ${s.name[L]}"><span class="spine-art" style="background-image:url(${img(s.box)})"></span><span class="spine-name">${s.name[L].split(":")[0]}</span><small>${L==="ru"?ruN(s.deck.length,"карта","карты","карт"):s.deck.length+" "+t().cards}</small></button>`).join("");
  $("#altar").innerHTML=CCG.sets.slice(0,HERO).map(s=>`<button type="button" class="slot${set===s.id?" on open":""}" data-box="${s.id}" aria-label="${t().unseal}: ${s.name[L]}">
  <span class="box"><span class="face back" style="background-image:url(${img(s.box)})"></span><span class="face side left" style="background-image:url(${img(s.spine)})"></span><span class="face side right" style="background-image:url(${img(s.spine)})"></span><span class="face top"></span>
  <span class="face front" style="background-image:url(${img(s.box)})">${L==="ru"?`<img class="title" src="${img(s.title)}" alt="">`:`<span class="plate">${s.name.en.split(":")[0]}</span>`}<span class="count">${L==="ru"?ruN(s.deck.length,"карта","карты","карт"):s.deck.length+" "+t().cards}</span><span class="foil"></span><span class="seal"><i></i><i></i></span></span></span>
  <span class="plinth"></span><span class="slot-name">${s.name[L].split(":")[0]}</span><span class="slot-sa" lang="sa">${s.sa}</span></button>`).join("");
  setInfo();
}
function setInfo(){
  const s=set&&setOf(set);
  if(!s){$("#fan").innerHTML="";$("#set-info").innerHTML=`<div class="cta"><a class="btn p" href="#download">${t().cta}</a><a class="btn s" href="#puzzles">${t().solve}</a></div>`;return}
  const unique=[...new Set(s.deck)],stars=unique.filter(i=>CCG.cards[i].rarity!=="common");
  const show=[...new Set([...stars,...[...unique].reverse()])].slice(0,7);
  $("#fan").innerHTML=show.map((id,i)=>{const k=i-(show.length-1)/2;return cardHtml(id,{attr:`data-view="${id}" style="--a:${k*7}deg;--y:${k*k*5}px;animation-delay:${.25+i*.07}s"`})}).join("");
  $("#set-info").innerHTML=`<h3 class="verdict">${s.name[L]}</h3><p>${s.strategy[L]}</p><div class="cta"><button type="button" class="btn set" data-go="packs">${t().rip}</button><button type="button" class="btn s" data-go="puzzles">${t().solve}</button><button type="button" class="btn s" data-go="library">${t().all}</button><a class="btn p" href="#download">${t().cta}</a></div>`;
}
function openBox(id){
  set=set===id?null:id;
  if(set){theme(set);packSet=set;pack=0;pulls=null;gSet=set;gCost=null;const i=PUZZLES.findIndex(p=>p.id===set);if(i>=0){pz=i;startPuzzle()}}
  document.querySelectorAll(".slot,.spine").forEach(n=>n.classList.remove("on","open"));
  if(set)$(`[data-box="${set}"]`).classList.add("on","open");
  setInfo();packs();gallery();
}
function tilt(e){
  document.querySelectorAll(".slot .box").forEach(box=>{
    const r=box.getBoundingClientRect(),dx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/500)),dy=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/500));
    box.style.setProperty("--ry",(dx*38-8)+"deg");box.style.setProperty("--rx",(-dy*14)+"deg");box.style.setProperty("--fx",(50-dx*70)+"%");
  });
}

/* Pack ritual */
const meter=()=>`<div class="meter">${t().owned(owned.size,ids.length)}<i style="--v:${Math.round(owned.size/ids.length*100)}%"></i></div>`;
function draw5(){
  const s=setOf(packSet),own=[...s.packs[pack].cards];
  // Cards of the story first, then the set's deck; missing ones are likelier.
  const pool=[...new Set(s.deck)].filter(i=>!own.includes(i)).map(i=>[Math.random()+(owned.has(i)?0:.7),i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  while(own.length<5&&pool.length)own.push(pool.shift());
  return own.sort(()=>Math.random()-.5);
}
function packs(){
  const s=setOf(packSet),p=s.packs[pack];
  let table;
  if(!pulls)table=`<div class="wrapper" id="wrapper"><div class="body"><img src="${img(p.art)}" alt="${p.title[L]}"></div><div class="strip"><img src="${img(p.art)}" alt=""></div><span class="cut"></span></div><button type="button" class="btn set" data-tear>${t().tear}</button>`;
   else table=`<div class="pulls">${pulls.map((id,i)=>`<button type="button" class="flip ${CCG.cards[id].rarity}${flipped.has(i)?" up":""}" data-flip="${i}" style="animation-delay:${i*.09}s"><span class="flip-in"><span class="tc cb"></span>${cardHtml(id,{full:true,tag:"span"})}</span></button>`).join("")}</div><div class="bar"><button type="button" data-again>${t().again}</button></div>`;
  $("#packs-box").innerHTML=`<div class="pick">${CCG.sets.map(x=>`<button type="button" data-pset="${x.id}" aria-pressed="${x.id===packSet}">${x.name[L].split(":")[0]}</button>`).join("")}</div>
  <div class="boosters">${s.packs.map((x,i)=>`<button type="button" data-pack="${i}" aria-pressed="${i===pack}"><img src="${img(x.art)}" alt="" loading="lazy"><span>${x.title[L].replace(/^[^:]+:\s*/,"")}</span></button>`).join("")}</div>
  <div class="table">${table}</div><div id="meter">${meter()}</div>`;
  if(!pulls)swipe($("#wrapper"));
}
function swipe(w){
  let x0=null;
  w.onpointerdown=e=>{x0=e.clientX;w.setPointerCapture(e.pointerId)};
  w.onpointermove=e=>{if(x0===null)return;const v=Math.min(100,Math.abs(e.clientX-x0)/w.offsetWidth*130);w.style.setProperty("--t",v+"%");if(v>=100){x0=null;tear()}};
  w.onpointerup=w.onpointercancel=()=>{x0=null;if(!w.classList.contains("torn"))w.style.setProperty("--t","0%")};
}
function tear(){
  const w=$("#wrapper");if(!w||w.classList.contains("torn"))return;
  w.style.setProperty("--t","100%");w.classList.add("torn");
  setTimeout(()=>{if(!w.isConnected)return;pulls=draw5();flipped=new Set(pulls.keys());pulls.forEach(id=>owned.add(id));write("sutra-cards",[...owned]);packs();gallery()},850);
}
function flip(i){
  if(flipped.has(i))return openView(pulls[i]);
  flipped.add(i);const id=pulls[i],c=CCG.cards[id];
  $(`[data-flip="${i}"]`).classList.add("up");
  owned.add(id);write("sutra-cards",[...owned]);$("#meter").innerHTML=meter();
  if(c.rarity!=="common"){const f=document.createElement("div");f.className="flash";document.body.append(f);setTimeout(()=>f.remove(),1100);say(id)}
  gallery();
}

/* Puzzles */
function startPuzzle(){game=Rules.start(PUZZLES[pz]);sel=null;showHint=false;puzzles()}
const noMoves=s=>!s.hand.some((_,i)=>Rules.canPlay(s,i))&&!s.me.some(m=>m.ready)&&(s.power||s.mana<2);
function aimed(){
  if(!sel)return[];
  if(sel.kind==="attack")return Rules.attackTargets(game);
  if(sel.kind==="power")return Rules.targets(game,"enemy");
  return Rules.targets(game,Rules.aim(game.hand[sel.i]));
}
function selfOk(){return sel&&sel.kind==="card"&&CCG.cards[game.hand[sel.i]].kind==="minion"&&Rules.aim(game.hand[sel.i])==="ally"}
function puzzles(){
  const p=PUZZLES[pz],s=game,x=t(),win=Rules.won(s),targets=aimed();
  const minion=(m,mine)=>{
    const cls=targets.includes(m.uid)?"aim":mine&&sel&&sel.uid===m.uid?"sel":mine&&m.ready&&!sel&&!win?"can":mine&&!m.ready?"off":"";
    return cardHtml(m.id,{m,cls,attr:`data-unit="${m.uid}"`});
  };
  const keys=["pratyaksha","anumana","shabda"];
  let end="";
  if(win)end=`<div class="verdict">${s.pram.length>=3?x.winP:x.win}</div>`;
  else if(noMoves(s))end=`<div class="verdict">${x.stuck}</div>`;
  $("#duel-box").innerHTML=`<div class="pick">${PUZZLES.map((q,i)=>`<button type="button" data-puzzle="${i}" aria-pressed="${i===pz}">${solved.has(q.id)?"✔ ":""}${setOf(q.id).name[L].split(":")[0]} · ${q.name[L]}</button>`).join("")}</div>
  <div class="duel"><p><b>${p.goal[L]}</b><br>${x.how}</p>
  <div class="bar"><button type="button" class="hero-tgt${targets.includes("foe")?" aim":""}" data-unit="foe">${p.boss[L]} · ${x.foeHp}<b>${Math.max(0,s.foeHp)}</b></button></div>
  <div class="row foe">${s.foe.map(m=>minion(m,false)).join("")}</div>
  <div class="row">${s.me.map(m=>minion(m,true)).join("")}</div>
  <div class="bar"><span>${x.mana} ${s.mana} <span class="gems">${"◆".repeat(s.mana)}</span></span>${p.id==="forest"?`<span class="pips">${keys.map((k,i)=>`<span class="${s.pram.includes(k)?"got":""}">${x.pr[i][1]}</span>`).join("")}</span>`:""}</div>
  <div class="bar"><button type="button" data-power ${s.power||s.mana<2||win?"disabled":""}>${x.power}</button>${selfOk()?`<button type="button" data-unit="self">${x.self}</button>`:""}${sel?`<button type="button" data-cancel>${x.cancel}</button>`:""}<button type="button" data-hint>${x.hint}</button><button type="button" data-reset>${x.reset}</button></div>
  ${showHint?`<p>${p.hint[L]}</p>`:""}${end}
  <div class="row">${s.hand.map((id,i)=>cardHtml(id,{cls:sel&&sel.kind==="card"&&sel.i===i?"sel":Rules.canPlay(s,i)&&!sel?"can":Rules.canPlay(s,i)?"":"off",attr:`data-hand="${i}"`})).join("")}</div>
  ${solved.size===PUZZLES.length?`<div class="trophy"><div class="verdict">${x.trophy}</div><canvas id="seal" width="800" height="800"></canvas><div class="bar"><button type="button" data-save>${x.save}</button><button type="button" data-share>${x.share}</button></div></div>`:""}</div>`;
  if(solved.size===PUZZLES.length)drawSeal();
}
function after(){
  sel=null;
  if(Rules.won(game)&&!solved.has(PUZZLES[pz].id)){solved.add(PUZZLES[pz].id);write("sutra-puzzles",[...solved])}
  puzzles();
}
function pickHand(i){
  if(!Rules.canPlay(game,i))return openView(game.hand[i]);
  if(sel&&sel.kind==="card"&&sel.i===i){sel=null;return puzzles()}
  const id=game.hand[i];
  if(Rules.aim(id)){sel={kind:"card",i};return puzzles()}
  say(id);Rules.play(game,i);after();
}
function pickUnit(u){
  if(sel&&(aimed().includes(u)||(u==="self"&&selfOk()))){
    if(sel.kind==="attack")Rules.attack(game,sel.uid,u);
    else if(sel.kind==="power")Rules.usePower(game,u);
    else{say(game.hand[sel.i]);Rules.play(game,sel.i,u)}
    return after();
  }
  const m=game.me.find(m=>m.uid===u);
  if(m&&m.ready&&!Rules.won(game)){sel=sel&&sel.uid===u?null:{kind:"attack",uid:u};puzzles()}
}
function drawSeal(){
  const c=$("#seal");if(!c)return;
  const g=c.getContext("2d"),pics=CCG.sets.map(s=>{const i=new Image();i.src=img(s.box);return i});
  Promise.all(pics.map(i=>i.decode().catch(()=>{}))).then(()=>{
    const bg=g.createRadialGradient(400,360,60,400,400,560);bg.addColorStop(0,"#5b3a66");bg.addColorStop(1,"#120b18");
    g.fillStyle=bg;g.fillRect(0,0,800,800);
    g.strokeStyle="#e0a93e";g.lineWidth=6;g.strokeRect(18,18,764,764);g.lineWidth=2;g.strokeRect(32,32,736,736);
    pics.forEach((p,i)=>{g.save();g.translate(180+i*220,i===1?330:352);g.rotate((i-1)*.12);g.shadowColor="#000";g.shadowBlur=30;g.drawImage(p,-95,-128,190,256);g.restore()});
    g.textAlign="center";g.fillStyle="#f6d488";g.font="700 78px Georgia,serif";g.fillText("Sutra · सूत्र",400,118);
    g.font="700 40px Georgia,serif";g.fillText(t().seal[0],400,590);g.fillStyle="#fbf1dd";g.font="28px Georgia,serif";g.fillText(t().seal[1],400,645);g.fillText("sutra.doepic.ai",400,722);
  });
}
async function shareSeal(btn){
  const url="https://sutra.doepic.ai/"+(L!=="ru"?"?lang="+L:"")+"#puzzles";
  const blob=await new Promise(r=>$("#seal").toBlob(r,"image/png"));
  const file=new File([blob],"sutra-seal.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]}))return navigator.share({files:[file],text:t().seal[0],url}).catch(()=>{});
  copy(url,btn,t().copied);
}
function saveSeal(){const a=document.createElement("a");a.download="sutra-seal.png";a.href=$("#seal").toDataURL("image/png");a.click()}
function copy(text,btn,done){const old=btn.textContent;navigator.clipboard.writeText(text).then(()=>{btn.textContent=done;setTimeout(()=>btn.textContent=old,1600)}).catch(()=>prompt("",text))}

/* Library */
function pool(){
  if(gSet==="all")return ids;
  const s=setOf(gSet);
  return[...new Set([...s.deck,...(gDeck?[]:s.packs.flatMap(p=>p.cards))])];
}
function gallery(){
  const base=pool().filter(i=>{const c=CCG.cards[i];return gType==="all"||(gType==="rare"?c.rarity!=="common":c.kind===gType)});
  const bucket=i=>Math.min(7,CCG.cards[i].cost);
  const weight=i=>gDeck&&gSet!=="all"?setOf(gSet).deck.filter(x=>x===i).length:1;
  const curve=[1,2,3,4,5,6,7].map(k=>base.filter(i=>bucket(i)===k).reduce((a,i)=>a+weight(i),0)),max=Math.max(1,...curve);
  const list=base.filter(i=>gCost===null||bucket(i)===gCost).sort((a,b)=>CCG.cards[a].cost-CCG.cards[b].cost);
  const x=t(),old=$("#gallery"),top=old?old.scrollTop:0;
  $("#library-box").innerHTML=`<div class="pick"><button type="button" data-gset="all" aria-pressed="${gSet==="all"}">${x.allSets}</button>${CCG.sets.map(s=>`<button type="button" data-gset="${s.id}" aria-pressed="${gSet===s.id}">${s.name[L].split(":")[0]}</button>`).join("")}</div>
  <div class="pick">${Object.entries(x.types).map(([k,v])=>`<button type="button" data-gtype="${k}" aria-pressed="${gType===k}">${v}</button>`).join("")}${gSet==="all"?"":`<button type="button" data-gdeck aria-pressed="${gDeck}">${x.deckOnly} (24)</button><button type="button" data-list>${x.copyList}</button>`}</div>
  <div class="curve">${curve.map((n,i)=>`<button type="button" data-cost="${i+1}" aria-pressed="${gCost===i+1}"><span>${n}</span><i style="height:${n/max*70}px"></i><span>◆${i+1}${i===6?"+":""}</span></button>`).join("")}</div>
   <p class="sub">${x.shown(list.length)}</p><div class="gallery" id="gallery">${list.map(i=>cardHtml(i,{full:true,attr:`data-view="${i}"`}).replace(/<\/button>$/,(owned.has(i)?`<span class="own" title="${x.got}">✓</span>`:"")+"</button>")).join("")}</div>`;
  $("#gallery").scrollTop=top;
}
function decklist(btn){
  const s=setOf(gSet),n={};s.deck.forEach(i=>n[i]=(n[i]||0)+1);
  copy(`Sutra · ${s.name[L]}\n`+Object.keys(n).sort((a,b)=>CCG.cards[a].cost-CCG.cards[b].cost).map(i=>`${n[i]}× (${CCG.cards[i].cost}) ${CCG.cards[i].name[L]}`).join("\n")+"\nhttps://sutra.doepic.ai",btn,t().listDone);
}
function openView(id){
  viewing=id;const c=CCG.cards[id],v=$("#view");
   v.innerHTML=`${cardHtml(id,{full:true,tag:"article"})}<div class="lore">${c.phil?c.phil[L]:""}${c.shuka?`<em>${c.shuka[L]}</em>`:""}</div><div class="bar"><button type="button" data-hear>${t().hear}</button><button type="button" data-link>${t().link}</button><button type="button" data-close>${t().close}</button></div>`;
  v.classList.add("on");
  const card=v.querySelector(".tc");
  card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.transform=`perspective(900px) rotateX(${((e.clientY-r.top)/r.height-.5)*-18}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*18}deg)`};
  card.onpointerleave=()=>card.style.transform="";
}
function closeView(){viewing=null;$("#view").classList.remove("on")}

function render(lang){
  L=lang;const x=t();
  document.querySelectorAll("[data-c]").forEach(n=>n.innerHTML=x[n.dataset.c]);
  $("#chips").innerHTML=x.chips.map(c=>`<span>${typeof c==="function"?c(ids.length):c}</span>`).join("");
  $("#pramanas").innerHTML=x.pr.map(([sa,n,m])=>`<div><b lang="sa">${sa}</b><span>${n}</span><small>${m}</small></div>`).join("");
  altar();packs();if(!game)game=Rules.start(PUZZLES[pz]);puzzles();gallery();
  if(viewing)openView(viewing);
}
document.addEventListener("click",e=>{
  let b;const q=s=>(b=e.target.closest(s));
  if(q("#view")){
    if(e.target.closest("[data-hear]"))say(viewing);
    else if(e.target.closest("[data-link]"))copy(`https://sutra.doepic.ai/?${L!=="ru"?"lang="+L+"&":""}card=${viewing}`,e.target.closest("button"),t().copied);
    else if(e.target.closest("[data-close]")||e.target.id==="view")closeView();
  }
  else if(q("[data-box]"))openBox(b.dataset.box);
  else if(q("[data-go]"))$("#"+b.dataset.go).scrollIntoView();
  else if(q("[data-view]"))openView(b.dataset.view);
  else if(q("[data-pset]")){packSet=b.dataset.pset;pack=0;pulls=null;theme(packSet);packs()}
  else if(q("[data-pack]")){pack=+b.dataset.pack;pulls=null;packs()}
  else if(q("[data-tear]"))tear();
  else if(q("[data-flip]"))flip(+b.dataset.flip);
  else if(q("[data-flip-all]"))pulls.forEach((_,i)=>{if(!flipped.has(i))setTimeout(()=>{if(pulls&&!flipped.has(i))flip(i)},i*260)});
  else if(q("[data-again]")){pulls=null;packs()}
  else if(q("[data-puzzle]")){pz=+b.dataset.puzzle;theme(PUZZLES[pz].id);startPuzzle()}
  else if(q("[data-hand]"))pickHand(+b.dataset.hand);
  else if(q("[data-unit]"))pickUnit(b.dataset.unit);
  else if(q("[data-power]")){sel={kind:"power"};puzzles()}
  else if(q("[data-cancel]")){sel=null;puzzles()}
  else if(q("[data-hint]")){showHint=!showHint;puzzles()}
  else if(q("[data-reset]"))startPuzzle();
  else if(q("[data-save]"))saveSeal();
  else if(q("[data-share]"))shareSeal(b);
  else if(q("[data-gset]")){gSet=b.dataset.gset;gCost=null;if(gSet==="all")gDeck=false;else theme(gSet);gallery()}
  else if(q("[data-gtype]")){gType=b.dataset.gtype;gallery()}
  else if(q("[data-gdeck]")){gDeck=!gDeck;gCost=null;gallery()}
  else if(q("[data-cost]")){gCost=gCost===+b.dataset.cost?null:+b.dataset.cost;gallery()}
  else if(q("[data-list]"))decklist(b);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeView()});
document.addEventListener("pointermove",tilt,{passive:true});
function fromLink(){const id=new URLSearchParams(location.search).get("card");if(id&&CCG.cards[id])openView(id)}
return{render,fromLink};
})();
