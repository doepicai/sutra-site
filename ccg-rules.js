// Rules of one turn, mirrored from lib/game/ccg_engine.dart, and the three puzzles.
const PUZZLES=[
 {id:"source",mana:6,foeHp:7,myHp:6,pram:[],
  foe:["src_citadel_wall"],me:[["src_caravan"],["src_river_spirit"]],
  hand:["src_ink_drop","src_reed_pen","src_sound_wave","src_breath_prana","src_echo_cave"],deck:["src_clay_tablet","src_dawn_mist"],
  boss:{ru:"Хранитель Семиречья",en:"Guardian of Seven Rivers"},
  name:{ru:"Брешь в стене",en:"A breach in the wall"},
  goal:{ru:"Победите в этот ход. Между вами и Хранителем стоит Страж.",en:"Win this turn. A Taunt wall stands between you and the Guardian."},
  hint:{ru:"Заклинания не обязаны бить Стража существами. Берегите атаки для героя.",en:"Spells can break the Taunt for you. Save your attacks for the hero."}},
 {id:"veda",mana:8,foeHp:9,myHp:4,pram:[],
  foe:["veda_altar_stone"],me:[["veda_rishi_seer"],["veda_dawn_ushas"]],
  hand:["veda_surya_wheel","veda_marut_wind","veda_hymn_chant","veda_savitr_ray","veda_ghee_offering","veda_chandas_meter"],deck:["veda_sacred_grass"],
  boss:{ru:"Жрец Священного Огня",en:"Priest of Sacred Fire"},
  name:{ru:"Колесница зари",en:"Chariot of dawn"},
  goal:{ru:"Победите в этот ход. Считайте ману до последней капли.",en:"Win this turn. Count every drop of mana."},
  hint:{ru:"Рывок бьёт сразу. Дешёвое усиление и сила героя тоже урон.",en:"Charge strikes at once. A cheap buff and the hero power are damage too."}},
 {id:"forest",mana:7,foeHp:20,myHp:5,pram:["pratyaksha"],
  foe:["yama_avatar"],me:[["elephant"],["brahman_lotus"],["pure_witness"],["pupil"]],
  hand:["charioteer","atman_seal","neti_neti","gargi","agni","garuda"],deck:["spark"],
  boss:{ru:"Яма, Владыка Дхармы",en:"Yama, Lord of Dharma"},
  name:{ru:"Победа без удара",en:"Victory without a blow"},
  goal:{ru:"20 здоровья за ход не пробить. Соберите все 3 Праманы: одна уже ваша.",en:"20 health cannot fall in one turn. Gather all 3 Pramanas: you already hold one."},
  hint:{ru:"Стол полон, а нужному существу нужно место. Иногда ученик должен уйти.",en:"Your board is full, and the creature you need wants a seat. Sometimes the disciple must go."}}
];

const Rules={
  minion(id,uid){const c=CCG.cards[id];return{uid,id,atk:c.atk,hp:c.hp,taunt:c.kw.includes("taunt"),shield:c.kw.includes("divineShield"),leech:c.kw.includes("lifesteal"),ready:c.kw.includes("charge")}},
  start(p){
    let n=0;
    return{mana:p.mana,foeHp:p.foeHp,myHp:p.myHp,pram:[...p.pram],power:false,n:100,
      foe:p.foe.map(id=>this.minion(id,"f"+n++)),
      me:p.me.map(([id])=>({...this.minion(id,"m"+n++),ready:true})),
      hand:[...p.hand],deck:[...p.deck]};
  },
  won(s){return s.foeHp<=0||s.pram.length>=3},
  // What a card needs to be aimed at: null, "ally" or "enemy".
  aim(id){
    const c=CCG.cards[id],fx=c.kind==="spell"?c.spell:c.battlecry;
    if(!fx||!fx.target)return null;
    return fx.op==="buffMinion"?"ally":"enemy";
  },
  canPlay(s,i){
    const id=s.hand[i],c=CCG.cards[id];
    if(this.won(s)||s.mana<c.cost)return false;
    if(c.kind==="minion"&&s.me.length>=4)return false;
    if(c.kind==="spell"&&this.aim(id)==="ally"&&!s.me.length)return false;
    return true;
  },
  targets(s,aim,self){
    if(aim==="ally")return[...s.me.map(m=>m.uid),...(self?[self]:[])];
    return[...s.foe.map(m=>m.uid),"foe"];
  },
  hit(m,n){if(n<=0)return 0;if(m.shield){m.shield=false;return 0}m.hp-=n;return n},
  draw(s,n){for(let i=0;i<n;i++)if(s.deck.length&&s.hand.length<7)s.hand.push(s.deck.shift())},
  effect(s,fx,t){
    const find=u=>s.me.find(m=>m.uid===u)||s.foe.find(m=>m.uid===u);
    if(fx.op==="damageTarget"){if(t==="foe")s.foeHp-=fx.amount;else{const m=find(t);if(m)this.hit(m,fx.amount)}}
    else if(fx.op==="damageAllEnemies")s.foe.forEach(m=>this.hit(m,fx.amount));
    else if(fx.op==="healHero")s.myHp=Math.min(24,s.myHp+fx.amount);
    else if(fx.op==="buffMinion"){const m=find(t);if(m){m.atk+=fx.atk;m.hp+=fx.hp;if(fx.taunt)m.taunt=true}}
    else if(fx.op==="drawCard")this.draw(s,fx.amount);
    this.draw(s,fx.draw);
    if(fx.heal)s.myHp=Math.min(24,s.myHp+fx.heal);
    if(fx.face)s.foeHp-=fx.face;
    this.sweep(s);
  },
  sweep(s){
    for(const side of["me","foe"]){
      const dead=s[side].filter(m=>m.hp<=0);
      s[side]=s[side].filter(m=>m.hp>0);
      for(const m of dead){const d=CCG.cards[m.id].deathrattle;if(d&&side==="me")this.effect(s,d)}
    }
  },
  play(s,i,t){
    const id=s.hand[i],c=CCG.cards[id];
    s.mana-=c.cost;s.hand.splice(i,1);
    if(c.kind==="minion"){
      const m=this.minion(id,"m"+s.n++);s.me.push(m);
      if(c.battlecry)this.effect(s,c.battlecry,t==="self"?m.uid:t);
    }else if(c.spell)this.effect(s,c.spell,t);
    if(c.pramana&&!s.pram.includes(c.pramana))s.pram.push(c.pramana);
  },
  attackTargets(s){const w=s.foe.filter(m=>m.taunt);return w.length?w.map(m=>m.uid):[...s.foe.map(m=>m.uid),"foe"]},
  attack(s,uid,t){
    const a=s.me.find(m=>m.uid===uid);a.ready=false;
    if(t==="foe"){s.foeHp-=a.atk;if(a.leech)s.myHp=Math.min(24,s.myHp+a.atk)}
    else{const d=s.foe.find(m=>m.uid===t),n=this.hit(d,a.atk);if(a.leech)s.myHp=Math.min(24,s.myHp+n);this.hit(a,d.atk);this.sweep(s)}
  },
  usePower(s,t){s.mana-=2;s.power=true;this.effect(s,{op:"damageTarget",amount:1,draw:0},t)}
};
if(typeof module!=="undefined")module.exports={PUZZLES,Rules};
