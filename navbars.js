/* CodexStudys navbars for the periodic-table page.
   Bottom navbar:  Table | Lab | Profile
   Table   -> top navbar with all 9 tabs (unchanged) + Filter / Heatmap / Full Table switch
   Lab     -> a menu screen: Tricks, NEET/JEE Quiz, Review, Memory, NCERT Prep, Exam Master, Games, Courses.
              Nothing opens by itself; tap a card to open it, "Back to Lab" returns to the menu.
   Profile -> profile dashboard (profile.js) */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var LAB=[
 ["vk","Mnemonic tricks for every block"],
 ["vq","NEET / JEE practice questions"],
 ["vr","Revise the questions you missed"],
 ["vm","Memory match game"],
 ["vn","NCERT chapter-wise prep"],
 ["ve","Notes, flashcards and mock tests"],
 ["vg","7 element games"],
 ["vc","Step-by-step chapters and lessons"]
];
var mode="table";  /* table | hub | item */

var css=document.createElement("style");
css.textContent=
":root{--brand:var(--vio);--brand-bright:color-mix(in srgb,var(--vio) 72%,#fff);--line:var(--bd);--panel:var(--card);--panel-solid:var(--bg2);--panel-soft:var(--gl);--muted:var(--mu);--text:var(--tx);--mint:var(--gold)}"+
"body{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}"+
"#toast{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}#cxnet{bottom:calc(76px + env(safe-area-inset-bottom,0px))!important}"+
"#cxNav1{position:fixed;left:0;right:0;bottom:0;z-index:125;display:flex;height:calc(62px + env(safe-area-inset-bottom,0px));padding-bottom:env(safe-area-inset-bottom,0px);background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:1px solid var(--bd)}"+
"#cxNav1 button{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:none;border:0;color:var(--mu);font:700 11px system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}"+
"#cxNav1 button.on{color:var(--tx)}"+
"#cxNav1 button.on::before{content:\"\";position:absolute;top:-1px;left:25%;right:25%;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--vio),var(--gold));box-shadow:0 0 12px var(--vio)}"+
"#cxNav1 svg{width:26px;height:26px}#cxNav1 .em{font-size:22px;line-height:26px;height:26px}"+
"body:not([data-cxmode=\"table\"]) nav.tabs{display:none}"+
"#cxLabBack{display:none;margin:8px 16px 4px;align-items:center;gap:10px}body[data-cxmode=\"item\"] #cxLabBack{display:flex}"+
"#cxLabBack button{padding:10px 14px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-weight:700;font-size:.85rem}#cxLabBack b{font-size:.95rem}"+
"#cxLab h2{margin:4px 0 2px;font-size:1.2rem}#cxLab p.sub{margin:0 0 14px;color:var(--mu);font-size:.82rem}"+
".cxlt{display:grid;gap:10px;margin-bottom:12px}.cxlo{display:flex;align-items:center;gap:12px;padding:14px;border-radius:18px;text-align:left;transition:.15s;border-color:color-mix(in srgb,var(--vio) 55%,transparent)}.cxlo:active{transform:scale(.98)}.cxlo .ic{font-size:1.7rem;line-height:1}.cxlo .tx{flex:1;display:flex;flex-direction:column;gap:2px}.cxlo b{font-size:1rem}.cxlo .tx span{font-size:.72rem;color:var(--mu)}.cxlo em{font-style:normal;font-weight:800;font-size:.8rem;padding:8px 14px;border-radius:99px;background:linear-gradient(135deg,var(--vio),var(--gold));color:#fff}"+
".cxlg{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:700px){.cxlg{grid-template-columns:repeat(4,1fr)}}"+
".cxlc{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;min-height:140px;text-align:left;border-radius:18px;transition:.15s}.cxlc:active{transform:scale(.97)}"+
".cxlc em{margin-top:auto;align-self:flex-start;font-style:normal;font-weight:800;font-size:.75rem;padding:6px 12px;border-radius:99px;background:linear-gradient(135deg,var(--vio),var(--gold));color:#fff}.cxlc .ic{font-size:1.7rem;line-height:1}.cxlc b{font-size:.95rem}.cxlc span{font-size:.72rem;color:var(--mu);line-height:1.35}";
document.head.appendChild(css);

var old=$("#cxBnav");if(old)old.remove();

var nav=document.createElement("nav");nav.id="cxNav1";nav.setAttribute("aria-label","Main navigation");
nav.innerHTML=
'<button type="button" data-n="table"><span class="em">🧪</span>Table</button>'+
'<button type="button" data-n="lab"><span class="em">⚛️</span>Lab</button>'+
'<button type="button" data-n="profile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>Profile</button>';
document.body.appendChild(nav);

