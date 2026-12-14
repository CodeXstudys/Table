/* CodexStudys Courses tab: step-by-step revision lessons (original notes) with a check question per lesson, charts drawn from this table's real data (E), and local progress ("codex-courses-v1"). Verify facts against NCERT / your coaching material. */
(()=>{"use strict";
if(typeof E==="undefined")return;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="codex-courses-v1";
let M={};try{M=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(_){M={}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch(_){}};
const nv=v=>v===""||v==null||isNaN(+v)?null:+v;
const Z=(...a)=>a;

/* chart specs: field f = en | rad | ie of E (this table's own data) */
const C={
 ie2:{t:"1st ionization energy (eV), Period 2",f:"ie",z:Z(3,4,5,6,7,8,9,10),n:"Dhyan do: Be > B aur N > O (dips) — ye wahi exceptions hain."},
 rad3:{t:"Atomic radius (pm), Period 3 — table data",f:"rad",z:Z(11,12,13,14,15,16,17,18),n:"Left → right radius ghat raha hai (Zeff badhta hai)."},
 en17:{t:"Electronegativity (Pauling), Group 17",f:"en",z:Z(9,17,35,53),n:"Upar se neeche EN ghatti hai; F sabse zyada."},
 ie3d:{t:"1st ionization energy (eV), 3d series",f:"ie",z:Z(21,22,23,24,25,26,27,28,29,30),n:"3d series me IE dheere dheere badhti hai (bahut tez nahi)."}
};
function chart(k){
 const c=C[k],d=c.z.map(z=>E[z-1]),v=d.map(e=>nv(e[c.f])),mx=Math.max(...v.filter(x=>x!=null)),W=360,H=150,bw=W/d.length;
 const bars=d.map((e,i)=>{const h=v[i]==null?0:Math.max(2,v[i]/mx*100),x=i*bw+bw*.15,w=bw*.7;
  return `<rect x="${x.toFixed(1)}" y="${(118-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="var(--vio)"/><text x="${(x+w/2).toFixed(1)}" y="${(112-h).toFixed(1)}" text-anchor="middle" class="cr-v">${v[i]==null?"—":v[i]}</text><text x="${(x+w/2).toFixed(1)}" y="134" text-anchor="middle" class="cr-s">${esc(e.s)}</text>`}).join("");
 return `<div class="cr-ch"><b>${esc(c.t)}</b><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.t)}">${bars}</svg><div class="note">${esc(c.n)} Values yahi table ke data se aa rahe hain.</div></div>`;
}

/* magnetic-moment calculator (spin-only, high-spin free-ion rule) */
const IONS=[["Sc³⁺",0],["Ti⁴⁺",0],["Ti³⁺",1],["V³⁺",2],["Cr³⁺",3],["Cr²⁺",4],["Mn³⁺",4],["Mn²⁺",5],["Fe³⁺",5],["Fe²⁺",6],["Co²⁺",7],["Ni²⁺",8],["Cu²⁺",9],["Cu⁺",10],["Zn²⁺",10]];
function calc(){
 return `<div class="cr-ch"><b>🧮 Spin-only magnetic moment</b><div class="cr-row"><select id="crIon" class="cr-in">${IONS.map((x,i)=>`<option value="${i}">${x[0]}  (d${x[1]})</option>`).join("")}</select></div><div id="crOut" class="cr-out"></div><div class="note">μ = √(n(n+2)) BM, n = unpaired electrons (weak-field / high-spin assumption).</div></div>`;
}
function wireCalc(){
 const s=$("#crIon");if(!s)return;
 const f=()=>{const[n,d]=IONS[+s.value],u=d<=5?d:10-d,mu=Math.sqrt(u*(u+2));$("#crOut").innerHTML=`${n}: d<sup>${d}</sup> → <b>${u}</b> unpaired → μ = <b>${mu.toFixed(2)} BM</b>`};
 s.onchange=f;f();
}

/* ---------------- course data ---------------- */
const COURSES=[
{id:"trends",ic:"📈",t:"Periodic Table & Trends",d:"Modern law se lekar IE, EGE, EN, inert pair aur diagonal relation tak.",ls:[
 {id:"t1",t:"Modern Periodic Law & structure",pts:["Modern law (Moseley): properties atomic number (Z) ke periodic function hain — atomic mass ke nahi.","18 groups, 7 periods; blocks: s, p, d, f.","Periods me elements: 2, 8, 8, 18, 18, 32, 32."],trap:"Mendeleev ka law atomic mass par tha; modern law Z par. Exam me yahi swap karke poochte hain.",q:{q:"Modern periodic law kis par based hai?",o:["Atomic mass","Atomic number","Number of neutrons","Atomic volume"],a:1,w:"Moseley ke X-ray kaam ke baad law Z par based hua."}},
 {id:"t2",t:"Configuration se position nikalna",pts:["Period = outermost shell number (n).","s-block: group = ns electrons (1 ya 2).","p-block: group = 10 + (ns + np electrons).","d-block: group = (n−1)d + ns electrons."],trap:"He ka config 1s² hai (s-block jaisa) par group 18 me rakha gaya hai.",q:{q:"Config [Ar] 3d⁵ 4s² wala element kis group aur period me hai?",o:["Group 5, Period 4","Group 7, Period 4","Group 7, Period 3","Group 12, Period 4"],a:1,w:"d + s electrons = 5 + 2 = 7 → group 7; outermost shell n = 4 → period 4 (Mn)."}},
 {id:"t3",t:"Atomic radius",pts:["Period me left → right ghatta hai: Zeff badhta hai, shells wahi rehte hain.","Group me upar → neeche badhta hai: naya shell judta hai.","Van der Waals radius > metallic radius > covalent radius.","Lanthanoid contraction ki wajah se 4d aur 5d elements (Zr, Hf) ka size lagbhag barabar."],chart:"rad3",trap:"Noble gases ka radius aksar van der Waals me diya jata hai, isliye bada dikhta hai.",q:{q:"Zr aur Hf ke radii lagbhag barabar hone ki wajah?",o:["Inert pair effect","Lanthanoid contraction","Diagonal relationship","Hund's rule"],a:1,w:"4f electrons poorly shield karte hain, to 5d elements ka size 4d jaisa reh jata hai."}},
 {id:"t4",t:"Ionic radius & isoelectronic species",pts:["Cation < parent atom (electrons kam, Zeff/e⁻ zyada).","Anion > parent atom (electron repulsion badhta hai).","Isoelectronic me Z badhne par radius ghatta hai: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺."],trap:"Same electrons ka matlab same size nahi — nuclear charge decide karta hai.",q:{q:"O²⁻, F⁻, Na⁺, Mg²⁺ me sabse bada radius kiska hai?",o:["O²⁻","F⁻","Na⁺","Mg²⁺"],a:0,w:"Sab isoelectronic (10 e⁻) hain; O ka Z sabse kam, isliye O²⁻ sabse bada."}},
 {id:"t5",t:"Ionization enthalpy",pts:["Period me generally badhti hai, group me ghatti hai.","Exceptions: Be > B, Mg > Al (filled ns²), N > O, P > S (half-filled p³).","Down the group exceptions: Ga > Al, Tl > In (d/f poor shielding).","IE₁ < IE₂ < IE₃ hamesha."],chart:"ie2",trap:"2nd period IE order: Li < B < Be < C < O < N < F < Ne.",q:{q:"Kaunsa pair IE₁ ka sahi order dikhata hai?",o:["B > Be","O > N","N > O","Al > Mg"],a:2,w:"N ka half-filled 2p³ stable hai, isliye N > O. Baaki teeno galat hain."}},
 {id:"t6",t:"Electron gain enthalpy",pts:["Halogens me sabse negative: Cl > F > Br > I (F chhota size → e⁻ repulsion).","S > O magnitude me, isi wajah se.","Noble gases, Be, Mg, N: positive ya bahut kam negative.","Second electron gain hamesha endothermic (positive) hota hai."],trap:"Cl ka EGE F se zyada negative hai — F sabse zyada nahi.",q:{q:"Sabse zyada negative electron gain enthalpy kiski hai?",o:["F","Cl","Br","I"],a:1,w:"F ke chhote size ki wajah se repulsion zyada; Cl sabse negative."}},
 {id:"t7",t:"Electronegativity",pts:["Pauling scale: F = 3.98 (sabse zyada).","Period me badhti hai, group me ghatti hai.","Hybridisation: sp > sp² > sp³ (s-character zyada = EN zyada).","Oxidation state badhne par EN badhti hai."],chart:"en17",trap:"Noble gases ki EN usually define nahi hoti (table me blank).",q:{q:"Kaunsa hybrid carbon sabse zyada electronegative hota hai?",o:["sp³","sp²","sp","Sab barabar"],a:2,w:"sp me 50% s-character hota hai — nucleus ke paas, isliye EN sabse zyada."}},
 {id:"t8",t:"Oxidation states & inert pair effect",pts:["Heavy p-block me ns² electrons reluctant hote hain (poor shielding by d/f).","Isliye neeche jaate hue lower oxidation state zyada stable: Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺, Bi³⁺ > Bi⁵⁺.","d-block me ulta: neeche higher oxidation states zyada stable."],trap:"Inert pair p-block ka concept hai — d-block me ise mat lagao.",q:{q:"Group 13 me sabse stable +1 state kiski hai?",o:["B","Al","Ga","Tl"],a:3,w:"Tl me inert pair effect sabse strong hai, to Tl⁺ most stable."}},
 {id:"t9",t:"Diagonal relationship & anomalous 2nd period",pts:["Pairs: Li–Mg, Be–Al, B–Si.","2nd period elements anomalous: chhota size, high charge density, high EN, d-orbitals nahi (max covalency 4).","Be aur Al dono ke oxides/hydroxides amphoteric hain."],trap:"Max covalency 2nd period me 4 hai (N, B, C…); 3rd period se aage d-orbitals se zyada ho sakti hai.",q:{q:"Diagonal relationship Be ke saath kiska hai?",o:["Mg","Al","B","Si"],a:1,w:"Be–Al: similar charge/size ratio, amphoteric oxides."}},
 {id:"t10",t:"Metallic character & oxides",pts:["Metallic character group me neeche badhta, period me left → right ghatta hai.","Period me oxides: basic → amphoteric → acidic (Na₂O, Al₂O₃, SO₃).","Amphoteric: Al₂O₃, ZnO, BeO, SnO, SnO₂, PbO, PbO₂.","Neutral: CO, NO, N₂O, H₂O."],trap:"CO₂ acidic hai, CO neutral — dono ko mix mat karo.",q:{q:"Kaunsa oxide amphoteric hai?",o:["Na₂O","SO₃","Al₂O₃","CO"],a:2,w:"Al₂O₃ acid aur base dono se react karta hai."}}
]},
{id:"dfblock",ic:"🧲",t:"d & f Block Elements",d:"Transition metals, magnetism, KMnO₄/K₂Cr₂O₇, lanthanoids aur actinoids.",ls:[
 {id:"d1",t:"d-block basics",pts:["d-block = groups 3–12; general config (n−1)d¹⁻¹⁰ ns¹⁻².","NCERT ke hisaab se Zn, Cd, Hg typical transition elements nahi (d¹⁰ atom me bhi, common ions me bhi).","Exceptions: Cr = 3d⁵4s¹, Cu = 3d¹⁰4s¹ (half/full d stability)."],trap:"Cr ka config 3d⁴4s² likhna classic galti hai.",q:{q:"Cu ka ground-state config?",o:["[Ar] 3d⁹ 4s²","[Ar] 3d¹⁰ 4s¹","[Ar] 3d¹⁰ 4s²","[Ar] 3d⁸ 4s²"],a:1,w:"Full d¹⁰ stable hota hai, isliye ek 4s electron d me chala jata hai."}},
 {id:"d2",t:"Ionization enthalpy & oxidation states",pts:["(n−1)d aur ns energies paas hain, isliye variable oxidation states.","3d series me max +7 (Mn); Cr: +2,+3,+6; Fe: +2,+3; Cu: +1,+2; Zn: sirf +2.","Neeche jaate hue higher oxidation states zyada stable (Mo(VI), W(VI) > Cr(VI))."],chart:"ie3d",trap:"Sc ka common state +3, Zn ka +2 — in dono me variable states nahi.",q:{q:"3d series me sabse zyada oxidation state kis element me milti hai?",o:["Cr","Mn","Fe","Co"],a:1,w:"Mn +7 tak jata hai (MnO₄⁻)."}},
 {id:"d3",t:"Magnetic moment",pts:["Spin-only μ = √(n(n+2)) BM.","n = 1,2,3,4,5 → 1.73, 2.83, 3.87, 4.90, 5.92 BM.","d⁰ aur d¹⁰ diamagnetic (n = 0).","Unpaired electrons hone par paramagnetic."],calc:1,trap:"Strong-field ligands me pairing hoti hai — wahan n alag ho sakta hai.",q:{q:"Mn²⁺ ka spin-only magnetic moment (BM)?",o:["3.87","4.90","5.92","1.73"],a:2,w:"Mn²⁺ = d⁵ → 5 unpaired → √(5·7) = 5.92 BM."}},
 {id:"d4",t:"Colour, catalysis, alloys",pts:["Colour d–d transitions se aata hai (incomplete d).","d⁰ aur d¹⁰ ions colourless: Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺.","Catalysts: V₂O₅ (contact process), Fe (Haber), Ni (hydrogenation), Pt/Rh (Ostwald).","Alloys: brass = Cu + Zn, bronze = Cu + Sn. Interstitial compounds (TiC, Fe₃H) hard aur high melting."],trap:"Zn²⁺ colourless hai kyunki d¹⁰ me d–d transition possible nahi.",q:{q:"Kaunsa ion colourless hai?",o:["Cu²⁺","Fe³⁺","Ti⁴⁺","Cr³⁺"],a:2,w:"Ti⁴⁺ = d⁰, d–d transition nahi → colourless."}},
 {id:"d5",t:"K₂Cr₂O₇ ka chemistry",pts:["Chromite (FeCr₂O₄) ko Na₂CO₃ ke saath air me fuse karo → Na₂CrO₄ (yellow).","Acidify → Na₂Cr₂O₇ (orange); KCl se K₂Cr₂O₇ crystallise.","pH dependence: acid → Cr₂O₇²⁻ (orange); base → CrO₄²⁻ (yellow).","Acidic medium: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O."],trap:"Chromate ↔ dichromate redox reaction nahi hai (Cr +6 dono me).",q:{q:"Cr₂O₇²⁻ → Cr³⁺ me kitne electrons transfer hote hain (per Cr₂O₇²⁻)?",o:["3","4","6","7"],a:2,w:"Har Cr +6 → +3, 2 Cr × 3 = 6 electrons."}},
 {id:"d6",t:"KMnO₄ ka chemistry",pts:["MnO₂ + KOH + O₂/KNO₃ fuse → K₂MnO₄ (green); acid me disproportionation → KMnO₄ (purple).","Acidic: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.","Neutral/weakly alkaline: MnO₄⁻ → MnO₂ (3e⁻).","Strongly alkaline: MnO₄⁻ + e⁻ → MnO₄²⁻."],trap:"Medium ke hisaab se product aur electrons badal jate hain — n-factor bhi.",q:{q:"Acidic medium me MnO₄⁻ ka n-factor?",o:["1","3","5","7"],a:2,w:"Mn +7 → +2, 5 electrons."}},
 {id:"d7",t:"Lanthanoids (4f)",pts:["Lanthanoids = La (57) se Lu (71); 4f filling Ce (58) se shuru; common state +3.","Exceptions: Ce⁴⁺ (f⁰), Tb⁴⁺ (f⁷), Eu²⁺ (f⁷), Yb²⁺ (f¹⁴).","Lanthanoid contraction: 4f poorly shield karta hai, La³⁺ → Lu³⁺ size ghatta hai.","Consequences: Zr ≈ Hf size, Ln(OH)₃ basicity ghatti hai, separation mushkil.","Mischmetall ≈ 95% Ln + ~5% Fe (+ S, C, Ca, Al traces): lighter flints, Mg alloys."],trap:"Lanthanoid contraction ka cause: 4f subshell ka poor shielding — sirf 'size ghata' likhna adhoora hai.",q:{q:"Lanthanoid contraction ka main result?",o:["Zr aur Hf ka lagbhag same size","Fe ka +3 state","Cu ka config","Colour ka badhna"],a:0,w:"4d aur 5d series ke elements ka size lagbhag barabar ho jata hai."}},
 {id:"d8",t:"Actinoids (5f)",pts:["Th (90) se Lr (103); sab radioactive.","Common state +3, lekin Np aur Pu +7 tak (lanthanoids se zyada variable).","5f electrons 4f se bhi kam shield karte hain → actinoid contraction zyada.","U ke liye +6 (UO₂²⁺) common hai."],trap:"Lanthanoids me +3 dominant; actinoids me +3 ke saath +4, +5, +6, +7 bhi.",q:{q:"Actinoids lanthanoids se kaise alag hain?",o:["Zyada variable oxidation states","Sab non-radioactive","Sirf +3 state","5f electrons zyada shield karte hain"],a:0,w:"5f orbitals 4f se zyada extended hain, isliye variable states aur greater contraction."}}
]}];

/* ---------------- UI ---------------- */
let root=null;
const done=c=>c.ls.filter(l=>M[l.id]).length;
function home(){
 root.innerHTML=`<div class="hero g"><h2>📚 Courses</h2><p>Step-by-step revision. Har lesson ke baad ek check question — sahi karoge to lesson “Pakka” mark hoga.</p></div><div class="cr-grid">${COURSES.map(c=>{const d=done(c),p=Math.round(d/c.ls.length*100);return `<button class="g cr-card" data-c="${c.id}"><span class="cr-ic">${c.ic}</span><b>${c.t}</b><small>${c.d}</small><div class="cr-bar"><i style="width:${p}%"></i></div><em>${d}/${c.ls.length} Pakka (${p}%)</em></button>`}).join("")}</div><div class="note">Ye original revision notes hain — official NCERT text nahi. Exam se pehle NCERT/apne material se verify karo.</div><div class="cr-row"><button class="cr-b cr-o" id="crRst">Reset course progress</button></div>`;
 root.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>course(COURSES.find(c=>c.id==b.dataset.c)));
 $("#crRst").onclick=()=>{if(confirm("Saara course progress reset karna hai?")){M={};save();home()}};
}
function course(c){
 root.innerHTML=`<div class="cr-top"><button class="cr-b cr-o" data-back>← Courses</button><b>${c.ic} ${c.t}</b><span class="note">${done(c)}/${c.ls.length} Pakka</span></div><div class="cr-list">${c.ls.map((l,i)=>`<button class="g cr-li" data-l="${i}"><span class="cr-n${M[l.id]?" ck":""}">${M[l.id]?"✓":i+1}</span><span>${l.t}</span></button>`).join("")}</div>`;
 root.querySelector("[data-back]").onclick=home;
 root.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>lesson(c,+b.dataset.l));
}
function lesson(c,i,pick){
 const l=c.ls[i],q=l.q;
 root.innerHTML=`<div class="cr-top"><button class="cr-b cr-o" data-back>← ${c.t}</button><span class="note">Lesson ${i+1}/${c.ls.length}</span></div><div class="g cr-body"><h3>${l.t}</h3><ul>${l.pts.map(p=>`<li>${p}</li>`).join("")}</ul>${l.chart?chart(l.chart):""}${l.calc?calc():""}<div class="cr-trap">⚠️ <b>Trap:</b> ${l.trap}</div><div class="cr-chk"><b>Check:</b> ${q.q}${q.o.map((o,k)=>`<button class="cr-opt${pick!=null?(k==q.a?" ck":k==pick?" cb":""):""}" data-o="${k}" ${pick==q.a?"disabled":""}>${o}</button>`).join("")}${pick!=null?`<div class="note">${pick==q.a?"✅ Sahi! Lesson Pakka.":"❌ Galat."} ${q.w}</div>`:""}</div><div class="cr-row">${i>0?`<button class="cr-b cr-o" data-p>← Prev</button>`:""}${i+1<c.ls.length?`<button class="cr-b" data-n>Next →</button>`:`<button class="cr-b" data-back2>Course list</button>`}</div></div>`;
 root.querySelector("[data-back]").onclick=()=>course(c);
 const pv=root.querySelector("[data-p]"),nx=root.querySelector("[data-n]"),b2=root.querySelector("[data-back2]");
 if(pv)pv.onclick=()=>lesson(c,i-1);if(nx)nx.onclick=()=>lesson(c,i+1);if(b2)b2.onclick=()=>course(c);
 root.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const k=+b.dataset.o;if(k==q.a){M[l.id]=1;save()}lesson(c,i,k)});
 wireCalc();
}

