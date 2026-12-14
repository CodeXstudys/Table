/* CodexStudys Table Plus: Speaker (speechSynthesis, en-IN voice preferred), Cards / Full Table view, Hinglish / English toggle, Filter (block + group) and Heatmap (Z_eff, radius, IE, EN, density, melting/boiling point).
   Original code on top of the table's own data (E, cfg, CATS, grp/per/blk/cat, MN). Hooks used: window.CXF (filter, called from apply), window.CXH (refresh after apply), window.CXOPEN (element drawer). */
(()=>{"use strict";
if(typeof E==="undefined"||typeof apply!=="function")return;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nv=v=>v===""||v==null||isNaN(+v)?null:+v;
const LK="codex-lang-v1";
let lang="hi";try{lang=localStorage.getItem(LK)==="en"?"en":"hi"}catch(_){}
const T=(en,hi)=>lang==="en"?en:hi;
window.CX={t:T,lang:()=>lang};
const fmt=x=>+(+x).toPrecision(3);
const S={panel:null,blk:null,grp:null,hm:"off",cards:true,reading:false};try{if(localStorage.getItem("tp-view-v1")==="full")S.cards=false}catch(_){}
const saveView=()=>{try{localStorage.setItem("tp-view-v1",S.cards?"small":"full")}catch(_){}};
const say_=m=>{try{toast(m)}catch(_){}};

/* ---------------- Slater Z_eff (outermost electron) ---------------- */
const SG=[["1s"],["2s","2p"],["3s","3p"],["3d"],["4s","4p"],["4d"],["4f"],["5s","5p"],["5d"],["5f"],["6s","6p"],["6d"],["7s","7p"]];
function zeff(z){
 const o=cfg(z),cnt=SG.map(g=>g.reduce((a,k)=>a+(o[k]||0),0));
 let gi=-1;cnt.forEach((c,i)=>{if(c>0)gi=i});if(gi<0)return null;
 const n=+SG[gi][0][0],isSP=/[sp]$/.test(SG[gi][0]);let s=(cnt[gi]-1)*(gi===0?.30:.35);
 for(let i=0;i<gi;i++){const m=+SG[i][0][0];s+=cnt[i]*(isSP?(m===n-1?.85:m<n-1?1:.85):1)}
 return +(z-s).toFixed(2);
}

window.CX.zeff=zeff;
/* ---------------- heatmap ---------------- */
const HP=[
 {id:"zeff",l:["Z_eff (Slater)","Z_eff (Slater)"],u:"",f:e=>zeff(e.z),d:["Slater-rule effective nuclear charge on the outermost electron","Slater rule se bahari electron ka effective nuclear charge"]},
 {id:"rad",l:["Atomic radius","Atomic radius"],u:"pm",f:e=>nv(e.rad),d:["Atomic radius as given in this table's data","Is table ke data ke hisaab se atomic radius"]},
 {id:"ie",l:["Ionization energy","Ionization energy"],u:"eV",f:e=>nv(e.ie),d:["First ionization energy","Pehli ionization energy"]},
 {id:"en",l:["Electronegativity","Electronegativity"],u:"",f:e=>nv(e.en),d:["Pauling scale","Pauling scale"]},
 {id:"rho",l:["Density","Density"],u:"g/cm³",f:e=>nv(e.rho),log:1,d:["Density (colour uses a log scale)","Density (colour log scale par hai)"]},
 {id:"mp",l:["Melting point","Melting point"],u:"K",f:e=>e.mp,d:["Melting point in kelvin","Melting point kelvin me"]},
 {id:"bp",l:["Boiling point","Boiling point"],u:"K",f:e=>e.bp,d:["Boiling point in kelvin","Boiling point kelvin me"]}
];
const hp=()=>HP.find(p=>p.id===S.hm);
const hue=t=>`hsl(${Math.round(220*(1-t))} 72% 42%)`;
function scale(p){
 const raw=E.map(e=>{const v=p.f(e);return v==null||isNaN(v)||(p.log&&v<=0)?null:v}),vs=raw.filter(v=>v!=null),tf=p.log?Math.log10:(x=>x);
 const lo=Math.min(...vs),hi=Math.max(...vs),a=tf(lo),b=tf(hi);
 return{raw,lo,hi,col:v=>v==null?null:hue(b===a?.5:(tf(v)-a)/(b-a))};
}
let HS=null;
function paintHM(){
 const p=hp();HS=p?scale(p):null;
 E.forEach((e,i)=>{const t=e.el;if(!p){t.classList.remove("hm","hmn");t.style.removeProperty("--hc");return}
  const c=HS.col(HS.raw[i]);t.classList.add("hm");t.classList.toggle("hmn",!c);t.style.setProperty("--hc",c||"hsl(220 8% 38%)")});
 drawCards();drawPanel();
}

/* ---------------- speaker ---------------- */
const SS=window.speechSynthesis||null;let voices=[],tok=0;
const loadV=()=>{try{voices=SS?SS.getVoices():[]}catch(_){voices=[]}};
if(SS){loadV();try{SS.addEventListener("voiceschanged",loadV)}catch(_){}}
function pickVoice(){
 const L=v=>(v.lang||"").toLowerCase().replace("_","-");
 const r=voices.filter(v=>L(v)==="en-in"||L(v).startsWith("en-in-"));
 if(r.length)return r.find(v=>/google|neerja|prabhat|rishi|veena|heera|ravi|lekha|natural/i.test(v.name))||r[0];
 return voices.find(v=>/india|indian/i.test(v.name))||voices.find(v=>L(v).startsWith("en")&&v.localService)||voices.find(v=>L(v).startsWith("en"))||null;
}
function speak(text,done){
 if(!SS){say_(T("Speaker is not supported in this browser","Is browser me speaker support nahi hai"));return false}
 const u=new SpeechSynthesisUtterance(text),v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-IN";u.rate=.92;
 let fin=false;const end=()=>{if(!fin){fin=true;done&&done()}};u.onend=end;u.onerror=end;SS.speak(u);return true;
}
function stopSp(){tok++;try{SS&&SS.cancel()}catch(_){}document.querySelectorAll(".t.spk").forEach(x=>x.classList.remove("spk"));S.reading=false;drawBar()}
const sym=e=>[...e.s].join(" ");
function elemText(e){
 const g=grp(e.z),gt=g==="—"?T("no group (f-block)","koi group nahi (f-block)"):T("group ","group ")+g;
 return lang==="en"
  ?`${e.n}. Symbol ${sym(e)}. Atomic number ${e.z}. ${gt}, period ${per(e.z)}, ${blk(e.z)} block.`
  :`${e.n}. Symbol ${sym(e)}. Atomic number ${e.z}. ${gt}, period ${per(e.z)}, ${blk(e.z)} block ka element.`;
}
function trickText(e){const w=MN[e.s]||MN2[e.s];if(!w)return null;return lang==="en"?`Memory trick for ${e.n}: ${w}.`:`${e.n} ke liye trick suno: ${w}.`}
function speakOne(e,kind){tok++;try{SS&&SS.cancel()}catch(_){}if(S.reading){S.reading=false;drawBar()}const t=kind==="trick"?trickText(e):elemText(e);if(!t){say_(T("No trick for this element","Is element ka trick nahi hai"));return}speak(t)}
function readList(){
 if(S.reading){stopSp();return}
 const list=E.filter(e=>!e.el.classList.contains("dim"));if(!list.length)return;
 if(!SS){say_(T("Speaker is not supported in this browser","Is browser me speaker support nahi hai"));return}
 tok++;const t=tok;try{SS.cancel()}catch(_){}S.reading=true;drawBar();let i=0;
 const step=()=>{if(t!==tok)return;document.querySelectorAll(".t.spk").forEach(x=>x.classList.remove("spk"));
  if(i>=list.length){S.reading=false;drawBar();return}
  const e=list[i++];e.el.classList.add("spk");try{e.el.scrollIntoView({block:"nearest",inline:"center"})}catch(_){}
  speak(`${e.z}. ${e.n}`,step)};
 step();
}

/* ---------------- UI ---------------- */
const bar=document.createElement("div"),panel=document.createElement("div"),cards=document.createElement("div");
bar.className="tp-bar";panel.className="tp-panel g";cards.className="tp-cards";
const BL=[["all",{en:"All",hi:"Sab"}],["s",{en:"s-block",hi:"s-block"}],["p",{en:"p-block",hi:"p-block"}],["d",{en:"d-block",hi:"d-block"}],["f",{en:"f-block",hi:"f-block"}]];
const filtOn=()=>S.blk||S.grp;
function drawBar(){
 const hl=hp(),ft=[S.blk&&S.blk+"-block",S.grp&&"G"+S.grp].filter(Boolean).join(" · ");
 bar.innerHTML=`<button class="tp-c${filtOn()||S.panel==="f"?" on":""}" data-a="f">🔎 ${ft?T("Filter","Filter")+": "+ft:T("Filter","Filter")}</button><button class="tp-c${hl||S.panel==="h"?" on":""}" data-a="h">🌡️ ${hl?esc(hl.l[lang==="en"?0:1]):T("Heatmap","Heatmap")}</button><button class="tp-c tp-full" data-a="c">${S.cards?"🧪 "+T("Full Table","Full Table"):"🔹 "+T("Small Table","Small Table")}</button><button class="tp-c${S.reading?" on":""}" data-a="r">${S.reading?"⏹ "+T("Stop","Roko"):"🔊 "+T("Read","Bolo")}</button><button class="tp-c" data-a="l" title="Language">🌐 ${lang==="en"?"English":"Hinglish"}</button>`;
}
function drawPanel(){
 if(!S.panel){panel.style.display="none";return}
 panel.style.display="block";
 if(S.panel==="f"){
  panel.innerHTML=`<div class="tp-row">${BL.map(([k,n])=>`<button class="tp-c${(S.blk||"all")===k?" on":""}" data-b="${k}">${n[lang]}</button>`).join("")}</div><div class="tp-row"><select class="tp-sel" id="cxG" aria-label="Group"><option value="">${T("All groups (1–18)","Saare groups (1–18)")}</option>${Array.from({length:18},(_,i)=>`<option value="${i+1}"${S.grp===i+1?" selected":""}>Group ${i+1}</option>`).join("")}</select>${filtOn()?`<button class="tp-c" data-b="reset">${T("Reset","Reset")}</button>`:""}</div><div class="note">${T("Non-matching elements fade out. Search and category chips still work together with this.","Jo match nahi karte wo dhundhle ho jate hain. Search aur category chips saath me kaam karte hain.")}</div>`;
  const g=$("#cxG");if(g)g.onchange=()=>{S.grp=g.value?+g.value:null;apply();drawBar();drawPanel()};
 }else{
  const p=hp();
  panel.innerHTML=`<div class="tp-row"><button class="tp-c${!p?" on":""}" data-h="off">Off</button>${HP.map(x=>`<button class="tp-c${S.hm===x.id?" on":""}" data-h="${x.id}">${esc(x.l[lang==="en"?0:1])}</button>`).join("")}</div>${p&&HS?`<div class="tp-leg"><span>${fmt(HS.lo)}${p.u?" "+p.u:""}</span><i></i><span>${fmt(HS.hi)}${p.u?" "+p.u:""}</span></div><div class="note">${esc(p.d[lang==="en"?0:1])}. ${T("Grey tiles have no data in this table.","Grey tiles ka data is table me nahi hai.")}</div>`:`<div class="note">${T("Pick a property to colour every element by its value.","Koi property chuno — har element uski value ke hisaab se rangega.")}</div>`}`;
 }
}
function drawCards(){
 cards.classList.toggle("on",S.cards);
 const w=$("#vt .wrap");if(w)w.style.display=S.cards?"none":"";
 if(!S.cards)return;
 const list=E.filter(e=>!e.el.classList.contains("dim")),p=hp();
 cards.innerHTML=list.map(e=>{const k=cat(e.z),c=CATS[k][1],i=e.z-1,hv=p&&HS&&HS.raw[i]!=null?HS.raw[i]:null,col=p&&HS?(HS.col(HS.raw[i])||"hsl(220 8% 38%)"):null,tr=MN[e.s]||MN2[e.s]||"";
  return `<div class="tp-card g${col?" hmc":""}" data-z="${e.z}" tabindex="0" role="button" style="--c:${c}${col?";--hc:"+col:""}"><i>${e.z}</i><small>${T("G","G")}${grp(e.z)}</small><b>${esc(e.s)}</b><span>${esc(e.n)}</span>${p?`<em>${hv==null?"—":fmt(hv)+(p.u?" "+p.u:"")}</em>`:""}</div>`}).join("")||`<div class="note">${T("No element matches the current filters.","Current filters se koi element match nahi hua.")}</div>`;
}
bar.addEventListener("click",ev=>{const b=ev.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
 if(a==="f"||a==="h"){S.panel=S.panel===a?null:a}
 else if(a==="c"){S.cards=!S.cards;saveView()}
 else if(a==="r"){readList();return}
 else if(a==="l"){lang=lang==="en"?"hi":"en";try{localStorage.setItem(LK,lang)}catch(_){}try{document.dispatchEvent(new CustomEvent("cxlang",{detail:lang}))}catch(_){}}
 drawBar();drawPanel();drawCards();if(a==="l")paintHM()});
panel.addEventListener("click",ev=>{
 const b=ev.target.closest("[data-b]"),h=ev.target.closest("[data-h]");
 if(b){const k=b.dataset.b;if(k==="reset"){S.blk=null;S.grp=null}else S.blk=k==="all"?null:k;apply();drawBar();drawPanel()}
 if(h){S.hm=h.dataset.h;paintHM();drawBar()}
});
cards.addEventListener("click",ev=>{const sp=ev.target.closest("[data-sp]");if(sp){ev.stopPropagation();speakOne(E[+sp.dataset.sp-1],"name");return}
 const c=ev.target.closest("[data-z]");if(c)open(E[+c.dataset.z-1])});
cards.addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){const c=ev.target.closest("[data-z]");if(c&&ev.target===c){ev.preventDefault();open(E[+c.dataset.z-1])}}});

