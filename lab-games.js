/* Games tab (8 arcade games) + shared helpers for the Courses tab. Adapted from PeriodicLab's ideas, written natively for this app.
   Needs lab-data.js (window.LABD) and the page globals E, pos, per, grp, blk from periodic-table.html. */
(()=>{"use strict";
const D=window.LABD;if(!D||window.LABC)return;
const $=(s,r)=>(r||document).querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const J={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}}};
const KEY="codex-lab-v1";
let S=J.get(KEY,null);if(!S||typeof S!=="object"||Array.isArray(S))S={};
S.v=1;S.lang=S.lang==="en"?"en":"hi";S.mastered=Array.isArray(S.mastered)?S.mastered:[];S.best=S.best&&typeof S.best==="object"?S.best:{};S.sound=S.sound!==false;
const save=()=>J.set(KEY,S);
const T=(en,hi)=>S.lang==="hi"?hi:en;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const tdy=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
/* feeds the existing Daily goal + streak (same storage format as upgrade.js) */
function addP(ok,topic){const p=J.get("codex-pt-daily",null),P=p&&typeof p==="object"&&p.days&&typeof p.days==="object"?p:{v:1,days:{},topics:{}},t=tdy(),d=P.days[t]=P.days[t]||{n:0,c:0};d.n++;if(ok)d.c++;P.topics=P.topics||{};const x=P.topics[topic]=P.topics[topic]||[0,0];x[1]++;if(ok)x[0]++;J.set("codex-pt-daily",P)}
function speak(t){try{if(!S.sound||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-IN";u.rate=.95;speechSynthesis.speak(u)}catch(_){}}
const tm={tid:null,to:null};
function stopAll(){clearInterval(tm.tid);clearTimeout(tm.to);tm.tid=tm.to=null;try{window.speechSynthesis&&speechSynthesis.cancel()}catch(_){}}
const best=(k,v,low)=>{const o=S.best[k];if(o==null||(low?v<o:v>o)){S.best[k]=v;save();return true}return false};

/* ---------- styles ---------- */
const st=document.createElement("style");st.id="lab-css";
st.textContent=`.lg{padding:4px 0}.lgh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.lgb,.lgc{min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer}
.lgb.on,.lgc.on{background:var(--vio);color:#fff;border-color:var(--vio)}.lgb:disabled{opacity:.45;cursor:default}.lgb.dg{border-color:#e5484d;color:#e5484d}
.lgc{min-height:38px;padding:6px 12px;font-size:.82rem}.lgr{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:0 0 10px}
.lgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.lgk{text-align:left;padding:14px;border-radius:16px;border:1px solid var(--bd);background:var(--card);color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;gap:6px}
.lgk:hover{border-color:var(--vio)}.lgk b{font-size:1rem}.lgk span{font-size:.82rem;color:var(--mu);line-height:1.45}
.lgk i{font-style:normal;font-size:.72rem;font-weight:700;color:var(--gold)}.lgi{font-size:1.6rem}
.lgp{padding:14px;border-radius:16px;border:1px solid var(--bd);background:var(--card)}
.lgst{display:flex;gap:12px;flex-wrap:wrap;font-weight:700;font-size:.85rem;align-items:center}
.lgq{font-size:1.05rem;font-weight:700;line-height:1.5;margin:8px 0}.lgm{font-size:.8rem;color:var(--mu);line-height:1.5}
.lgx{margin:10px 0;padding:10px;border-left:3px solid var(--gold);font-size:.88rem;line-height:1.5}.lgx.ok{border-color:#34c27a}.lgx.bad{border-color:#e5484d}
.lgbig{font-size:2rem;font-weight:800;text-align:center;margin:10px 0;color:var(--gold)}
.lgo{display:flex;gap:10px;width:100%;text-align:left;margin:6px 0;padding:12px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;cursor:pointer;box-sizing:border-box}
.lgo.ok{border-color:#34c27a;background:rgba(52,194,122,.15)}.lgo.bad{border-color:#e5484d;background:rgba(229,72,77,.15)}.lgo.sel{border-color:var(--vio);background:color-mix(in srgb,var(--vio) 20%,transparent)}
.lgtrk{height:8px;border-radius:9px;background:var(--bd);overflow:hidden;margin:8px 0}.lgtrk>div{height:100%;background:var(--vio);transition:width .3s}
.lgbxs{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}.lgsub{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0;padding:10px;border:1px solid var(--bd);border-radius:12px}
.lgbx{display:inline-flex;width:34px;height:34px;border:2px solid var(--vio);border-radius:6px;align-items:center;justify-content:center;font-weight:800;font-size:.95rem;line-height:1}.lgbx i{font-style:normal;width:12px;text-align:center}
.lgpm{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font-size:1.2rem;font-weight:800;cursor:pointer}
.lgfb{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:4px 0}.lgfb span{padding:8px 2px;border-radius:8px;text-align:center;font-size:.74rem;font-weight:700;border:1px solid var(--bd)}
.lgfb .g{background:rgba(52,194,122,.25);border-color:#34c27a}.lgfb .r{background:rgba(229,72,77,.18);border-color:#e5484d}
.lgsc{overflow-x:auto;padding-bottom:6px}.lgrad{display:grid;grid-template-columns:repeat(18,minmax(30px,1fr));gap:3px;min-width:600px}
.lgrad button,.lgrad i{min-height:34px;border-radius:7px;border:1px solid var(--bd);background:var(--card);color:inherit;font-size:.68rem;font-weight:700;padding:0;cursor:pointer;font-style:normal}
.lgrad i{border:0;background:transparent;cursor:default}.lgrad button.h{background:rgba(229,72,77,.3)}.lgrad button.w{background:rgba(246,200,95,.3)}.lgrad button.c{background:rgba(66,153,225,.25)}.lgrad button.f{background:rgba(52,194,122,.5)}
.lgbld{display:grid;gap:3px;min-width:520px}.lgbld button,.lgbld i,.lgbld u{min-height:38px;border-radius:7px;border:1px dashed var(--bd);background:transparent;color:inherit;font-size:.74rem;font-weight:700;text-decoration:none;font-style:normal;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.lgbld u{border:0;color:var(--mu);cursor:default;font-size:.66rem}.lgbld i{border:0;cursor:default}.lgbld button.d{border-style:solid;border-color:#34c27a;background:rgba(52,194,122,.22);cursor:default}.lgbld button.x{border-color:#e5484d;background:rgba(229,72,77,.2)}
.lgcards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}@media(min-width:560px){.lgcards{grid-template-columns:repeat(4,1fr)}}
.lgcard{min-height:76px;padding:8px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:inherit;font:inherit;font-size:.78rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.3}
.lgcard.back{background:color-mix(in srgb,var(--vio) 28%,transparent);font-size:1.4rem}.lgcard.m{border-color:#34c27a;background:rgba(52,194,122,.2)}
.lgrung{display:flex;gap:10px;align-items:center;width:100%;margin:5px 0;padding:11px 12px;min-height:46px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:inherit;font:inherit;font-weight:700;cursor:pointer;text-align:left;box-sizing:border-box}
.lgrung em{font-style:normal;color:var(--gold);min-width:22px}.lgrung.sel{border-color:var(--vio);background:color-mix(in srgb,var(--vio) 22%,transparent)}.lgrung.bad{border-color:#e5484d;background:rgba(229,72,77,.15)}.lgrung.ok{border-color:#34c27a;background:rgba(52,194,122,.15)}
.lgin{padding:10px 12px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;box-sizing:border-box;flex:1;min-width:140px}
.lgbk{display:flex;gap:8px;flex-wrap:wrap}.lgbk .lgb{flex:1;min-width:120px}`;
document.head.appendChild(st);

/* ---------- tab plumbing ---------- */
const renders=[],stops=[stopAll];
function mkTab(id,label,render){
 const nav=$(".tabs");if(!nav||$("#"+id))return null;
 const b=document.createElement("button");b.className="tab";b.dataset.v=id;b.textContent=label;nav.appendChild(b);
 const sec=document.createElement("section");sec.id=id;sec.className="view";sec.innerHTML='<div class="pad"><div class="lg"></div></div>';
 const last=[...document.querySelectorAll(".view")].pop();last.parentNode.insertBefore(sec,last.nextSibling);
 const root=$(".lg",sec);
 b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id===id));render();scrollTo(0,0)});
 nav.addEventListener("click",ev=>{const t=ev.target.closest(".tab");if(t&&t!==b)stops.forEach(f=>f())});
 renders.push(()=>{if(sec.classList.contains("on"))render()});
 return root}
