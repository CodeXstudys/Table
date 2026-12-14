/* CodexStudys Games tab: 7 original games built on this table's own data (E, MN tricks, cfg, pos, grp/per/blk/cat). No external code. Best scores: localStorage "codex-games-v1". */
(()=>{"use strict";
if(typeof E==="undefined"||typeof MN==="undefined")return;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="codex-games-v1";
let B={};try{B=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(_){B={}}
const saveB=()=>{try{localStorage.setItem(KEY,JSON.stringify(B))}catch(_){}};
const best=(id,v,low)=>{const o=B[id],nb=o==null||(low?v<o:v>o);if(nb){B[id]=v;saveB()}return nb};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const nv=v=>v===""||v==null||isNaN(+v)?null:+v;
const POOL=E.filter(e=>e.z<=86);
const WCn={};Object.keys(MN).forEach(k=>WCn[MN[k]]=(WCn[MN[k]]||0)+1);
const TU=POOL.filter(e=>MN[e.s]&&WCn[MN[e.s]]==1);
const typ=z=>{const n=CATS[cat(z)][0];return n=="Metalloid"?"Metalloid":/Nonmetal|Halogen|Noble/.test(n)?"Non-metal":"Metal"};
let tid=null,root=null,cur=null;
const stop=()=>{clearInterval(tid);tid=null};

/* ---------- shared result screen ---------- */
function result(el,g,score,label,low){
 stop();const nb=best(g.id,score,low);
 el.innerHTML=`<div class="gm-res"><div class="gm-big">${esc(score)}</div><div>${label}</div><div class="note">${nb?"🏆 New best!":"Best: "+esc(B[g.id])}</div><div class="gm-row"><button class="gm-b" data-again>▶ Play again</button><button class="gm-b gm-o" data-back>All games</button></div></div>`;
 el.querySelector("[data-again]").onclick=()=>run(g);
 el.querySelector("[data-back]").onclick=home;
}

/* ---------- 1. 60s Speed Duel ---------- */
function duel(el,g){
 let sc=0,st=0,ok=0,tot=0,end=Date.now()+60000,q=nextQ();
 function nextQ(){
  const e=pick(POOL),t=Math.random()*4|0;
  const opts=f=>{const s=new Set([f(e)]);while(s.size<4)s.add(f(pick(POOL)));return shuf([...s])};
  if(t==0)return{q:`Symbol of <b>${esc(e.n)}</b>?`,a:e.s,o:opts(x=>x.s)};
  if(t==1)return{q:`Which element has symbol <b>${esc(e.s)}</b>?`,a:e.n,o:opts(x=>x.n)};
  if(t==2)return{q:`Atomic number <b>${e.z}</b> is`,a:e.s,o:opts(x=>x.s)};
  const k=pick(TU);return{q:`Trick word <b>“${MN[k.s]}”</b> stands for`,a:k.s,o:(()=>{const s=new Set([k.s]);while(s.size<4)s.add(pick(TU).s);return shuf([...s])})()};
 }
 function paint(){
  el.innerHTML=`<div class="gm-hud"><span id="gmT">⏱ 60</span><span>Score ${sc}</span><span>🔥 ${st}</span></div><div class="gm-q">${q.q}</div><div class="gm-opts">${q.o.map(o=>`<button class="gm-b gm-o" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div><div class="note">Sahi = +10 (streak bonus). Galat = streak toot + 2s penalty.</div>`;
  el.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{tot++;if(b.dataset.o===q.a){ok++;sc+=10+Math.min(st,5)*2;st++}else{st=0;end-=2000}q=nextQ();paint()});
 }
 paint();
 tid=setInterval(()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000)),t=$("#gmT");if(t)t.textContent="⏱ "+l;if(l<=0)result(el,g,sc,`${ok}/${tot} sahi`)},200);
}

/* ---------- 2. Elemle (periodic wordle) ---------- */
function elemle(el,g){
 const sec=pick(POOL),MAX=8,gs=[];let msg="";
 const row=x=>{
  const c=(ok,t)=>`<span class="gm-c ${ok?"gk":"gn"}">${t}</span>`;
  return `<div class="gm-gr">${c(x===sec,esc(x.s)+"<small>"+esc(x.n)+"</small>")}${c(x.z==sec.z,x.z+(x.z<sec.z?" ↑":x.z>sec.z?" ↓":""))}${c(grp(x.z)==grp(sec.z),grp(x.z))}${c(per(x.z)==per(sec.z),per(x.z))}${c(blk(x.z)==blk(sec.z),blk(x.z))}${c(cat(x.z)==cat(sec.z),"<small>"+esc(CATS[cat(x.z)][0])+"</small>")}</div>`;
 };
 function paint(){
  el.innerHTML=`<div class="gm-hud"><span>Guess ${gs.length}/${MAX}</span><span>Secret: element Z ≤ 86</span></div><div class="gm-gr gm-h"><span>Element</span><span>Z</span><span>Group</span><span>Period</span><span>Block</span><span>Type</span></div>${gs.map(row).join("")}<div class="gm-row"><input id="gmIn" class="gm-in" list="gmL" placeholder="Name ya symbol likho…" autocomplete="off"><button class="gm-b" id="gmGo">Guess</button></div><datalist id="gmL">${E.map(e=>`<option value="${esc(e.n)}">${esc(e.s)}`).join("")}</datalist><div class="note">${esc(msg)||"Green = match. ↑ matlab secret ka Z bada hai, ↓ matlab chhota."}</div>`;
  const go=()=>{const v=$("#gmIn").value.trim().toLowerCase(),x=E.find(e=>e.n.toLowerCase()==v||e.s.toLowerCase()==v);
   if(!x){msg="Ye element nahi mila.";return paint()}
   if(gs.includes(x)){msg="Ye pehle guess kar chuke ho.";return paint()}
   gs.push(x);msg="";
   if(x===sec)return win(true);if(gs.length>=MAX)return win(false);paint()};
  $("#gmGo").onclick=go;$("#gmIn").onkeydown=e=>{if(e.key==="Enter")go()};
 }
 function win(w){result(el,g,w?(MAX-gs.length+1)*10:0,w?`🎉 ${esc(sec.n)} (${esc(sec.s)}) — ${gs.length} guess me mila`:`Answer tha: <b>${esc(sec.n)} (${esc(sec.s)})</b>`)}
 paint();
}

/* ---------- 3. Memory Flip (symbol <-> trick word) ---------- */
function memory(el,g){
 const cards=shuf(shuf(TU).slice(0,8).flatMap(e=>[{k:e.s,t:e.s,w:0},{k:e.s,t:MN[e.s],w:1}]));
 let open=[],done=new Set(),moves=0,lock=false;
 function paint(){
  el.innerHTML=`<div class="gm-hud"><span>Moves ${moves}</span><span>Pairs ${done.size/2}/8</span></div><div class="gm-mem">${cards.map((c,i)=>{const on=done.has(i)||open.includes(i);return `<button class="gm-m${on?" go":""}${done.has(i)?" gk":""}" data-i="${i}">${on?esc(c.t):"?"}</button>`}).join("")}</div><div class="note">Symbol ko uske trick word se jodo. Kam moves = better.</div>`;
  el.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(lock||done.has(i)||open.includes(i))return;open.push(i);
   if(open.length==2){moves++;const[a,c]=open;if(cards[a].k==cards[c].k&&cards[a].w!=cards[c].w){done.add(a);done.add(c);open=[];paint();if(done.size==16)setTimeout(()=>result(el,g,moves,"moves me complete",true),400)}else{lock=true;paint();setTimeout(()=>{open=[];lock=false;paint()},800)}}else paint()});
 }
 paint();
}

/* ---------- 4. Table Builder (tap the correct box) ---------- */
function builder(el,g){
 const ROUNDS=10,qs=shuf(POOL.filter(e=>pos(e.z)[0]<=7)).slice(0,ROUNDS);let i=0,sc=0,ans=false;
 const cells=E.filter(e=>pos(e.z)[0]<=7);
 function paint(fb){
  const t=qs[i];
  el.innerHTML=`<div class="gm-hud"><span>Q ${i+1}/${ROUNDS}</span><span>Score ${sc}</span></div><div class="gm-q">Ye element table me kahan aata hai? <b>${esc(t.n)}</b> (${esc(t.s)})</div><div class="gm-scroll"><div class="gm-pg">${cells.map(e=>{const[r,c]=pos(e.z);const show=ans&&(e===t||fb===e);return `<button class="gm-p${ans&&e===t?" gk":""}${ans&&fb===e&&fb!==t?" gn":""}" style="grid-row:${r};grid-column:${c}" data-z="${e.z}">${show?esc(e.s):""}</button>`}).join("")}</div></div><div class="note">${ans?(fb===t?"✅ Sahi!":"❌ Sahi jagah green me hai."):"Sahi box par tap karo (row = period, column = group)."}</div>${ans?`<div class="gm-row"><button class="gm-b" id="gmN">${i+1<ROUNDS?"Next →":"Finish"}</button></div>`:""}`;
  if(ans){$("#gmN").onclick=()=>{ans=false;i++;i<ROUNDS?paint():result(el,g,sc,`${sc}/${ROUNDS} sahi`)};return}
  el.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const x=E[+b.dataset.z-1];if(x===t)sc++;ans=true;paint(x)});
 }
 paint();
}

/* ---------- 5. Bucket Sorter Rush ---------- */
function sorter(el,g){
 el.innerHTML=`<div class="gm-q">Mode chuno</div><div class="gm-opts"><button class="gm-b gm-o" data-m="blk">Block: s / p / d / f</button><button class="gm-b gm-o" data-m="typ">Type: Metal / Metalloid / Non-metal</button></div>`;
 el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>play(b.dataset.m));
 function play(m){
  const bk=m=="blk"?["s","p","d","f"]:["Metal","Metalloid","Non-metal"];
  const f=m=="blk"?z=>blk(z):typ;
  const pool=POOL.filter(e=>![57,71].includes(e.z));
  let end=Date.now()+45000,sc=0,ok=0,tot=0,e=pick(pool),fb="";
  const paint=()=>{el.innerHTML=`<div class="gm-hud"><span id="gmT">⏱ 45</span><span>Score ${sc}</span></div><div class="gm-q gm-sym"><b>${esc(e.s)}</b><small>${esc(e.n)} · Z=${e.z}</small></div><div class="gm-opts">${bk.map(x=>`<button class="gm-b gm-o" data-b="${esc(x)}">${esc(x)}</button>`).join("")}</div><div class="note">${esc(fb)}</div>`;
   el.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{tot++;const r=f(e.z);if(b.dataset.b===r){ok++;sc+=10;fb=`✅ ${e.s} → ${r}`}else{sc=Math.max(0,sc-5);end-=2000;fb=`❌ ${e.s} → ${r}`}e=pick(pool);paint()})};
  paint();
  tid=setInterval(()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000)),t=$("#gmT");if(t)t.textContent="⏱ "+l;if(l<=0)result(el,g,sc,`${ok}/${tot} sahi`)},200);
 }
}

/* ---------- 6. Trend Ladder (order by this table's data) ---------- */
function ladder(el,g){
 const TR=[{n:"Electronegativity (Pauling)",f:e=>nv(e.en)},{n:"Atomic radius (pm)",f:e=>nv(e.rad)},{n:"1st ionization energy (eV)",f:e=>nv(e.ie)}];
 const ROUNDS=8;let r=0,sc=0,seq=[],set,tr,asc;
 function mk(){
  for(let t=0;t<60;t++){
   tr=pick(TR);
   let cand;
   if(Math.random()<.5){const p=pick([2,3,4,5]);cand=POOL.filter(e=>per(e.z)==p&&blk(e.z)!="d"&&tr.f(e)!=null)}
   else{const gp=pick([1,2,13,14,15,16,17]);cand=POOL.filter(e=>grp(e.z)==gp&&tr.f(e)!=null)}
   if(cand.length<4)continue;
   const s=shuf(cand).slice(0,4);if(new Set(s.map(tr.f)).size<4)continue;
   set=s;asc=Math.random()<.5;seq=[];return;
  }
  tr=TR[0];set=shuf(POOL.filter(e=>tr.f(e)!=null)).slice(0,4);asc=true;seq=[];
 }
 function paint(chk){
  const want=set.slice().sort((a,b)=>asc?tr.f(a)-tr.f(b):tr.f(b)-tr.f(a));
  el.innerHTML=`<div class="gm-hud"><span>Round ${r+1}/${ROUNDS}</span><span>Score ${sc}</span></div><div class="gm-q"><b>${esc(tr.n)}</b> ka <b>${asc?"badhta (low → high)":"ghatta (high → low)"}</b> order:</div><div class="gm-seq">${seq.length?seq.map((x,i)=>`<span class="gm-c ${chk?(x===want[i]?"gk":"gn"):""}">${i+1}. ${esc(x.s)}${chk?`<small>${tr.f(x)}</small>`:""}</span>`).join(""):"<span class='note'>Elements ko order me tap karo…</span>"}</div><div class="gm-opts">${set.map(x=>`<button class="gm-b gm-o" data-s="${x.z}" ${seq.includes(x)||chk?"disabled":""}>${esc(x.s)} <small>${esc(x.n)}</small></button>`).join("")}</div><div class="gm-row">${chk?`<button class="gm-b" id="gmN">${r+1<ROUNDS?"Next →":"Finish"}</button>`:`<button class="gm-b gm-o" id="gmR">Reset</button>`}</div><div class="note">${chk?(seq.every((x,i)=>x===want[i])?"✅ Sahi order!":"❌ Sahi order: "+want.map(x=>x.s+" ("+tr.f(x)+")").join(" → ")):"Values is table ke apne data se hain."}</div>`;
  if(chk){$("#gmN").onclick=()=>{r++;if(r>=ROUNDS)return result(el,g,sc,`${sc}/${ROUNDS} sahi`);mk();paint()};return}
  $("#gmR").onclick=()=>{seq=[];paint()};
  el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{seq.push(E[+b.dataset.s-1]);if(seq.length==4){if(seq.every((x,i)=>x===want[i]))sc++;paint(true)}else paint()});
 }
 mk();paint();
}

/* ---------- 7. Orbital Forge (fill the configuration) ---------- */
function forge(el,g){
 const EXC=[24,29,41,42,44,45,46,47],NORM=[];for(let z=7;z<=36;z++)if(!EXC.includes(z))NORM.push(z);
 const ROUNDS=6;let r=0,sc=0,t,subs,cnt;
 function mk(){t=E[(Math.random()<.5?pick(EXC):pick(NORM))-1];const o=cfg(t.z);let last=0;ORD.forEach((k,i)=>{if(o[k]>0)last=i});subs=ORD.slice(0,last+2);cnt={};subs.forEach(k=>cnt[k]=0)}
 function paint(chk){
  const o=cfg(t.z),tot=subs.reduce((a,k)=>a+cnt[k],0),bad=subs.filter(k=>cnt[k]!==(o[k]||0));
  el.innerHTML=`<div class="gm-hud"><span>Q ${r+1}/${ROUNDS}</span><span>Score ${sc}</span></div><div class="gm-q">Ground-state configuration banao: <b>${esc(t.n)}</b> (Z=${t.z})</div><div class="gm-fg">${subs.map(k=>`<div class="gm-f ${chk?(cnt[k]===(o[k]||0)?"gk":"gn"):""}"><b>${k}</b><div><button class="gm-s" data-k="${k}" data-d="-1" ${chk?"disabled":""}>−</button><span>${cnt[k]}</span><button class="gm-s" data-k="${k}" data-d="1" ${chk?"disabled":""}>+</button></div><small>max ${CAP[k[1]]}</small></div>`).join("")}</div><div class="note">Total electrons: ${tot} / ${t.z}</div><div class="gm-row">${chk?`<button class="gm-b" id="gmN">${r+1<ROUNDS?"Next →":"Finish"}</button>`:`<button class="gm-b" id="gmC">Check</button>`}</div><div class="note">${chk?(bad.length?"❌ Sahi: "+cfgStr(t.z):"✅ Sahi!"+(EXC.includes(t.z)?" (Exception wala element tha)":"")):"Aufbau order me subshells diye hain — exceptions se savdhan."}</div>`;
  if(chk){$("#gmN").onclick=()=>{r++;if(r>=ROUNDS)return result(el,g,sc,`${sc}/${ROUNDS} sahi`);mk();paint()};return}
  el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=cnt[k]+ +b.dataset.d;if(v>=0&&v<=CAP[k[1]])cnt[k]=v;paint()});
  $("#gmC").onclick=()=>{if(!bad.length)sc++;paint(true)};
 }
 mk();paint();
}

const GAMES=[
 {id:"duel",ic:"⚡",t:"60s Speed Duel",d:"Symbol, name, Z aur trick word — 60 second me jitna ho sake.",run:duel},
 {id:"elemle",ic:"🔤",t:"Elemle",d:"Periodic Wordle: group, period, block se secret element pakdo.",run:elemle},
 {id:"memory",ic:"🃏",t:"Trick Flip Match",d:"Symbol ko uske trick word se match karo (16 cards).",run:memory,low:1},
 {id:"builder",ic:"🧱",t:"Table Builder",d:"Element dikhega — table me uski sahi jagah tap karo.",run:builder},
 {id:"sorter",ic:"🪣",t:"Bucket Sorter Rush",d:"45s me elements ko block ya metal/non-metal me daalo.",run:sorter},
 {id:"ladder",ic:"📈",t:"Trend Ladder",d:"EN / radius / IE ke hisaab se elements ko sahi order me lagao.",run:ladder},
 {id:"forge",ic:"⚛️",t:"Orbital Forge",d:"Subshells me electrons bharo — Cr, Cu, Pd jaise exceptions ke saath.",run:forge}
];

function home(){
 stop();cur=null;
 root.innerHTML=`<div class="hero g"><h2>🕹️ Games</h2><p>Sab games is table ke apne data par chalte hain. Best scores is device me save hote hain.</p></div><div class="gm-grid">${GAMES.map(g=>`<button class="g gm-card" data-g="${g.id}"><span class="gm-ic">${g.ic}</span><b>${g.t}</b><small>${g.d}</small><em>${B[g.id]!=null?"Best: "+B[g.id]+(g.low?" moves":""):"Abhi khela nahi"}</em></button>`).join("")}</div>`;
 root.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>run(GAMES.find(x=>x.id==b.dataset.g)));
}
function run(g){
 stop();cur=g;
 root.innerHTML=`<div class="gm-top"><button class="gm-b gm-o" data-back>← Games</button><b>${g.ic} ${g.t}</b></div><div class="g gm-body" id="gmBody"></div>`;
 root.querySelector("[data-back]").onclick=home;
 g.run($("#gmBody"),g);
}

function init(){
 const nav=$(".tabs");if(!nav||$("#vg"))return;
 const st=document.createElement("style");
 st.textContent=`.gm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.gm-card{padding:14px;text-align:left;color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;gap:4px;min-height:120px}.gm-card small{color:var(--mu);font-size:.76rem;line-height:1.4}.gm-card em{margin-top:auto;font-size:.72rem;color:var(--gold);font-style:normal}.gm-ic{font-size:1.6rem}
.gm-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.gm-body{padding:14px}.gm-b{padding:10px 14px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--vio);color:#fff;font:inherit;font-weight:700;cursor:pointer}.gm-b.gm-o{background:transparent;color:inherit}.gm-b:disabled{opacity:.4}
.gm-hud{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:.85rem;margin-bottom:10px;color:var(--mu)}.gm-q{font-size:1.05rem;margin:8px 0 12px;line-height:1.5}.gm-sym{text-align:center}.gm-sym b{display:block;font-size:3rem;color:var(--gold)}.gm-sym small{color:var(--mu)}
.gm-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.gm-row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.gm-in{flex:1;min-width:140px;padding:10px 12px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit}
.gm-res{text-align:center;padding:20px 8px}.gm-big{font-size:3rem;font-weight:900;color:var(--gold)}.gm-res .gm-row{justify-content:center}
.gm-gr{display:grid;grid-template-columns:1.5fr .8fr .6fr .7fr .6fr 1.2fr;gap:4px;margin-bottom:4px;font-size:.78rem;text-align:center}.gm-gr.gm-h{color:var(--mu);font-weight:700}.gm-c{padding:6px 4px;border-radius:8px;border:1px solid var(--bd);display:flex;flex-direction:column;justify-content:center;font-weight:700}.gm-c small{font-size:.62rem;font-weight:400;opacity:.85}.gm-c.gk{background:#2fbf7a;color:#fff;border-color:#2fbf7a}.gm-c.gn{background:rgba(229,72,77,.25)}
.gm-mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.gm-m{aspect-ratio:1;min-height:60px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:inherit;font:inherit;font-weight:700;font-size:.8rem;cursor:pointer;padding:4px}.gm-m.go{background:var(--vio);color:#fff}.gm-m.gk{background:#2fbf7a}
.gm-scroll{overflow-x:auto}.gm-pg{display:grid;grid-template-columns:repeat(18,1fr);grid-auto-rows:30px;gap:2px;min-width:560px}.gm-p{border:1px solid var(--bd);border-radius:5px;background:var(--card);color:inherit;font-size:.68rem;font-weight:700;padding:0;cursor:pointer}.gm-p.gk{background:#2fbf7a;color:#fff}.gm-p.gn{background:#e5484d;color:#fff}
.gm-seq{display:flex;gap:6px;flex-wrap:wrap;min-height:48px;margin-bottom:10px}.gm-seq .gm-c{min-width:64px}
.gm-fg{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.gm-f{border:1px solid var(--bd);border-radius:12px;padding:8px;text-align:center;display:flex;flex-direction:column;gap:4px}.gm-f.gk{border-color:#2fbf7a;background:rgba(47,191,122,.18)}.gm-f.gn{border-color:#e5484d;background:rgba(229,72,77,.15)}.gm-f div{display:flex;align-items:center;justify-content:center;gap:8px}.gm-f small{color:var(--mu);font-size:.64rem}.gm-s{width:34px;height:34px;border-radius:50%;border:1px solid var(--bd);background:transparent;color:inherit;font-size:1.1rem;cursor:pointer}.gm-s:disabled{opacity:.4}`;
 document.head.appendChild(st);
 const b=document.createElement("button");b.className="tab";b.dataset.v="vg";b.textContent="🕹️ Games";nav.appendChild(b);
 const sec=document.createElement("section");sec.id="vg";sec.className="view";sec.innerHTML='<div class="pad"></div>';
 document.body.insertBefore(sec,($("#vq")||$("#vt")).nextSibling);root=sec.querySelector(".pad");
 b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="vg"));if(!cur)home();scrollTo(0,0)});
 nav.addEventListener("click",ev=>{const t=ev.target.closest(".tab");if(t&&t!==b){stop();if(cur)home()}});
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
