/* Courses tab: 2 chapter courses (Periodic Table & 38 Trends, d & f Block) as 4-step lessons with practice checks.
   Needs lab-data.js and lab-games.js (shared helpers via window.LABC). */
(()=>{"use strict";
const D=window.LABD,L=window.LABC;if(!D||!L||window.__LAB_COURSES__)return;
const {S,save,esc,T,addP,mkTab,langBar,common}=L;
const $=(s,r)=>(r||document).querySelector(s);
const C={v:"list",course:null,cat:"All",ti:0,step:0,ci:0,sel:null,ans:[],done:false};
const hi=()=>S.lang==="hi";
const course=()=>D.courses.find(c=>c.id===C.course);
const topic=()=>course().topics[C.ti];
const lesson=t=>{const x=hi()?t.hi:t.en;return x&&x.oneLiner?x:t.en};
const isM=t=>S.mastered.includes(course().id+":"+t.id);
const mastered=c=>c.topics.filter(t=>S.mastered.includes(c.id+":"+t.id)).length;

const st=document.createElement("style");
st.textContent=`.lcb{display:inline-block;padding:3px 9px;border-radius:99px;font-size:.72rem;font-weight:700;background:color-mix(in srgb,var(--vio) 22%,transparent)}
.lct{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:5px 0;padding:11px 12px;min-height:46px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:inherit;font:inherit;font-weight:600;cursor:pointer;box-sizing:border-box}
.lct em{font-style:normal;color:var(--gold);min-width:26px;font-weight:800}.lct.m{border-color:#34c27a}.lct small{margin-left:auto;color:#34c27a;font-weight:800}
.lcs{display:flex;gap:4px;margin:0 0 10px}.lcs button{flex:1;min-height:40px;padding:4px 2px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;font-size:.68rem;font-weight:800;cursor:pointer;line-height:1.2}
.lcs button.on{background:var(--vio);color:#fff;border-color:var(--vio)}
.lcf{font-family:ui-monospace,Menlo,Consolas,monospace;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 14%,transparent);border:1px solid var(--bd);margin:10px 0;font-size:.9rem;line-height:1.5}
.lcg{display:grid;grid-template-columns:1fr;gap:10px;margin:10px 0}@media(min-width:560px){.lcg{grid-template-columns:1fr 1fr}}
.lcg>div{padding:12px;border-radius:14px;border:1px solid var(--bd);background:var(--card);font-size:.88rem;line-height:1.55}
.lcg h4{margin:0 0 4px;font-size:.9rem}.lcl{margin:6px 0 10px;padding-left:20px;font-size:.88rem;line-height:1.6}
.lcw{margin:10px 0;padding:12px;border-radius:12px;border-left:4px solid #e5484d;background:rgba(229,72,77,.1);font-size:.88rem;line-height:1.55}`;
document.head.appendChild(st);

let root=null;
function list(){
 const tot=D.courses.reduce((a,c)=>a+c.topics.length,0),m=D.courses.reduce((a,c)=>a+mastered(c),0);
 return `<div class="hero g"><h2>📚 ${T("Chapter Courses (Step-by-Step)","Chapter Courses (Hinglish)")}</h2><p>${T("Short lessons: core idea, rules, orders & traps, then practice questions. Master a topic by scoring 60%+ on its practice.","Chhote lessons: core idea, rules, orders & traps, phir practice questions. Practice mein 60%+ lao to topic pakka.")} · ${m}/${tot} ${T("Mastered","Pakka")}</p></div>${langBar()}<div class="lgg">${D.courses.map(c=>{const mm=mastered(c),p=Math.round(mm/c.topics.length*100);return `<button class="lgk" data-a="copen" data-v="${esc(c.id)}"><span class="lcb" style="color:${esc(c.color)}">${esc(c.badge)}</span><b>${esc(hi()?c.titleHi:c.titleEn)}</b><span>${esc(hi()?c.descHi:c.descEn)}</span><div class="lgtrk"><div style="width:${p}%;background:${esc(c.color)}"></div></div><i>${mm}/${c.topics.length} ${T("Mastered","Pakka")} (${p}%) · ${T("Open course →","Course kholo →")}</i></button>`}).join("")}</div>`}

function courseView(){
 const c=course(),mm=mastered(c),p=Math.round(mm/c.topics.length*100);
 const chips=c.categories.map(k=>`<button class="lgc ${C.cat===k?"on":""}" data-a="ccat" data-v="${esc(k)}">${esc(k)}</button>`).join("");
 const rows=c.topics.map((t,i)=>({t,i})).filter(x=>C.cat==="All"||x.t.category===C.cat).map(({t,i})=>`<button class="lct ${isM(t)?"m":""}" data-a="ctopic" data-v="${i}"><em>${t.num}</em><span>${esc(t.title)}</span>${isM(t)?`<small>✓ ${T("Mastered","Pakka")}</small>`:""}</button>`).join("");
 return `<div class="lgh"><button class="lgb" data-a="clist">← ${T("All Courses","Saare Courses")}</button><span class="lcb">${mm}/${c.topics.length} ${T("Mastered","Pakka")} (${p}%)</span></div><div class="lgtrk"><div style="width:${p}%;background:${esc(c.color)}"></div></div><div class="lgr">${chips}</div>${rows}`}

function lessonView(){
 const c=course(),t=topic(),x=lesson(t),steps=hi()?["ASLI CONCEPT & KYUN?","GRAPH & KEY RULES","ORDERS & EXAM TRAP",`PRACTICE (${x.checks.length} Qs)`]:["CORE IDEA & WHY","KEY RULES","ORDERS & TRAPS",`PRACTICE (${x.checks.length} Qs)`];
 const head=`<div class="lgh"><button class="lgb" data-a="ctoc">← ${esc(hi()?c.titleHi:c.titleEn).slice(0,28)}</button><span class="lcb">${t.num}/${c.topics.length}${isM(t)?" · ✓":""}</span></div><h3 style="margin:4px 0 8px">${esc(t.title)}</h3><div class="lcs">${steps.map((s,i)=>`<button class="${C.step===i?"on":""}" data-a="cstep" data-v="${i}">${i+1}. ${esc(s)}</button>`).join("")}</div>`;
 let body="";
 if(C.step===0)body=`<div class="lgp"><p style="font-weight:700;line-height:1.6;margin:0 0 8px">${esc(x.oneLiner)}</p><p class="lgm" style="font-size:.9rem">${esc(x.deepWhy)}</p>${t.formula?`<div class="lcf">${esc(t.formula)}</div>`:""}</div>`;
 else if(C.step===1)body=`<div class="lgp">${t.formula?`<div class="lcf">${esc(t.formula)}</div>`:""}<div class="lcg"><div><h4>${esc(x.s2LeftLabel)}${x.s2LeftBadge?` <span class="lcb">${esc(x.s2LeftBadge)}</span>`:""}</h4>${esc(x.s2LeftText)}</div><div><h4>${esc(x.s2RightLabel)}${x.s2RightBadge?` <span class="lcb">${esc(x.s2RightBadge)}</span>`:""}</h4>${esc(x.s2RightText)}</div></div><p class="lgm">${T("The interactive trend graphs from PeriodicLab are not included in this version.","PeriodicLab ke interactive trend graphs is version mein nahi hain.")}</p></div>`;
 else if(C.step===2)body=`<div class="lgp">${(t.orders&&t.orders.length)?`<h4 style="margin:0 0 4px">${T("Important orders","Zaroori orders")}</h4><ul class="lcl">${t.orders.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>`:""}${x.trap?`<div class="lcw"><b>${T("Exam trap","Exam trap")}:</b> ${esc(x.trap)}</div>`:""}${x.trapExtra?`<div class="lcw">${esc(x.trapExtra)}</div>`:""}</div>`;
 else body=practice(t,x);
 const nav=`<div class="lgr" style="margin-top:12px">${C.step>0?`<button class="lgb" data-a="cstep" data-v="${C.step-1}">← ${T("Back","Peeche")}</button>`:""}${C.step<3?`<button class="lgb on" data-a="cstep" data-v="${C.step+1}">${T("Next","Aage")} →</button>`:""}</div>`;
 return head+body+nav}

function practice(t,x){
 const ch=x.checks,n=ch.length;
 if(C.done){const ok=C.ans.filter(a=>a.ok).length,need=Math.ceil(n*.6),pass=ok>=need;
  return `<div class="lgp" style="text-align:center"><h3>${pass?T("Topic mastered! ✓","Topic pakka! ✓"):T("Keep practising","Aur practice karo")}</h3><p class="lgm">${T("You scored","Tumhara score")} <b>${ok}/${n}</b> (${T("need","chahiye")} ${need}).</p><div class="lgr" style="justify-content:center"><button class="lgb on" data-a="credo">↻ ${T("Retry practice","Practice phir se")}</button>${C.ti+1<course().topics.length?`<button class="lgb" data-a="cnexttopic">${T("Next topic →","Agla topic →")}</button>`:""}<button class="lgb" data-a="cstep" data-v="0">${T("Re-read lesson","Lesson phir padho")}</button></div></div>`}
 const q=ch[C.ci];if(!q)return `<div class="lgp"><p class="lgm">${T("No practice questions for this topic.","Is topic ke liye practice questions nahi hain.")}</p></div>`;
 const opts=q.opts.map((o,i)=>{let c="lgo";if(C.sel!=null){if(i===q.ans)c+=" ok";else if(i===C.sel)c+=" bad"}return `<button class="${c}" data-a="cans" data-v="${i}" ${C.sel!=null?"disabled":""}><b style="color:var(--gold)">${"ABCDEFGH"[i]}</b><span>${esc(o)}</span></button>`}).join("");
 return `<div class="lgp"><div class="lgm">${T("Question","Question")} ${C.ci+1}/${n}</div><div class="lgq">${esc(q.q)}</div>${opts}${C.sel!=null?`<div class="lgx ${C.sel===q.ans?"ok":"bad"}"><b>${C.sel===q.ans?T("Correct!","Sahi!"):T("Not quite.","Galat.")}</b> ${esc(q.why)}</div><button class="lgb on" data-a="cnextq">${C.ci+1>=n?T("Finish ✓","Khatam ✓"):T("Next →","Aage →")}</button>`:""}</div>`}

function draw(){if(!root)return;root.innerHTML=C.v==="list"?list():C.v==="course"?courseView():lessonView()}
function act(a,d){
 if(common(a,d))return;
 if(a==="copen"){C.course=d.v;C.cat="All";C.v="course"}
 else if(a==="clist"){C.v="list"}
 else if(a==="ccat"){C.cat=d.v}
 else if(a==="ctoc"){C.v="course"}
 else if(a==="ctopic"||a==="cnexttopic"){C.ti=a==="ctopic"?+d.v:C.ti+1;C.step=0;C.ci=0;C.sel=null;C.ans=[];C.done=false;C.v="lesson"}
 else if(a==="cstep"){C.step=+d.v}
 else if(a==="credo"){C.ci=0;C.sel=null;C.ans=[];C.done=false}
 else if(a==="cans"&&C.sel==null){const q=lesson(topic()).checks[C.ci],i=+d.v,ok=i===q.ans;C.sel=i;C.ans.push({ok});addP(ok,"Courses")}
 else if(a==="cnextq"){const n=lesson(topic()).checks.length;if(C.ci+1>=n){C.done=true;const ok=C.ans.filter(x=>x.ok).length;if(ok>=Math.ceil(n*.6)){const k=course().id+":"+topic().id;if(!S.mastered.includes(k)){S.mastered.push(k);save()}}}else{C.ci++;C.sel=null}}
 else return;
 draw();if(!["cans","cnextq","credo","ccat"].includes(a))scrollTo(0,0)}
function init(){
 root=mkTab("vc","📚 Courses",draw);if(!root)return;
 root.addEventListener("click",ev=>{const el=ev.target.closest("[data-a]");if(el)act(el.dataset.a,el.dataset)});
 draw()}
window.__LAB_COURSES__={C,mastered};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