const langBar=()=>`<div class="lgr"><button class="lgc ${S.lang==="hi"?"on":""}" data-a="lang" data-v="hi">Hinglish</button><button class="lgc ${S.lang==="en"?"on":""}" data-a="lang" data-v="en">English</button><button class="lgc ${S.sound?"on":""}" data-a="snd">🔊 ${T("Voice","Awaaz")}: ${S.sound?"ON":"OFF"}</button></div>`;
function common(a,d){if(a==="lang"){S.lang=d.v==="en"?"en":"hi";save();renders.forEach(f=>f());return true}if(a==="snd"){S.sound=!S.sound;save();if(!S.sound)try{speechSynthesis.cancel()}catch(_){}renders.forEach(f=>f());return true}return false}
window.LABC={S,save,J,esc,T,shuf,pick,addP,speak,mkTab,langBar,common,stops,renders,tm};

/* ---------- Games ---------- */
const has=()=>typeof E!=="undefined"&&typeof pos==="function"&&typeof per==="function"&&typeof grp==="function"&&typeof blk==="function";
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:NaN};
let root=null,cur=null;const G={};
const back=`<button class="lgb" data-a="hub">← ${T("Arcade","Arcade")}</button>`;
const GAMES=[
 {id:"cf",ic:"⚛️",t:["Orbital Forge","Orbital Forge"],d:["Fill live Hund's-rule orbital boxes for atoms, Aufbau exceptions (Cr, Cu, Pd, Gd) and ions (Fe²⁺, Cr³⁺).","Live orbital boxes mein electrons bharo: Cr, Cu, Pd, Gd exceptions aur ions (Fe²⁺, Cr³⁺) ke saath."],b:"23 atoms & ions"},
 {id:"du",ic:"⚡",t:["60s Speed Duel","60s Speed Duel"],d:["Tap the element with the higher value before the 60 s clock ends. Radius, IE, EN, MP, BP, density.","60 second mein jis element ki value zyada hai uspar tap karo. Radius, IE, EN, MP, BP, density."],b:"Arcade · Combo ×4"},
 {id:"el",ic:"🔤",t:["Elemle (Periodic Wordle)","Elemle (Periodic Wordle)"],d:["Guess the mystery element in 6 tries using Z, group, period, block and EN clues.","6 tries mein chhupa element pehchano: Z, group, period, block aur EN clues se."],b:"6-try puzzle"},
 {id:"rd",ic:"📡",t:["Periodic Radar Hunt","Periodic Radar Hunt"],d:["Battleship on the periodic table. Probe cells and follow the hot/cold arrows to the target.","Periodic table par Battleship. Box scan karo aur hot/cold teer follow karke target pakdo."],b:"8 probes"},
 {id:"bd",ic:"🧱",t:["Table Builder Drop","Table Builder Drop"],d:["Snap each element into its blank Group & Period slot. 3 hearts, 4 stages.","Har element ko uske sahi Group aur Period slot mein bithao. 3 hearts, 4 stages."],b:"4 stages"},
 {id:"so",ic:"🗂️",t:["Bucket Sorter Rush","Bucket Sorter Rush"],d:["45-second classifier: oxides, magnetism, solubility, bridge bonds.","45 second mein oxides, magnetism, solubility aur bridge bonds sahi bucket mein daalo."],b:"45s sorter"},
 {id:"mm",ic:"🃏",t:["Memory Flip Match","Memory Flip Match"],d:["Flip cards to pair JEE/NEET traps, or match spoken Element Audio cards.","Cards palat kar JEE/NEET traps ki jodi banao ya bole hue Element Audio cards match karo."],b:"4 decks"},
 {id:"ld",ic:"🪜",t:["Trend Swap Ladder","Trend Swap Ladder"],d:["Swap scrambled items into the exact increasing/decreasing order (radii, IE, oxyacids...).","Bikhre items ko swap karke sahi increasing/decreasing order mein lagao (radii, IE, oxyacids...)."],b:"15 ladders"}];