var top=$("nav.tabs");
function real(v){return top&&top.querySelector('.tab[data-v="'+v+'"]')}
function activeV(){var a=top&&top.querySelector(".tab.on");return a?a.dataset.v:"vt"}
function parts(v){var r=real(v),t=r?r.textContent.trim():v,m=t.match(/^(\S+)\s+(.*)$/);return m?[m[1],m[2]]:["•",t]}

/* Lab menu screen + "Back to Lab" bar */
var hub=document.createElement("section");hub.id="cxLab";hub.className="view";
hub.innerHTML='<div class="pad"><h2>⚛️ Lab</h2><p class="sub">Tap a tool to open it.</p><div class="cxlt"><button type="button" class="cxlo g" data-t="small"><span class="ic">🃏</span><span class="tx"><b>Small Table</b><span>Cards view of all elements</span></span><em>Open ›</em></button><button type="button" class="cxlo g" data-t="full"><span class="ic">🧪</span><span class="tx"><b>Full Table</b><span>Complete 18-column periodic table</span></span><em>Open ›</em></button></div><div class="cxlg" id="cxLabGrid"></div></div>';
var vt=$("#vt");if(vt)vt.after(hub);
var back=document.createElement("div");back.id="cxLabBack";
back.innerHTML='<button type="button" id="cxLabBackBtn">← Back to Lab</button><b id="cxLabTitle"></b>';
if(top)top.after(back);

function buildHub(){
  $("#cxLabGrid").innerHTML=LAB.filter(function(x){return real(x[0])}).map(function(x){
    var p=parts(x[0]);
    return '<button type="button" class="cxlc g" data-v="'+x[0]+'"><span class="ic">'+p[0]+'</span><b>'+p[1]+'</b><span>'+x[1]+'</span><em>Open ›</em></button>';
  }).join("");
}
function showHubView(){
  document.querySelectorAll(".view").forEach(function(v){v.classList.toggle("on",v.id==="cxLab")});
  top&&top.querySelectorAll(".tab").forEach(function(t){t.classList.remove("on")});
}
$("#cxLabGrid").addEventListener("click",function(ev){
  var c=ev.target.closest(".cxlc");if(!c)return;
  openItem(c.dataset.v);
});
hub.querySelector(".cxlt").addEventListener("click",function(ev){
  var b=ev.target.closest(".cxlo");if(!b)return;
  setMode("table");
  if(window.CXTable)window.CXTable.set(b.dataset.t==="small");
  toTop();
});
$("#cxLabBackBtn").addEventListener("click",function(){setMode("hub")});

function prof(){return $("#cxProf")}
function profOpen(){var p=prof();return !!(p&&p.classList.contains("open"))}
function closeProfile(){
  if(!profOpen())return;
  var b=$("#cxClose",prof());
  if(b)b.click();else prof().classList.remove("open");
  document.body.style.overflow="";
}
function paint(){
  var po=profOpen();
  document.body.dataset.cxmode=mode;
  nav.querySelector('[data-n="table"]').classList.toggle("on",!po&&mode==="table");
  nav.querySelector('[data-n="lab"]').classList.toggle("on",!po&&mode!=="table");
  nav.querySelector('[data-n="profile"]').classList.toggle("on",po);
}
function toTop(){window.scrollTo({top:0,behavior:"smooth"})}
function openItem(v){
  var r=real(v);if(!r)return;
  r.click();                       /* the existing tab does the opening (and its own set-up) */
  mode="item";
  $("#cxLabTitle").textContent=parts(v).join(" ");
  paint();toTop();
}
function setMode(m){
  closeProfile();
  var t=real("vt");
  if(m==="table"){
    mode="table";
    if(t)t.click();                 /* always re-activate the Table tab (the menu screen had cleared it) */
    document.getElementById("cxLab").classList.remove("on");
  }else{                            /* hub */
    if(t&&activeV()!=="vt")t.click();   /* leaves any running tool (stops timers) */
    mode="hub";buildHub();showHubView();
  }
  paint();toTop();
}
nav.addEventListener("click",function(ev){
  var b=ev.target.closest("button");if(!b)return;
  var n=b.dataset.n;
  if(n==="profile"){if(window.CXProfile&&window.CXProfile.open)window.CXProfile.open();paint();return}
  if(n==="lab"&&(mode==="hub"&&!profOpen())){toTop();return}
  setMode(n==="lab"?"hub":"table");
});

var p=prof();
if(p)new MutationObserver(paint).observe(p,{attributes:true,attributeFilter:["class"]});

buildHub();
if(activeV()==="vt"){mode="table"}
else{mode="item";$("#cxLabTitle").textContent=parts(activeV()).join(" ")}
paint();
})();