/* hooks used by the table script */
window.CXF=e=>(!S.blk||blk(e.z)===S.blk)&&(!S.grp||grp(e.z)===S.grp);
window.CXH=()=>{drawCards()};
window.CXTable={set(small){S.cards=!!small;saveView();drawBar();drawPanel();drawCards()},isSmall:()=>S.cards};
window.CXOPEN=e=>{
 stopSp();const info=$("#info"),hd=info&&info.querySelector(".hd");if(!hd)return;
 const old=info.querySelector("#cxSp");if(old)old.remove();
 hd.insertAdjacentHTML("afterend",`<div class="act" id="cxSp"><button data-sp="name">🔊 ${T("Speak","Naam suno")}</button><button data-sp="trick">🧠 ${T("Trick","Trick suno")}</button><button data-sp="stop">⏹ ${T("Stop","Roko")}</button></div>`);
 info.querySelector("#cxSp").onclick=ev=>{const b=ev.target.closest("[data-sp]");if(!b)return;if(b.dataset.sp==="stop")stopSp();else speakOne(e,b.dataset.sp)};
};
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")stopSp()});
const x=$("#x"),ov=$("#ov");if(x)x.addEventListener("click",stopSp);if(ov)ov.addEventListener("click",stopSp);
document.addEventListener("click",ev=>{const t=ev.target.closest&&ev.target.closest(".tab");if(t&&S.reading)stopSp()});