const gt=g=>T(g.t[0],g.t[1]),gd=g=>T(g.d[0],g.d[1]);

function hub(){stopAll();cur=null;
 root.innerHTML=`<div class="hero g"><h2>🕹️ ${T("Game Arcade","Game Arcade (Hinglish)")}</h2><p>${T("8 games built on the element table. Every answer counts toward your Daily goal.","Element table par 8 games. Har answer tumhare Daily goal mein count hota hai.")}</p></div>${langBar()}<div class="lgg">${GAMES.map(g=>{const b=S.best[g.id];return `<button class="lgk" data-a="open" data-v="${g.id}"><span class="lgi">${g.ic}</span><b>${esc(gt(g))}</b><span>${esc(gd(g))}</span><i>${esc(g.b)}${b!=null?" · "+T("Best","Best")+": "+b+(g.id==="mm"?" %":""):""}</i></button>`}).join("")}</div>${has()?"":`<p class="lgm">Element data not found on this page.</p>`}`}

/* --- 1. Orbital Forge --- */
const CF=G.cf={list:[],i:0,pl:{},lives:3,streak:0,score:0,res:null,tag:"all"};
function cfNew(tag){CF.tag=tag;const l=tag==="all"?D.cfg:D.cfg.filter(x=>x.tag===tag);CF.list=shuf(l);CF.i=0;CF.lives=3;CF.streak=0;CF.score=0;cfLoad()}
function cfLoad(){const q=CF.list[CF.i%CF.list.length];CF.pl={};q.subshells.forEach(s=>CF.pl[s.name]=0);CF.res=null;speak(q.name)}
const cfQ=()=>CF.list[CF.i%CF.list.length],cfTot=q=>Object.values(q.answer).reduce((a,b)=>a+b,0),cfPl=()=>Object.values(CF.pl).reduce((a,b)=>a+b,0);
function cfView(){
 const chips=[["all",T("All (Atoms + Ions)","Sabhi (Atoms + Ions)")],["exception",T("Aufbau Exceptions","Exceptions (Cr, Cu, Pd...)")],["ion",T("Ions (4s leaves first)","Ions (4s pehle nikalta)")]].map(c=>`<button class="lgc ${CF.tag===c[0]?"on":""}" data-a="cftag" data-v="${c[0]}">${c[1]}</button>`).join("");
 const head=`<div class="lgh">${back}<div class="lgst"><span>${"♥".repeat(Math.max(0,CF.lives))}${"♡".repeat(Math.max(0,3-CF.lives))}</span><span>🔥 ${CF.streak}</span><span>${CF.score} pts</span></div></div><div class="lgr">${chips}</div>`;
 if(CF.lives<=0&&CF.res==null){best("cf",CF.score);return head+`<div class="lgp" style="text-align:center"><h3>${T("Game Over!","Game Khatam!")}</h3><p class="lgm">${T("Score","Score")}: <b>${CF.score}</b> · ${T("Best","Best")}: ${S.best.cf||0}</p><button class="lgb on" data-a="cftag" data-v="${CF.tag}">↻ ${T("Play again","Phir se khelo")}</button></div>`}
 const q=cfQ(),left=cfTot(q)-cfPl();
 const subs=q.subshells.map(s=>{const c=CF.pl[s.name],bx=Array.from({length:s.boxes},(_,i)=>`<span class="lgbx"><i>${c>i?"↑":""}</i><i>${c>i+s.boxes?"↓":""}</i></span>`).join("");
  return `<div class="lgsub"><b style="min-width:30px">${esc(s.name)}</b><button class="lgpm" data-a="cfm" data-v="${esc(s.name)}" aria-label="remove electron">−</button><span class="lgbxs">${bx}</span><button class="lgpm" data-a="cfp" data-v="${esc(s.name)}" aria-label="add electron">+</button><span class="lgm">${c}/${s.max}</span></div>`}).join("");
 let r="";if(CF.res!=null)r=`<div class="lgx ${CF.res?"ok":"bad"}"><b>${CF.res?T("Correct!","Sahi!"):T("Not quite.","Galat.")}</b> ${esc(T(q.whyEn,q.whyHi))}<br><b>${esc(q.symbol)}:</b> ${esc(q.core)} ${q.subshells.map(s=>s.name+"<sup>"+q.answer[s.name]+"</sup>").join(" ")}</div><button class="lgb on" data-a="cfnext">${CF.lives<=0?T("Finish","Khatam"):T("Next →","Aage →")}</button>`;
 return head+`<div class="lgp"><div class="lgbig">${esc(q.symbol)} <small style="font-size:.9rem;color:var(--mu)">Z=${q.z} · ${esc(q.name)}</small></div><p class="lgm" style="text-align:center">${T("Core","Core")}: <b>${esc(q.core)}</b> · ${T("Place","Bharo")} <b>${cfTot(q)}</b> ${T("electrons (valence). Remaining","electrons. Bache")}: <b>${left}</b></p>${subs}${CF.res==null?`<button class="lgb on" data-a="cfcheck" ${left!==0?"disabled":""}>${T("Check ✓","Check karo ✓")}</button>`:r}</div>`}