function init(){
 const nav=$(".tabs");if(!nav||$("#vc"))return;
 const st=document.createElement("style");
 st.textContent=`.cr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin-bottom:10px}.cr-card{padding:16px;text-align:left;color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;gap:6px}.cr-card small{color:var(--mu);font-size:.78rem;line-height:1.45}.cr-card em{font-size:.74rem;color:var(--gold);font-style:normal}.cr-ic{font-size:1.7rem}.cr-bar{height:6px;border-radius:9px;background:var(--bd);overflow:hidden}.cr-bar i{display:block;height:100%;background:var(--vio)}
.cr-top{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap}.cr-b{padding:10px 14px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--vio);color:#fff;font:inherit;font-weight:700;cursor:pointer}.cr-b.cr-o{background:transparent;color:inherit}.cr-row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.cr-list{display:flex;flex-direction:column;gap:8px}.cr-li{display:flex;align-items:center;gap:12px;padding:12px 14px;text-align:left;color:inherit;font:inherit;cursor:pointer;min-height:48px}.cr-n{width:30px;height:30px;border-radius:50%;border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.8rem;flex:none}.cr-n.ck{background:#2fbf7a;color:#fff;border-color:#2fbf7a}
.cr-body{padding:16px}.cr-body h3{margin:0 0 8px}.cr-body ul{padding-left:18px;line-height:1.65;margin:0 0 10px}.cr-trap{padding:10px 12px;border-radius:12px;background:rgba(246,200,95,.14);border:1px solid rgba(246,200,95,.4);font-size:.86rem;line-height:1.5;margin:10px 0}
.cr-ch{margin:10px 0;padding:10px;border:1px solid var(--bd);border-radius:12px}.cr-ch svg{width:100%;height:auto;display:block;margin-top:6px}.cr-v{font-size:9px;fill:currentColor}.cr-s{font-size:10px;font-weight:700;fill:currentColor}.cr-in{padding:10px 12px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit}.cr-out{margin-top:8px;font-size:.95rem}
.cr-chk{margin-top:12px;line-height:1.5}.cr-opt{display:block;width:100%;text-align:left;margin-top:8px;padding:11px 12px;min-height:44px;border-radius:12px;border:1px solid var(--bd);background:transparent;color:inherit;font:inherit;cursor:pointer}.cr-opt.ck{background:rgba(47,191,122,.25);border-color:#2fbf7a}.cr-opt.cb{background:rgba(229,72,77,.2);border-color:#e5484d}`;
 document.head.appendChild(st);
 const b=document.createElement("button");b.className="tab";b.dataset.v="vc";b.textContent="📚 Courses";nav.appendChild(b);
 const sec=document.createElement("section");sec.id="vc";sec.className="view";sec.innerHTML='<div class="pad"></div>';
 document.body.insertBefore(sec,($("#vq")||$("#vt")).nextSibling);root=sec.querySelector(".pad");
 b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="vc"));home();scrollTo(0,0)});
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