/* ---------------- mount ---------------- */
const st=document.createElement("style");
st.textContent=`.tp-bar{display:flex;gap:6px;flex-wrap:wrap;margin:0 16px 8px}.tp-c{padding:8px 12px;min-height:40px;border-radius:99px;border:1px solid var(--bd);background:var(--gl);color:inherit;font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}.tp-c.on{background:var(--vio);color:#fff;border-color:transparent}
.tp-panel{margin:0 16px 10px;padding:12px;display:none}.tp-row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;align-items:center}.tp-sel{padding:8px 10px;min-height:40px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;font-size:.8rem}
.tp-leg{display:flex;align-items:center;gap:8px;font-size:.74rem;font-weight:700;margin:4px 0}.tp-leg i{flex:1;height:10px;border-radius:9px;background:linear-gradient(90deg,hsl(220 72% 42%),hsl(110 72% 42%),hsl(0 72% 42%))}
.t.hm{background:var(--hc)!important;border-color:transparent!important}.t.hm b,.t.hm .n,.t.hm span,.t.hm i{color:#fff!important}.t.hm.hmn{opacity:.55}.t.spk{outline:2px solid var(--gold);transform:scale(1.12);z-index:4}
.tp-cards{display:none;grid-template-columns:repeat(5,1fr);gap:7px;margin:0 12px 30px}.tp-cards.on{display:grid}@media(min-width:640px){.tp-cards{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}}
.tp-card{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:17px 2px 12px;min-height:88px;text-align:center;cursor:pointer;border-radius:14px;overflow:hidden;min-width:0}
.tp-card i{position:absolute;top:5px;left:7px;font-size:.6rem;font-style:normal;color:var(--mu)}.tp-card small{position:absolute;top:5px;right:6px;font-size:.58rem;color:var(--mu);font-weight:700}
.tp-card b{font-size:1.45rem;line-height:1.1}.tp-card span{font-size:.62rem;font-weight:600;max-width:100%;padding:0 3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tp-card::after{content:"";position:absolute;left:8px;right:8px;bottom:0;height:3px;border-radius:3px 3px 0 0;background:var(--c)}
.tp-card em{font-size:.58rem;font-style:normal;color:var(--gold);font-weight:700}.tp-card.hmc{background:var(--hc);color:#fff}.tp-card.hmc small,.tp-card.hmc i,.tp-card.hmc em{color:#fff}
.tp-full{margin-left:auto}`;
document.head.appendChild(st);
const wrap=$("#vt .wrap");
if(wrap){wrap.before(bar,panel);wrap.after(cards)}
drawBar();drawPanel();drawCards();
const h=(location.hash||"").toLowerCase();
if(h==="#games"||h==="#lab"){const t=$('.tab[data-v="vg"]');if(t)t.click()}else if(h==="#courses"){const t=$('.tab[data-v="vc"]');if(t)t.click()}
})();