function cfAct(a,d){
 if(a==="cftag"){cfNew(d.v);return true}
 if(CF.lives<=0&&CF.res==null)return true;
 if(CF.res!=null&&a!=="cfnext")return true;
 const q=cfQ();
 if(a==="cfp"||a==="cfm"){const s=q.subshells.find(x=>x.name===d.v);if(!s)return true;const c=CF.pl[s.name];if(a==="cfp"&&c<s.max&&cfPl()<cfTot(q))CF.pl[s.name]=c+1;if(a==="cfm"&&c>0)CF.pl[s.name]=c-1;return true}
 if(a==="cfcheck"){if(cfPl()!==cfTot(q))return true;const ok=q.subshells.every(s=>CF.pl[s.name]===q.answer[s.name]);CF.res=ok;addP(ok,"Orbitals");if(ok){CF.streak++;CF.score+=15*Math.min(4,CF.streak)}else{CF.streak=0;CF.lives--}return true}
 if(a==="cfnext"){if(CF.lives<=0){CF.res=null;return true}CF.i++;cfLoad();return true}
 return false}

/* --- 2. 60s Speed Duel --- */
const DU=G.du={t:60,score:0,combo:0,q:null,res:null,over:false,lock:false,hi:false};
const DUM=[["rad","Larger atomic radius?","Bada atomic radius?","pm"],["ie","Higher 1st ionization energy?","Zyada 1st ionization energy?","eV"],["en","Higher electronegativity?","Zyada electronegativity?",""],["mp","Higher melting point?","Zyada melting point?","K"],["bp","Higher boiling point?","Zyada boiling point?","K"],["rho","Higher density?","Zyada density?","g/cm³"]];
function duQ(){for(let k=0;k<400;k++){const m=pick(DUM),a=pick(E),b=pick(E);if(a.z===b.z||a.z>103||b.z>103)continue;const x=num(a[m[0]]),y=num(b[m[0]]);if(!isFinite(x)||!isFinite(y))continue;if(Math.abs(x-y)/Math.max(Math.abs(x),Math.abs(y))<.08)continue;return{m,a,b,x,y}}return null}
function duNew(){stopAll();Object.assign(DU,{t:60,score:0,combo:0,res:null,over:false,lock:false});DU.q=duQ();tm.tid=setInterval(()=>{DU.t--;const el=$("#lgt");if(el)el.textContent=DU.t+"s";if(DU.t<=0){stopAll();DU.over=true;best("du",DU.score);draw()}},1000)}
function duView(){
 const head=`<div class="lgh">${back}<div class="lgst"><span id="lgt">${DU.t}s</span><span>🔥 ×${Math.min(4,1+Math.floor(DU.combo/3))}</span><span>${DU.score} pts</span></div></div>`;
 if(DU.over)return head+`<div class="lgp" style="text-align:center"><h3>${T("Time up!","Time khatam!")}</h3><p class="lgm">${T("Score","Score")}: <b>${DU.score}</b> · ${T("Best","Best")}: ${S.best.du||0}</p><button class="lgb on" data-a="dustart">↻ ${T("Play again","Phir se khelo")}</button></div>`;
 const q=DU.q;if(!q)return head+`<p class="lgm">No data.</p>`;
 const btn=(e,v,i)=>{let c="lgo";if(DU.res){const w=(q.x>q.y?0:1)===i;if(w)c+=" ok";else if(DU.res.pick===i)c+=" bad"}return `<button class="${c}" data-a="dupick" data-v="${i}" ${DU.res?"disabled":""}><b style="font-size:1.4rem">${esc(e.s)}</b> <span>${esc(e.n)}${DU.res?" · <b>"+esc(v)+" "+esc(q.m[3])+"</b>":""}</span></button>`};
 return head+`<div class="lgp"><div class="lgq">${esc(T(q.m[1],q.m[2]))}</div>${btn(q.a,q.a[q.m[0]],0)}${btn(q.b,q.b[q.m[0]],1)}</div>`}
function duAct(a,d){
 if(a==="dustart"){duNew();return true}
 if(a==="dupick"&&!DU.over&&!DU.res&&!DU.lock){const q=DU.q,i=+d.v,ok=(q.x>q.y?0:1)===i;DU.res={pick:i,ok};addP(ok,"Speed Duel");if(ok){DU.combo++;DU.score+=10*Math.min(4,1+Math.floor(DU.combo/3))}else DU.combo=0;DU.lock=true;
  tm.to=setTimeout(()=>{DU.lock=false;DU.res=null;DU.q=duQ();if(cur==="du")draw()},ok?550:1100);return true}
 return false}

/* --- 3. Elemle --- */
const EL=G.el={target:null,g:[],over:false,won:false,msg:""};
function elNew(){const pool=E.filter(e=>e.z<=103&&isFinite(num(e.en)));EL.target=pick(pool);EL.g=[];EL.over=false;EL.won=false;EL.msg=""}
function elCmp(g,t){
 const arrow=(x,y)=>x===y?["g","✓ "+x]:["r",(y>x?"↑ ":"↓ ")+x];
 const gx=grp(g.z),gt2=grp(t.z),gr=gx===gt2?["g","✓ "+gx]:(typeof gx==="number"&&typeof gt2==="number"?["r",(gt2>gx?"↑ ":"↓ ")+gx]:["r","✗ "+gx]);
 return [arrow(g.z,t.z),gr,arrow(per(g.z),per(t.z)),blk(g.z)===blk(t.z)?["g","✓ "+blk(g.z)]:["r","✗ "+blk(g.z)],arrow(num(g.en),num(t.en))]}
function elView(){
 const head=`<div class="lgh">${back}<div class="lgst"><span>${EL.g.length}/6 ${T("tries","tries")}</span></div></div>`;
 const rows=EL.g.map(g=>`<div class="lgm" style="margin-top:8px"><b>${esc(g.n)}</b> (${esc(g.s)})</div><div class="lgfb">${elCmp(g,EL.target).map(c=>`<span class="${c[0]}">${esc(c[1])}</span>`).join("")}</div>`).join("");
 const legend=`<div class="lgfb" style="opacity:.75"><span>Z</span><span>${T("Group","Group")}</span><span>${T("Period","Period")}</span><span>${T("Block","Block")}</span><span>EN</span></div>`;
 let foot="";
 if(EL.over)foot=`<div class="lgx ${EL.won?"ok":"bad"}"><b>${EL.won?T("You got it!","Sahi pakda!"):T("Out of tries. It was","Tries khatam. Element tha")}: ${esc(EL.target.n)} (${esc(EL.target.s)}, Z=${EL.target.z})</b></div><button class="lgb on" data-a="elnew">↻ ${T("New element","Naya element")}</button>`;
 else foot=`<div class="lgr"><input class="lgin" id="lgin" list="lgel" placeholder="${T("Type an element name or symbol","Element ka naam ya symbol likho")}" autocomplete="off" autocapitalize="off"><button class="lgb on" data-a="elguess">${T("Guess","Guess")}</button></div><datalist id="lgel">${E.filter(e=>e.z<=103).map(e=>`<option value="${esc(e.n)}">`).join("")}</datalist>`;
 return head+`<div class="lgp"><p class="lgm">${T("Arrows point toward the mystery element's value. Green = exact match.","Teer mystery element ki taraf ishara karte hain. Green = bilkul sahi.")}</p>${legend}${rows}${EL.msg?`<p class="lgm" style="color:#e5484d">${esc(EL.msg)}</p>`:""}${foot}</div>`}
function elAct(a){
 if(a==="elnew"){elNew();return true}
 if(a==="elguess"&&!EL.over){const v=(($("#lgin")||{}).value||"").trim().toLowerCase();const g=E.find(e=>e.z<=103&&(e.n.toLowerCase()===v||e.s.toLowerCase()===v));
  if(!g){EL.msg=T("Not an element I know. Check the spelling.","Ye element nahi mila. Spelling check karo.");return true}
  if(EL.g.some(x=>x.z===g.z)){EL.msg=T("Already guessed.","Pehle hi guess kar chuke ho.");return true}
  EL.msg="";EL.g.push(g);speak(g.n);const ok=g.z===EL.target.z;if(ok||EL.g.length>=6){EL.over=true;EL.won=ok;addP(ok,"Elemle");if(ok)best("el",7-EL.g.length)}return true}
 return false}

/* --- 4. Radar Hunt --- */
const RD=G.rd={t:null,probes:[],over:false,won:false,max:8};
let _rc=null;const rdCells=()=>_rc||(_rc=E.filter(e=>pos(e.z)[0]<=7));
function rdNew(){RD.t=pick(rdCells());RD.probes=[];RD.over=false;RD.won=false}
function rdView(){
 const head=`<div class="lgh">${back}<div class="lgst"><span>${T("Probes left","Probes bache")}: ${RD.max-RD.probes.length}</span></div></div>`;
 const tp=pos(RD.t.z),by={};RD.probes.forEach(z=>by[z]=1);
 let cells="";
 for(let r=1;r<=7;r++)for(let c=1;c<=18;c++){const e=rdCells().find(x=>{const p=pos(x.z);return p[0]===r&&p[1]===c});
  if(!e){cells+="<i></i>";continue}
  if(by[e.z]){const dr=tp[0]-r,dc=tp[1]-c,d=Math.abs(dr)+Math.abs(dc),ar=[["↖","↑","↗"],["←","●","→"],["↙","↓","↘"]][Math.sign(dr)+1][Math.sign(dc)+1];
   cells+=`<button class="${d===0?"f":d<=2?"h":d<=5?"w":"c"}" disabled title="${esc(e.n)}">${esc(e.s)}<br>${ar}${d}</button>`}
  else cells+=`<button data-a="rdp" data-v="${e.z}" ${RD.over?"disabled":""} aria-label="${esc(e.n)}">·</button>`}
 let foot="";if(RD.over)foot=`<div class="lgx ${RD.won?"ok":"bad"}"><b>${RD.won?T("Target found!","Target mil gaya!"):T("Out of probes. It was","Probes khatam. Target tha")}: ${esc(RD.t.n)} (${esc(RD.t.s)}) · ${T("Period","Period")} ${tp[0]}, ${T("Group","Group")} ${tp[1]}</b></div><button class="lgb on" data-a="rdnew">↻ ${T("New hunt","Naya hunt")}</button>`;
 return head+`<div class="lgp"><p class="lgm">${T("Tap a cell to probe. The arrow shows where the target is; the number is the grid distance (🔴 ≤2 hot, 🟡 ≤5 warm, 🔵 cold).","Cell par tap karke scan karo. Teer target ki disha batata hai, number grid distance hai (🔴 ≤2 hot, 🟡 ≤5 warm, 🔵 cold).")}</p><div class="lgsc"><div class="lgrad">${cells}</div></div>${foot}</div>`}
function rdAct(a,d){
 if(a==="rdnew"){rdNew();return true}
 if(a==="rdp"&&!RD.over){const z=+d.v;if(RD.probes.includes(z))return true;RD.probes.push(z);const e=E.find(x=>x.z===z);speak(e.n);if(z===RD.t.z){RD.over=true;RD.won=true;addP(true,"Radar");best("rd",RD.max+1-RD.probes.length)}else if(RD.probes.length>=RD.max){RD.over=true;addP(false,"Radar")}return true}
 return false}

/* --- 5. Table Builder Drop --- */
const BD=G.bd={s:0,q:[],i:0,placed:{},hearts:3,score:0,wrong:null,done:false,over:false};
function bdEls(st){return E.filter(e=>{const p=pos(e.z);return st.rows.includes(p[0])&&st.cols.includes(p[1])})}
function bdStage(n){BD.s=n;const st=D.builder[n];BD.q=shuf(bdEls(st));BD.i=0;BD.placed={};BD.wrong=null;BD.done=false}
function bdNew(){BD.hearts=3;BD.score=0;BD.over=false;bdStage(0)}
function bdView(){
 const st=D.builder[BD.s],els=bdEls(st),cur2=BD.q[BD.i];
 const head=`<div class="lgh">${back}<div class="lgst"><span>${"♥".repeat(Math.max(0,BD.hearts))}${"♡".repeat(Math.max(0,3-BD.hearts))}</span><span>${T("Stage","Stage")} ${BD.s+1}/${D.builder.length}</span><span>${BD.score} pts</span></div></div>`;
 if(BD.over)return head+`<div class="lgp" style="text-align:center"><h3>${BD.hearts<=0?T("Game Over!","Game Khatam!"):T("All stages cleared!","Saare stages clear!")}</h3><p class="lgm">${T("Score","Score")}: <b>${BD.score}</b> · ${T("Best","Best")}: ${S.best.bd||0}</p><button class="lgb on" data-a="bdnew">↻ ${T("Play again","Phir se khelo")}</button></div>`;
 let g=`<div class="lgbld" style="grid-template-columns:44px repeat(${st.cols.length},1fr)"><u></u>${st.cols.map(c=>`<u>G${c}</u>`).join("")}`;
 st.rows.forEach(r=>{g+=`<u>P${r}</u>`;st.cols.forEach(c=>{const e=els.find(x=>{const p=pos(x.z);return p[0]===r&&p[1]===c});
  if(!e)g+="<i></i>";else if(BD.placed[e.z])g+=`<button class="d" disabled>${esc(e.s)}</button>`;else g+=`<button data-a="bds" data-r="${r}" data-c="${c}" class="${BD.wrong===r+"-"+c?"x":""}" aria-label="Period ${r} Group ${c}"></button>`})});
 g+="</div>";
 let top="";
 if(BD.done)top=`<div class="lgx ok"><b>${T("Stage cleared!","Stage clear!")}</b></div><button class="lgb on" data-a="bdnext">${BD.s+1>=D.builder.length?T("Finish","Khatam"):T("Next stage →","Agla stage →")}</button>`;
 else if(cur2)top=`<div class="lgbig">${esc(cur2.s)} <small style="font-size:.95rem;color:var(--mu)">${esc(cur2.n)} · Z=${cur2.z}</small></div>`;
 return head+`<div class="lgp"><b>${esc(st.title)}</b><p class="lgm">${esc(st.desc)} ${T("Tap the slot where the element belongs.","Jis slot mein element aata hai usme tap karo.")}</p>${top}<div class="lgsc">${g}</div></div>`}
function bdAct(a,d){
 if(a==="bdnew"){bdNew();return true}
 if(a==="bdnext"){if(BD.s+1>=D.builder.length){BD.over=true;best("bd",BD.score)}else bdStage(BD.s+1);return true}
 if(a==="bds"&&!BD.done&&!BD.over){const cu=BD.q[BD.i],p=pos(cu.z),ok=p[0]===+d.r&&p[1]===+d.c;addP(ok,"Table Builder");
  if(ok){BD.placed[cu.z]=1;BD.score+=10;BD.wrong=null;speak(cu.n);BD.i++;if(BD.i>=BD.q.length){BD.done=true;BD.score+=20}}
  else{BD.hearts--;BD.wrong=d.r+"-"+d.c;if(BD.hearts<=0){BD.over=true;best("bd",BD.score)}}return true}
 return false}

/* --- 6. Bucket Sorter Rush --- */
const SO=G.so={deck:0,q:[],i:0,t:45,score:0,over:false,started:false,fb:null};
function soNew(n){stopAll();SO.deck=n;SO.q=shuf(D.sorter[n].items);SO.i=0;SO.t=45;SO.score=0;SO.over=false;SO.started=true;SO.fb=null;
 tm.tid=setInterval(()=>{SO.t--;const el=$("#lgt");if(el)el.textContent=SO.t+"s";if(SO.t<=0){stopAll();SO.over=true;best("so",SO.score);draw()}},1000)}
function soView(){
 const chips=D.sorter.map((x,i)=>`<button class="lgc ${SO.deck===i&&SO.started?"on":""}" data-a="sodeck" data-v="${i}">${esc(x.title)}</button>`).join("");
 const head=`<div class="lgh">${back}<div class="lgst"><span id="lgt">${SO.started?SO.t+"s":"45s"}</span><span>${SO.score} pts</span></div></div><div class="lgr">${chips}</div>`;
 if(!SO.started)return head+`<div class="lgp"><p class="lgm">${T("Pick a deck to start the 45-second timer. +10 for correct, −5 for wrong.","Deck chuno, 45 second ka timer shuru ho jayega. Sahi par +10, galat par −5.")}</p></div>`;
 if(SO.over)return head+`<div class="lgp" style="text-align:center"><h3>${T("Time up!","Time khatam!")}</h3><p class="lgm">${T("Score","Score")}: <b>${SO.score}</b> · ${T("Best","Best")}: ${S.best.so||0}</p><button class="lgb on" data-a="sodeck" data-v="${SO.deck}">↻ ${T("Play again","Phir se khelo")}</button></div>`;
 const dk=D.sorter[SO.deck],it=SO.q[SO.i%SO.q.length];
 return head+`<div class="lgp"><p class="lgm">${esc(dk.subtitle)}</p><div class="lgbig">${esc(it.label)}</div>${SO.fb?`<p class="lgm" style="text-align:center;color:${SO.fb.ok?"#34c27a":"#e5484d"}">${SO.fb.ok?"✓":"✗ "+T("It is","Sahi hai")+": "+esc(SO.fb.ans)}</p>`:""}<div class="lgbk">${dk.buckets.map((b,i)=>`<button class="lgb" data-a="sopick" data-v="${i}">${esc(b)}</button>`).join("")}</div></div>`}
function soAct(a,d){
 if(a==="sodeck"){soNew(+d.v);return true}
 if(a==="sopick"&&SO.started&&!SO.over){const dk=D.sorter[SO.deck],it=SO.q[SO.i%SO.q.length],ok=dk.buckets[+d.v]===it.bucket;addP(ok,"Sorter");if(ok)SO.score+=10;else SO.score=Math.max(0,SO.score-5);SO.fb={ok,ans:it.bucket};SO.i++;if(SO.i>0&&SO.i%SO.q.length===0)SO.q=shuf(SO.q);return true}
 return false}

/* --- 7. Memory Flip Match --- */
const MM=G.mm={deck:null,cards:[],open:[],matched:0,moves:0,lock:false,done:false};
function mmNew(n){stopAll();const dk=D.memory[n];let pairs;
 if(dk.isAudioElements)pairs=shuf(dk.elementZs).slice(0,6).map(z=>{const e=E.find(x=>x.z===z);return {a:"Z = "+z,b:e.n,say:e.n}});
 else pairs=dk.pairs.map(p=>({a:p.a,b:p.b}));
 const cards=[];pairs.forEach((p,i)=>{cards.push({k:i,t:p.a,say:p.say,s:0});cards.push({k:i,t:p.b,say:p.say,s:0})});
 Object.assign(MM,{deck:n,cards:shuf(cards),open:[],matched:0,moves:0,lock:false,done:false,total:pairs.length})}
function mmView(){
 const chips=D.memory.map((x,i)=>`<button class="lgc ${MM.deck===i?"on":""}" data-a="mmdeck" data-v="${i}">${esc(x.title)}</button>`).join("");
 const head=`<div class="lgh">${back}<div class="lgst"><span>${T("Matches","Matches")}: ${MM.matched}/${MM.total||0}</span><span>${T("Moves","Moves")}: ${MM.moves}</span></div></div><div class="lgr">${chips}</div>`;
 if(MM.deck==null)return head+`<div class="lgp"><p class="lgm">${T("Pick a deck. Flip two cards; matching pairs stay open.","Deck chuno. Do cards palto; match hone par khule rehte hain.")}</p></div>`;
 const grid=MM.cards.map((c,i)=>{const up=c.s===1||c.s===2;return `<button class="lgcard ${c.s===2?"m":up?"":"back"}" data-a="mmflip" data-v="${i}" ${up?"disabled":""}>${up?esc(c.t):"?"}</button>`}).join("");
 const sc=Math.max(10,100-(MM.moves-MM.total)*8);
 return head+`<div class="lgp"><div class="lgcards">${grid}</div>${MM.done?`<div class="lgx ok"><b>${T("All pairs matched!","Saari jodiyan mil gayi!")} ${T("Score","Score")}: ${sc}%</b></div><button class="lgb on" data-a="mmdeck" data-v="${MM.deck}">↻ ${T("Shuffle & replay","Shuffle karke phir khelo")}</button>`:""}</div>`}
function mmAct(a,d){
 if(a==="mmdeck"){mmNew(+d.v);return true}
 if(a==="mmflip"&&!MM.lock&&!MM.done){const c=MM.cards[+d.v];if(!c||c.s)return true;c.s=1;MM.open.push(c);if(c.say)speak(c.say);
  if(MM.open.length===2){MM.moves++;const[x,y]=MM.open;if(x.k===y.k){x.s=y.s=2;MM.open=[];MM.matched++;addP(true,"Memory Flip");if(MM.matched===MM.total){MM.done=true;best("mm",Math.max(10,100-(MM.moves-MM.total)*8))}}
   else{addP(false,"Memory Flip");MM.lock=true;tm.to=setTimeout(()=>{x.s=y.s=0;MM.open=[];MM.lock=false;if(cur==="mm")draw()},900)}}
  return true}
 return false}

/* --- 8. Trend Swap Ladder --- */
const LD=G.ld={list:[],i:0,items:[],sel:null,res:null,tries:0,score:0};
function ldLoad(){const q=LD.list[LD.i%LD.list.length];let it=shuf(q.items);for(let k=0;k<10&&it.join("|")===q.correctOrder.join("|");k++)it=shuf(q.items);LD.items=it;LD.sel=null;LD.res=null;LD.tries=0}
function ldNew(){LD.list=shuf(D.ladders);LD.i=0;LD.score=0;ldLoad()}
function ldView(){
 const q=LD.list[LD.i%LD.list.length];
 const head=`<div class="lgh">${back}<div class="lgst"><span>${LD.i%LD.list.length+1}/${LD.list.length}</span><span>${LD.score} pts</span></div></div>`;
 const rows=LD.items.map((x,i)=>{let c="lgrung";if(LD.sel===i)c+=" sel";if(LD.res!=null)c+=x===q.correctOrder[i]?" ok":" bad";return `<button class="${c}" data-a="ldsel" data-v="${i}"><em>${i+1}</em>${esc(x)}</button>`}).join("");
 let foot="";
 if(LD.res===true)foot=`<div class="lgx ok"><b>${T("Perfect order!","Bilkul sahi order!")}</b> ${esc(q.explanation)}</div><button class="lgb on" data-a="ldnext">${T("Next ladder →","Agli ladder →")}</button>`;
 else foot=`${LD.res===false?`<div class="lgx bad"><b>${T("Not yet.","Abhi nahi.")}</b> ${T("Red rungs are in the wrong place.","Laal rungs galat jagah par hain.")}</div>`:""}<div class="lgr"><button class="lgb on" data-a="ldcheck">${T("Lock order ✓","Order lock karo ✓")}</button><button class="lgb" data-a="ldshow">${T("Show answer","Answer dikhao")}</button><button class="lgb" data-a="ldnext">${T("Skip →","Skip →")}</button></div>`;
 return head+`<div class="lgp"><div class="lgq">${esc(q.prompt)}</div><p class="lgm">${esc(q.direction)} · ${T("Tap two rungs to swap them.","Do rungs par tap karke unhe swap karo.")}</p>${rows}${foot}</div>`}
function ldAct(a,d){
 const q=LD.list[LD.i%LD.list.length];
 if(a==="ldnext"){LD.i++;ldLoad();return true}
 if(a==="ldshow"){LD.items=[...q.correctOrder];LD.res=true;LD.tries=99;return true}
 if(a==="ldsel"&&LD.res!==true){const i=+d.v;if(LD.sel==null)LD.sel=i;else{if(LD.sel!==i){[LD.items[LD.sel],LD.items[i]]=[LD.items[i],LD.items[LD.sel]]}LD.sel=null;LD.res=null}return true}
 if(a==="ldcheck"&&LD.res!==true){const ok=LD.items.join("|")===q.correctOrder.join("|");LD.tries++;LD.res=ok;if(ok){addP(true,"Trend Ladder");LD.score+=LD.tries===1?20:10;best("ld",LD.score)}else if(LD.tries===1)addP(false,"Trend Ladder");return true}
 return false}

const IMPL={cf:[cfView,cfAct,()=>cfNew("all")],du:[duView,duAct,()=>{stopAll();DU.over=false;DU.t=60;DU.score=0;DU.combo=0;DU.res=null;DU.q=null;DU.started=false}],el:[elView,elAct,elNew],rd:[rdView,rdAct,rdNew],bd:[bdView,bdAct,bdNew],so:[soView,soAct,()=>{stopAll();SO.started=false;SO.over=false;SO.score=0;SO.t=45}],mm:[mmView,mmAct,()=>{stopAll();MM.deck=null;MM.cards=[];MM.matched=0;MM.moves=0;MM.total=0;MM.done=false;MM.lock=false}],ld:[ldView,ldAct,ldNew]};
/* Speed Duel waits for an explicit Start so the clock does not run while the card is unread */
function duGate(){return `<div class="lgh">${back}</div><div class="lgp" style="text-align:center"><h3>${T("60s Speed Duel","60s Speed Duel")}</h3><p class="lgm">${T("Tap the element with the higher value. Combo up to ×4. Best","Zyada value wale element par tap karo. Combo ×4 tak. Best")}: ${S.best.du||0}</p><button class="lgb on" data-a="dustart">▶ ${T("Start","Shuru karo")}</button></div>`}
function draw(){if(!root)return;if(!cur){hub();return}
 if(cur==="du"&&!tm.tid&&!DU.over){root.innerHTML=duGate();return}
 if(cur==="ld"&&!LD.list.length)ldNew();
 root.innerHTML=IMPL[cur][0]()}
function init(){
 if(!has()||!$(".tabs"))return;
 root=mkTab("vg","🕹️ Games",()=>draw());if(!root)return;
 root.addEventListener("click",ev=>{const el=ev.target.closest("[data-a]");if(!el)return;const a=el.dataset.a,d=el.dataset;
  if(common(a,d))return;
  if(a==="hub"){hub();return}
  if(a==="open"){stopAll();cur=d.v;IMPL[cur][2]();draw();return}
  if(cur&&IMPL[cur][1](a,d)!==false)draw()});
 root.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target.id==="lgin"){ev.preventDefault();if(cur==="el"&&elAct("elguess")!==false)draw()}});
 hub()}
window.__LAB_TEST__={G,D,elCmp,duQ,bdEls,rdCells,pos:()=>pos};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
