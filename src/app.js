/* ================= SOUND (optional, synthesized, quiet) ================= */
const SND={on:false,ctx:null,
 init(){if(!this.ctx){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){this.on=false}}},
 tone(f,d=.09,type="sine",g=.05,delay=0){if(!this.on)return;this.init();if(!this.ctx)return;const c=this.ctx,o=c.createOscillator(),a=c.createGain(),t=c.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f,t);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.01);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(c.destination);o.start(t);o.stop(t+d+.02)},
 click(){this.tone(880,.05,"triangle",.025)},glass(){this.tone(1568,.28,"sine",.03);this.tone(2349,.32,"sine",.015,.03)},
 bub(){for(let i=0;i<7;i++)this.tone(480+Math.random()*700,.06,"sine",.02,.15+i*.07)},
 win(){[523,659,784,1046].forEach((f,i)=>this.tone(f,.4,"sine",.04,i*.11))},bad(){this.tone(180,.22,"triangle",.035)}};
/* ================= STORAGE ================= */
const STORE={k:"organic-lab-v1",d:{mastered:{},best:{},solved:0,quick:0},
 load(){try{const x=JSON.parse(localStorage.getItem(this.k)||"null");if(x)this.d=Object.assign(this.d,x)}catch(e){}},
 save(){try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch(e){}}};
/* ================= HELPERS ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const E=x=>`<bdi class="en" dir="ltr">${x}</bdi>`;
const T=id=>TESTS.find(t=>t.id===id);
const CAP={gly:"#93c5fd",eta:"#fde68a",ace:"#fca5a5",frm:"#c4b5fd",cit:"#fcd34d",ani:"#bef264",sal:"#a78bfa",ben:"#d6b48a",oxa:"#fde047",glu:"#f9a8d4",sta:"#e2e8f0",sac:"#8b5cf6",pht:"#94a3b8"};
const DROPC={water:"#e0f2fe",litmus:"#e0f2fe",cuso4:"#e0f2fe",alk:"#e0f2fe",naco3:"#f1f5f9",fecl3:"#f59e0b"};
function toast(h,kind="",ms=3400){const t=$("#toast");t.className="toast on "+kind;t.innerHTML=h;clearTimeout(toast._);toast._=setTimeout(()=>t.classList.remove("on"),ms)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function go(id){$("#toast").classList.remove("on");$$(".scr").forEach(s=>s.classList.toggle("on",s.id===id));$$(".nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===id));window.scrollTo({top:0,behavior:"smooth"});if(id==="home")renderHome()}
function modal(h){$("#mbody").innerHTML=h;$("#ov").classList.add("on")}function closeModal(){$("#ov").classList.remove("on")}
/* ================= BENCH PIECES ================= */
function resultHTML(s,tid,anim=true){const o0=Engine.out(s,tid),tt=T(tid);const o=tid==="look"?Object.assign({},o0,{w:`Condition: ${SAMPLES[s].form} · Colour: ${SAMPLES[s].col}`}):o0;
 return `<div class="stage"><div class="sceneBox ${anim?"cam":""}">${VIS.render(o.v,{pour:anim&&!!DROPC[tid],drop:DROPC[tid]})}</div><div class="obs">
 <span class="lab">${tt.en}</span><div class="see">${o.see}</div>
 <div class="write"><div class="wl">${I("pen")} تكتب في الورقة</div><div class="wt">${o.w}</div></div>
 <div class="why">${I("brain")}<span>${o.why}</span></div></div></div>`}
function shelfHTML(done,hint){return TESTS.map((t,i)=>{const isD=done.includes(t.id),lock=!Engine.ok(t.id,done)&&!isD;return `<button class="tool ${isD?"done":""} ${lock?"lock":""} ${hint===t.id?"hint":""}" data-t="${t.id}" aria-label="${t.t}">${BOT(t.id)}${isD?`<span class="st">${I("check")}</span>`:lock?`<span class="st">${I("lock")}</span>`:""}<span class="tt">${t.t}</span><span class="te">${t.en}</span></button>`}).join("")}
/* bottle flies from the shelf to the bench, then the result appears */
function fly(btn,box,cb){const src=btn.querySelector(".bot"),dst=box&&box.querySelector(".sceneBox");if(!src||!dst||matchMedia("(prefers-reduced-motion: reduce)").matches||!dst.getBoundingClientRect().width){cb();return}
 const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();const f=src.cloneNode(true);f.classList.add("flyer");f.style.left=a.left+"px";f.style.top=a.top+"px";document.body.appendChild(f);btn.style.visibility="hidden";
 const dx=b.left+b.width*.5-a.left-28,dy=b.top+b.height*.28-a.top-36;const an=f.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(${dx*.55}px,${dy*.55-60}px) rotate(-12deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) rotate(-28deg) scale(1.15)`,opacity:1,offset:.85},{transform:`translate(${dx}px,${dy}px) rotate(-28deg) scale(1.1)`,opacity:0}],{duration:720,easing:"cubic-bezier(.3,.6,.25,1)"});
 an.onfinish=()=>{f.remove();btn.style.visibility="";cb()}}
/* count rolls down */
function roll(el,from,to){if(!el)return;const t0=performance.now(),d=600;el.classList.add("flash");const step=t=>{const p=Math.min(1,(t-t0)/d);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);else setTimeout(()=>el.classList.remove("flash"),300)};requestAnimationFrame(step)}
/* ================= HOME ================= */
const DEMO=[["sal","fecl3","Sodium salicylate","FeCl₃ → violet"],["ace","naco3","Acetic acid","Na₂CO₃ → effervescence"],["eta","water","Ethyl acetate","H₂O → two layers"],["ben","fecl3","Sodium benzoate","FeCl₃ → buff ppt"],["cit","fecl3","Citric acid","FeCl₃ + water bath → dark yellow"],["ani","litmus","Aniline sulphate","Blue litmus → red"],["glu","sodaH","Glucose","Sodalime, hot → burnt sugar"]];let demoI=0;
function demo(){const el=$("#heroScene");if(!el||!$("#home").classList.contains("on"))return;const [s,t,n,c]=DEMO[demoI++%DEMO.length];el.innerHTML=VIS.render(OUT[R[s][t]].v,{pour:!!DROPC[t],drop:DROPC[t]})+`<div class="cap"><b>${n}</b><span class="lab" style="color:var(--ink)">${c}</span></div>`}
function renderHome(){if(!renderHome.t){demo();renderHome.t=setInterval(demo,3200)}
 {const C=camp();const b=$("#startBtn");if(b)b.lastChild.textContent=C.i===0?" ابدأ الرحلة: 13 مجهول":C.i>=13?" شوف نتيجة رحلتك":` كمّل: حالة ${C.i+1} من 13`}const m=STORE.d.mastered;$$(".mode[data-b]").forEach(m=>{if(!m.querySelector(".bot"))m.insertAdjacentHTML("afterbegin",BOT(m.dataset.b))});$("#rack").innerHTML=ORDER.map(s=>`<span class="vial ${m[s]?"m":""}" style="--c:${CAP[s]}" title="${SAMPLES[s].n}"><i></i></span>`).join("");
 const n=Object.keys(m).length;$("#prog").innerHTML=`<b>${n}</b> / 13 أتقنتهم`;renderWeak();$("#certBtn").hidden=n<13&&!(STORE.d.camp&&STORE.d.camp.i>=13);$("#progTxt").textContent=n?`أتقنت ${n} سامبل من 13`:"لسه مبدأتش: أول سامبل تتقنه هينوّر هنا";}
/* ================= LIVE REPORT (writes itself as you test) ================= */
const NB=[["look","Condition / Colour"],["smell","Odor"],["water","H₂O"],["litmus","Litmus paper"],["cuso4","Anhydrous CuSO₄"],["alk","NaOH / Na₂CO₃ / HCl"],["sodaC","Sodalime, cold"],["sodaH","Sodalime, hot"],["naco3","Action of Na₂CO₃"],["fecl3","Action of FeCl₃"],["elem","Element test"]];
function notebookHTML(s,done,fresh){const rows=NB.filter(([t])=>done.includes(t)).map(([t,l])=>{const o=t==="look"?{w:`x: ${SAMPLES[s].form} · x: ${SAMPLES[s].col}`}:OUT[R[s][t]];let w=o.w.startsWith("(")?"— leave blank —":o.w.replace(/(^|· )[^·:]+?:\s*/g,"$1");return `<div class="nr ${t===fresh?"new":""}"><span class="nl">${l}</span><span class="nv">${w}</span></div>`}).join("");
 return `<div class="paper"><div class="ph2">General Scheme for Organic Compound<span>( ${MY.solved?SAMPLES[s].n:"?"} )</span></div>${rows||'<div class="nr empty">الريبورت بتاعك هيتكتب هنا سطر سطر مع كل تجربة.</div>'}</div>`}
/* ================= SMART NEXT STEP ================= */
const WHYNOW={look:"أسهل ملاحظة: صلب ولا سايل؟ ولونه إيه؟",smell:"الريحة بتكشف السوايل على طول: تفاح، خل، نفّاذة.",water:"أهم سؤال في الأول: بيدوب في المية ولا لأ؟ ده بيحدد مجموعته.",litmus:"حمضي ولا متعادل؟ في نفس أنبوبة الذوبان.",cuso4:"السايل فيه مية ولا لأ؟",alk:"للي مدابش: بيدوب في القلوي يبقى حمض.",sodaC:"ريحة على البارد بتكشف أملاح الأمونيوم والأنيلين.",sodaH:"ريحة بعد التسخين: سكر محروق، أو فينول، أو بنزين.",naco3:"فيه فوران؟ يبقى فيه حمض قوي (COOH).",fecl3:"اللون مع FeCl₃ بيحدد السامبل في أغلب الحالات.",elem:"N و S بيكشفوا الأنيلين والأمونيوم."};
/* the scheme's own identification map (slides 2-5): which test decides next */
function flowNext(done){const has=t=>done.includes(t),k=t=>R[MY.s][t];
 if(!has("look"))return "look";
 if(SAMPLES[MY.s].grp==="L"||k("look")==="liqVisc"||k("look")==="liqMob"){if(k("look")==="liqVisc")return null;if(!has("water"))return "water";if(k("water")==="immTop")return null;if(!has("naco3"))return "naco3";return null}
 if(!has("water"))return "water";
 if(k("water")==="soluble"){if(!has("litmus"))return "litmus";if(!has("fecl3"))return "fecl3";return null}
 if(!has("naco3"))return "naco3";if(k("naco3")==="noEff")return null;if(!has("fecl3"))return "fecl3";return null}
function choices(c,done){const all=[];TESTS.forEach((T0,i)=>{const t=T0.id;if(done.includes(t)||!Engine.ok(t,done))return;const g=Engine.split(c,t),n=Object.keys(g).length;if(n<2)return;all.push({t,n,mx:Math.max(...Object.values(g).map(x=>x.length)),i})});
 if(!all.length)return [];const f=flowNext(done),fx=all.find(x=>x.t===f);
 const rest=all.filter(x=>x!==fx).sort((x,y)=>y.n-x.n||x.mx-y.mx||x.i-y.i);
 const out=fx?[Object.assign({},fx,{tag:"order"}),...rest]:rest.map((x,k)=>k?x:Object.assign({},x,{tag:"best"}));return out.slice(0,3)}
function choicesHTML(c,done){const ch=choices(c,done);if(!ch.length)return `<div class="nx-empty">مفيش أداة تانية بتفرّق. اختار السامبل من لوحة الأدلة.</div>`;
 const TG={order:'<span class="tag">خريطة الاسكيما</span>',best:'<span class="tag">الأسرع</span>',both:'<span class="tag">الخطوة الجاية في الاسكيما · والأسرع</span>'};
 const lite=MY.lv&&MY.lv.n===2;
 return ch.map((x,j)=>`<button class="choice ${j===0&&!lite?"best":""} ${lite?"lite":""}" data-t="${x.t}">${BOT(x.t)}<span class="cb"><span class="ct">${T(x.t).t}${lite?"":(TG[x.tag]||"")}</span><span class="cw">${WHYNOW[x.t]}</span><span class="cn2">بتقسم الـ ${c.length} لـ ${x.n} ${x.n>2?"مجموعات":"مجموعتين"}</span></span></button>`).join("")}
/* ================= MODE 1: MYSTERY ================= */
const MY={};
/* ================= CAMPAIGN: 13 unknowns in a row, three levels ================= */
const LV=[{n:1,name:"تدريب",en:"Guided",from:0,desc:"الاختيارات الذكية ظاهرة، وجنب كل واحد سبب استخدامه."},{n:2,name:"متوسط",en:"Lighter guidance",from:4,desc:"الاختيارات ظاهرة بأسمائها بس، والسبب عليك انت."},{n:3,name:"زي الامتحان",en:"Exam mode",from:9,desc:"مفيش اختيارات جاهزة. الرف كامل قدامك، وانت اللي تختار زي المعمل بالظبط."}];
function camp(){const d=STORE.d;if(!d.camp||!Array.isArray(d.camp.order)||d.camp.order.length!==13)d.camp={order:shuffle(ORDER),i:0,res:[]};return d.camp}
function level(i){return [...LV].reverse().find(l=>i>=l.from)}
function startMystery(force){closeModal();let s=force,ci=null;
 if(!s){const C=camp();if(C.i>=13){campDone();return}s=C.order[C.i];ci=C.i}
 const lv=ci===null?LV[0]:level(ci);
 Object.assign(MY,{s,ci,lv,obs:[],done:[],cands:[...ORDER],hints:0,wrong:0,last:null,hint:null,solved:false,trail:[],score:null,showOut:false,code:ci===null?"#"+Math.floor(100+Math.random()*900):"#"+String(ci+1).padStart(2,"0")});
 MY.phase="pick";MY.nameOpts=null;go("mystery");drawMystery();
 if(ci!==null&&LV.some(l=>l.from===ci)&&ci>0)setTimeout(()=>modal(`<div class="mhead"><div class="ring" style="--c:#6d97ff">${I("bolt")}</div><span class="lab">Level ${lv.n} · ${lv.en}</span><h2>مستوى جديد: ${lv.name}</h2><p class="muted" style="margin-top:8px">${lv.desc}</p></div><div class="row" style="justify-content:center"><button class="btn pri" onclick="closeModal()">يلا ${I("arrow")}</button></div>`),350)}
function askReset(){modal(`<div class="mhead"><div class="ring" style="--c:#ff7a6b">${I("redo")}</div><span class="lab">Reset</span><h2>تبدأ من الأول؟</h2><p class="muted" style="margin-top:8px">اختار اللي عايز تعيده:</p></div>
 <div class="rsel"><button class="rsopt" id="rsCase"><b>الحالة دي بس</b><span>تبدأ نفس السامبل المجهول من أول خطوة، ورحلتك زي ما هي.</span></button>
 <button class="rsopt danger" id="rsAll"><b>الرحلة كلها</b><span>بيمسح تقدّمك في الـ 13 حالة ونجومها، ويبدأ رحلة جديدة بترتيب جديد.</span></button></div>
 <div class="row" style="justify-content:center"><button class="btn ghost" onclick="closeModal()">إلغاء</button></div>`);
 $("#rsCase").onclick=()=>{closeModal();const s=MY.s,ci=MY.ci;if(ci===null)startMystery(s);else{STORE.d.camp.i=ci;startMystery()}toast("بدأت الحالة من الأول.")};
 $("#rsAll").onclick=()=>{const b=$("#rsAll");if(!b.dataset.sure){b.dataset.sure="1";b.querySelector("b").textContent="متأكد؟ دوس تاني عشان تمسح";return}STORE.d.camp=null;STORE.d.mastered={};STORE.d.miss={};STORE.save();closeModal();startMystery();toast("بدأت رحلة جديدة من الحالة 1.")}}
function campStrip(){const C=camp();return `<div class="cstrip">${C.order.map((s,i)=>{const r=C.res[i];return `<span class="cv ${r?"done":""} ${i===MY.ci?"cur":""}" style="--c:${r?CAP[s]:"#3a474e"}" title="${r?SAMPLES[s].n:"حالة "+(i+1)}"><i></i></span>`}).join("")}</div>`}
function trailHTML(big){if(!MY.trail.length)return "";return `<div class="trail ${big?"big":""}"><b>13</b>${MY.trail.map(([t,n])=>`<i title="${T(t).t}">${I(t)}</i><b class="${n===1?"one":""}">${n}</b>`).join("")}</div>`}

/* ================= MYSTERY: one clear step at a time ================= */
function dotsHTML(){return MY.cands.map(s=>`<i style="--c:${CAP[s]}" title="${SAMPLES[s].n}"></i>`).join("")}
function sceneNow(anim){return MY.last?VIS.render(OUT[R[MY.s][MY.last]].v,anim?{pour:!!DROPC[MY.last],drop:DROPC[MY.last]}:{}):VIS.render({type:"unknown"})}
function drawMystery(){const c=MY.cands.length;
 $("#mCase").innerHTML=MY.ci===null?`<span class="pill">تدريب حر</span>`:`<span class="pill">حالة <b>${MY.ci+1}</b> من 13</span><span class="pill lvp">مستوى ${MY.lv.n}: ${MY.lv.name}</span>`;$("#mStrip").innerHTML=MY.ci===null?"":campStrip();
 $("#mStep").textContent=`خطوة ${Math.min(MY.done.length+(MY.phase==="result"?0:1),99)}`;
 $("#mLeft").innerHTML=`فاضل <b>${c}</b> ${c===1?"احتمال":"احتمالات"}`;$("#mDots").innerHTML=dotsHTML();
 const sb=$("#mScene");sb.classList.toggle("cam",MY.phase==="result"&&MY.anim);sb.innerHTML=sceneNow(MY.phase==="result"&&MY.anim);
 const B=$("#mBody");
 if(MY.phase==="pick")B.innerHTML=pickHTML();
 else if(MY.phase==="result")B.innerHTML=resultBody();
 else if(MY.phase==="name")B.innerHTML=nameHTML();
 else B.innerHTML="";
 MY.anim=false;
 $("#mNote").innerHTML=notebookHTML(MY.s,MY.done,MY.anim2?MY.last:null);MY.anim2=false;
 $("#mCandN").textContent=c;
 $("#mBoard").innerHTML=ORDER.map(s=>{const out=!MY.cands.includes(s);const r=out?Engine.reason(s,MY.obs):null;return `<div class="cand ${out?"out":""}" style="--c:${CAP[s]}"><span class="dot"></span><span class="en">${SAMPLES[s].n}</span>${r?`<span class="why2">${T(r.t).t}</span>`:""}</div>`}).join("");
 bindMystery()}
function pickHTML(){const lv=MY.lv.n,ch=choices(MY.cands,MY.done);
 if(!ch.length)return `<p class="lead">مفيش تجربة تانية بتفرّق.</p><button class="btn pri big" onclick="MY.phase='name';drawMystery()">مين السامبل؟</button>`;
 if(lv===1){const x=ch[0],t=T(x.t);return `<div class="ask"><span class="lab">${MY.done.length?"التجربة الجاية":"أول تجربة"}</span><div class="pickOne">${BOT(x.t)}<div><h2>${t.t}</h2><p class="lead">${WHYNOW[x.t]}</p></div></div>
  <div class="how2">${I("hand")}<span><b>تعملها إزاي:</b> ${t.how}</span></div>
  <button class="btn pri big wide" data-run="${x.t}">اعمل التجربة ${I("arrow")}</button></div>`}
 if(lv===2){const opts=shuffle(ch.map(x=>x.t));return `<div class="ask"><span class="lab">انت اللي تختار</span><h2>إيه التجربة اللي عليها الدور؟</h2><p class="lead">فكّر: محتاج تعرف إيه دلوقتي عشان تفرّق بين الـ ${MY.cands.length} احتمالات؟</p>
  <div class="opts3">${opts.map(t=>`<button class="pk" data-run="${t}">${BOT(t)}<span>${T(t).t}</span></button>`).join("")}</div></div>`}
 return `<div class="ask"><span class="lab">زي الامتحان</span><h2>اختار التجربة من الرف</h2><p class="lead">مفيش اختيارات جاهزة. اختار انت التجربة اللي هتفرّق بين الـ ${MY.cands.length} احتمالات.</p><div class="shelf full">${shelfHTML(MY.done,MY.hint)}</div>
  <button class="linkb" onclick="hintMystery()">${I("hint")} محتاج مساعدة؟</button></div>`}
function resultBody(){const o0=OUT[R[MY.s][MY.last]],t=T(MY.last),gone=MY.fresh||[];const o=MY.last==="look"?Object.assign({},o0,{w:`Condition: ${SAMPLES[MY.s].form} · Colour: ${SAMPLES[MY.s].col}`}):o0;
 return `<div class="res"><span class="lab">${t.en}</span><h2 class="see2">${o.see}</h2>
 <div class="write"><div class="wl">${I("pen")} تكتب في الورقة</div><div class="wt">${o.w}</div></div>
 <details class="whyd"><summary>${I("brain")} ليه حصل كده؟</summary><p>${o.why}</p></details>
 ${gone.length?`<div class="gone"><span>اتشطب بسبب النتيجة دي:</span>${gone.map((s,k)=>`<s style="--d:${(k*.08+.9).toFixed(2)}s;--c:${CAP[s]}" class="en">${SAMPLES[s].n}</s>`).join("")}</div>`:`<div class="gone none">${o.na?"التجربة دي مش بتتعمل للسامبل ده، فسطرها في الريبورت فاضي.":"النتيجة دي ماشطبتش حاجة جديدة."}</div>`}
 <button class="btn pri big wide" id="mGo">${MY.cands.length===1?"مين السامبل؟":"الخطوة الجاية"} ${I("arrow")}</button></div>`}
function nameHTML(){if(!MY.nameOpts){const others=shuffle(ORDER.filter(s=>s!==MY.s));const near=others.filter(s=>SAMPLES[s].grp===SAMPLES[MY.s].grp);MY.nameOpts=shuffle([MY.s,...[...near,...others].filter((v,k,a)=>a.indexOf(v)===k).slice(0,2)])}
 return `<div class="ask"><span class="lab">آخر سؤال</span><h2>مين السامبل؟</h2><p class="lead">بص على ورقتك. أنهي واحد من دول بيدي كل النتايج دي؟</p>
 <div class="names">${MY.nameOpts.map(s=>`<button class="nm2" data-s="${s}" style="--c:${CAP[s]}"><span class="dot"></span><span class="en">${SAMPLES[s].n}</span><span class="ar2">${SAMPLES[s].ar}</span></button>`).join("")}</div><div id="nFb"></div></div>`}
function bindMystery(){$$("#mBody [data-run]").forEach(b=>b.onclick=()=>runMystery(b.dataset.run,b));$$("#mBody .tool").forEach(b=>b.onclick=()=>runMystery(b.dataset.t,b));
 const g=$("#mGo");if(g)g.onclick=()=>{MY.phase=MY.cands.length===1?"name":"pick";drawMystery();$("#mCard").scrollIntoView({behavior:"smooth",block:"start"})};
 $$("#mBody .nm2").forEach(b=>b.onclick=()=>guess(b.dataset.s,b))}
function runMystery(t,btn){if(MY.solved||MY.busy)return;
 if(MY.done.includes(t))return;
 if(!Engine.ok(t,MY.done)){SND.bad();toast(NEEDWHY[t],"warn");return}
 const ch=choices(MY.cands,MY.done);if(MY.lv.n===2&&ch.length&&ch[0].tag==="order"&&t!==ch[0].t)toast(`ماشي. بس خريطة الاسكيما كانت هتختار <b>${T(ch[0].t).t}</b>.`,"tip",3600);
 MY.busy=true;SND.click();
 fly(btn||document.createElement("i"),$("#mCard"),()=>{MY.busy=false;const k=Engine.res(MY.s,t),o=OUT[k];MY.done.push(t);MY.obs.push([t,k]);const prev=[...MY.cands];MY.cands=Engine.filter(MY.cands,MY.obs);MY.fresh=prev.filter(x=>!MY.cands.includes(x));MY.last=t;MY.hint=null;MY.anim=true;MY.anim2=true;MY.trail.push([t,MY.cands.length]);MY.phase="result";
  o.v.type==="bubbles"?SND.bub():SND.glass();drawMystery();roll($("#mLeft b"),prev.length,MY.cands.length);$("#mCard").scrollIntoView({behavior:"smooth",block:"start"})})}
function hintMystery(){const b=Engine.best(MY.cands,MY.done);if(!b)return;MY.hint=b;MY.hints++;drawMystery();toast(`جرّب <b>${T(b).t}</b>: ${WHYNOW[b]}`,"tip",4200)}
function guess(s,btn){if(MY.solved)return;if(s===MY.s){btn.classList.add("ok");setTimeout(win,500);return}
 MY.wrong++;SND.bad();btn.classList.add("no");const r=Engine.reason(s,MY.obs);if(r){STORE.d.miss=STORE.d.miss||{};STORE.d.miss[r.t]=(STORE.d.miss[r.t]||0)+1;STORE.save()}$("#nFb").innerHTML=`<div class="why fb r">${I("x")}<span>${r?`لأ. ${E(SAMPLES[s].n)} في <b>${T(r.t).t}</b> بيدي «${OUT[r.theirs].see}»، وانت شفت «${OUT[r.seen].see}».`:"لأ."}</span></div>`}
function win(){MY.solved=true;SND.win();drawMystery();const par=Engine.par(MY.s),n=MY.done.length;MY.score={n,par};
 setTimeout(()=>modal(`<div class="mhead"><div class="ring" style="--c:${CAP[MY.s]}">${I("check")}</div><span class="lab">${MY.ci===null?"Identified":"Case "+(MY.ci+1)+" of 13 · identified"}</span><h2>${E(SAMPLES[MY.s].n)}</h2><p class="muted">${SAMPLES[MY.s].ar} · ${KEY[MY.s]}</p></div>
 ${trailHTML(true)}<p class="cap2">عدد الاحتمالات اللي فضلت بعد كل تجربة</p>
 <div class="score"><div><b>${n}</b>تجربة عملتها</div><div><b>${par}</b>أقل عدد ممكن</div><div><b>${MY.wrong}</b>تخمين غلط</div></div>
 <p class="muted" style="text-align:center">فاضل خطوة صغيرة: <b>اكتب السطور اللي اشتغلت عليها</b> في الريبورت.</p>
 <div class="row" style="justify-content:center"><button class="btn pri" onclick="startReport()">${I("pen")} ${MY.lv&&MY.lv.n===3?"اكتب الورقة كاملة (12 سطر)":"اكتب الريبورت"}</button></div>`),650)}
/* ================= REPORT ROUND ================= */
const RP={};
const LINES=[["look","1–2 · Condition & Colour"],["smell","3 · Odor"],["water","4a · H₂O"],["litmus","Litmus paper"],["cuso4","Anhydrous CuSO₄"],["alk","4b–d · NaOH / Na₂CO₃ / Dil. HCl"],["sodaC","II-1 · Sodalime on cold"],["sodaH","Sodalime on hot"],["naco3","II-2 · Action of Na₂CO₃"],["fecl3","II-3 · Action of FeCl₃"],["elem","II-4 · Element test"]];
const FORMWHY={gly:"الجلسرين سايل تقيل (viscous).",eta:"سايل خفيف (mobile).",ace:"سايل خفيف (mobile).",frm:"سايل خفيف (mobile).",cit:"بلورات على شكل منشور (prisms).",ani:"بودرة خشنة أو بلورات صغيرة، ولونه مخضر.",sal:"بلورات على شكل رقايق (plates).",ben:"بودرة خشنة (coarse).",oxa:"بلورات على شكل إبر (needles).",glu:"بودرة خشنة (coarse).",sta:"بودرة ناعمة جدًا (fine).",sac:"بودرة ناعمة (fine).",pht:"بلورات صغيرة جدًا (microcrystalline)."};
function lineOptions(s,t){
 if(t==="form"){const right=SAMPLES[s].form,others=[...new Set(ORDER.map(x=>SAMPLES[x].form))].filter(f=>f!==right&&(SAMPLES[s].grp==="L")===(f.startsWith("Liquid")));return shuffle([right,...shuffle(others).slice(0,2)]).map(w=>({w:"Condition: "+w,ok:w===right,why:FORMWHY[s],ar:false}))}
 if(t==="col"){const right=SAMPLES[s].col,pool=["White","Colorless","Pale green (white-green)"].filter(c=>c!==right);return shuffle([right,...pool]).map(w=>({w:"Colour: "+w,ok:w===right,why:s==="ani"?"الأنيلين سلفات هو الوحيد اللي لونه مخضر.":SAMPLES[s].grp==="L"?"كل السوايل شفافة (Colorless).":"كل الصلب أبيض، ما عدا الأنيلين سلفات.",ar:false}))}
 const right=R[s][t];const others=[...new Set(ORDER.map(x=>R[x][t]))].filter(k=>k!==right&&OUT[k].w!==OUT[right].w);
 let opts=[right,...shuffle(others).slice(0,2)].map(k=>({w:OUT[k].w,ok:k===right,why:OUT[right].why,ar:OUT[k].w.startsWith("(")}));
 const rw=OUT[right].w;if(rw.includes(" · Comment: ")&&Math.random()<.5){opts[opts.length-1]={w:rw.split(" · Comment: ")[0]+" · Comment: It may be "+SAMPLES[s].n,ok:false,ar:false,trap:1,why:OUT[right].why}}
 return shuffle(opts)}
const TRAPWHY="<b>فخ مشهور:</b> الـ Comment بيوصف اللي التجربة دي لوحدها بتقوله، مش اسم السامبل. اسم السامبل مكانه بين القوسين في أول الورقة.";
function startReport(){closeModal();RP.s=MY.s;RP.i=0;RP.ok=0;RP.miss=[];const FULL=[["form","1 · Condition"],["col","2 · Colour"],...LINES.slice(1)];let ls;if(MY.lv&&MY.lv.n===3)ls=FULL;else{ls=LINES.filter(([t])=>MY.done.includes(t)&&t!=="look");if(ls.length>5)ls=ls.slice(-5);ls=[["form","1 · Condition"],...ls]}RP.full=ls.length===FULL.length;RP.lines=ls.map(([t,l])=>({t,l,opts:lineOptions(RP.s,t)}));go("report");drawReport()}
function drawReport(){const L=RP.lines[RP.i];if(!L)return finishReport();
 $("#rBody").innerHTML=`<div class="qhead"><div><span class="lab">Report sheet</span><h2>${E(SAMPLES[RP.s].n)}</h2></div><span class="pill">سطر ${RP.i+1} من ${RP.lines.length}</span></div><div class="bar"><i style="width:${RP.i/RP.lines.length*100}%"></i></div>
 <div class="rq"><div class="rl">${L.l}</div><div class="rh">${RP.full&&RP.i===0?"مستوى الامتحان: هتكتب الورقة كاملة، كل السطور، زي المعمل بالظبط. ":""}اختار الجملة اللي هتكتبها في السطر ده. ولو السطر بيتساب فاضي، اختار ده.</div>${L.opts.map((o,j)=>`<button class="opt ${o.ar?"ar":""}" data-j="${j}">${o.w}</button>`).join("")}</div><div id="rFb"></div>`;
 $$("#rBody .opt").forEach(b=>b.onclick=()=>{if($("#rBody .opt.ok"))return;const o=L.opts[+b.dataset.j];$$("#rBody .opt").forEach((x,j)=>{if(L.opts[j].ok)x.classList.add("ok")});if(!o.ok){b.classList.add("no");SND.bad();RP.miss.push(L.t);STORE.d.miss=STORE.d.miss||{};STORE.d.miss[L.t]=(STORE.d.miss[L.t]||0)+1;STORE.save()}else{RP.ok++;SND.click()}
  $("#rFb").innerHTML=`<div class="why fb ${o.ok?"g":"r"}">${I(o.ok?"check":"x")}<span>${o.trap?TRAPWHY+"<br>":""}${L.opts.find(x=>x.ok).why}</span></div><button class="btn pri" id="rNext">${RP.i+1<RP.lines.length?"السطر اللي بعده":"خلّص الريبورت"} ${I("arrow")}</button>`;$("#rNext").onclick=()=>{RP.i++;drawReport()}})}
function finishReport(){const pct=Math.round(RP.ok/RP.lines.length*100),s=RP.s,n=MY.score?MY.score.n:0,par=MY.score?MY.score.par:0;
 const stars=(pct>=50?1:0)+(pct>=80?1:0)+((pct>=50&&MY.score&&n<=par+1&&MY.wrong===0)?1:0);
 if(pct>=80)STORE.d.mastered[s]=1;STORE.d.solved++;STORE.d.best[s]=Math.min(STORE.d.best[s]||99,n||99);
 let nextLbl="سامبل مجهول جديد",fin=false;
 if(MY.ci!==null){const C=camp();C.res[MY.ci]={s,n,par,pct,stars,wrong:MY.wrong};C.i=MY.ci+1;fin=C.i>=13;nextLbl=fin?"شوف نتيجة الرحلة":`المجهول التالي: حالة ${C.i+1} من 13`}
 STORE.save();SND.win();
 $("#rBody").innerHTML=`<div class="mhead"><div class="stars">${[0,1,2].map(i=>`<span class="${i<stars?"on":""}">★</span>`).join("")}</div><span class="lab">Report ${pct}%</span><h2>${E(SAMPLES[s].n)}</h2>
 <p class="muted">${pct>=80?"ممتاز. السامبل ده اتسجّل إنك أتقنته.":"راجع السطور اللي تحت، وهتقابله تاني."}</p></div>
 ${MY.ci!==null?campStrip():""}
 <div class="row" style="justify-content:center"><button class="btn pri big" id="goNext">${nextLbl} ${I("arrow")}</button></div>
 ${RP.miss.length?`<div class="keyl" style="margin-top:16px"><b>راجع السطور دي:</b> ${RP.miss.map(t=>t==="form"?"Condition":t==="col"?"Colour":T(t).en).join(" · ")}</div>`:""}
 <details class="full"><summary>الريبورت الكامل للسامبل ده</summary>${sheetHTML(s)}</details>`;
 $("#goNext").onclick=()=>fin?campDone():startMystery()}
function campDone(){const C=camp();go("report");const tot=C.res.reduce((x,r)=>x+(r?r.stars:0),0),avg=Math.round(C.res.reduce((x,r)=>x+(r?r.pct:0),0)/13);SND.win();
 $("#rBody").innerHTML=`<div class="mhead"><div class="ring" style="--c:#f2c94c">${I("target")}</div><span class="lab">Journey complete</span><h2>خلّصت الـ 13 مجهول</h2><p class="muted">متوسط الريبورت <b>${avg}%</b> · مجموع النجوم <b>${tot}</b> من 39</p></div>
 <div class="jt">${C.res.map((r,i)=>r?`<div class="jr"><span class="dot" style="--c:${CAP[r.s]}"></span><span class="en">${SAMPLES[r.s].n}</span><span class="dim">${r.n} تجربة · أقل ${r.par}</span><span class="st">${"★".repeat(r.stars)}<i>${"★".repeat(3-r.stars)}</i></span></div>`:"").join("")}</div>
 <div class="row" style="justify-content:center"><button class="btn pri" onclick="cert()">شهادة جاهز للامتحان</button><button class="btn" id="again">ابدأ رحلة جديدة</button></div>`;
 $("#again").onclick=()=>{STORE.d.camp=null;STORE.save();startMystery()}}
/* ================= REPORT SHEET ================= */
function sheetHTML(s){const g=t=>OUT[R[s][t]];const v=t=>{const o=g(t);return o.w.startsWith("(")?"":o.w};
 const row=(l,val,cm)=>`<div class="fr"><span class="fl">${l}</span><span class="fv">${val||'<span class="bl">……………………</span>'}</span>${cm?`<span class="cm">Comment: ${cm}</span>`:""}</div>`;
 const sp=t=>{const w=v(t);if(!w)return ["",""];const m=w.split(" · Comment: ");return [m[0].replace(/^[^:]+:\s*/,""),m[1]||""]};
 const S=SAMPLES[s];const [lit,litc]=sp("litmus"),[cu,cuc]=sp("cuso4"),[sc,scc]=sp("sodaC"),[sh,shc]=sp("sodaH"),[na,nac]=sp("naco3"),[fe,fec]=sp("fecl3");
 const alk=R[s].alk;let naoh="",naco="",hcl="",inc="";
 if(alk==="insolAll"){naoh="Insoluble";hcl="Insoluble";inc="It may be neutral compound"}if(alk==="immAll"){naoh="Immiscible";hcl="Immiscible";inc="It may be neutral compound"}if(alk==="acidSol"){naoh="Soluble";naco="Soluble"}
 const liq=R[s].sodaC==="naLiq";
 return `<div class="sheet"><h4>General Scheme for Organic Compound</h4><div class="nm">( ${S.n} )</div><div class="sc">I- Physical Characters</div>
 ${row("1- Condition:",S.form)}${row("2- Colour:",S.col)}${row("3- Odor:",g("smell").w.replace("Odor: ",""))}<div class="fr"><span class="fl">4- Solubility / Miscibility</span></div>
 ${row("a- H₂O:",g("water").w.replace("H₂O: ",""))}${row("Litmus paper:",lit,litc)}${row("Anhydrous CuSO₄:",cu,cuc)}${row("b- 10% NaOH:",naoh,alk==="acidSol"?"It may be acidic compound":"")}${row("Na₂CO₃:",naco,alk==="acidSol"?"It may be strong acidic compound":"")}${row("d- Dil. HCl:",hcl,inc)}
 <div class="sc">II- General Reactions</div>
 ${row("1- Sodalime on cold:",liq?"Not applied":sc,liq?"":scc)}${row("Sodalime on hot:",liq?"Not applied":sh,liq?"":shc)}${row("2- Action of Na₂CO₃:",na,nac)}${row("3- Action of FeCl₃:",fe,fec)}${row("4- Element test:",g("elem").w.replace("Element test: ",""))}</div>`}
/* ================= MODE 2: FREE BENCH ================= */
const FB={s:"gly",done:[],last:null,anim:false};
function openFree(){go("free");drawFreePick()}
function drawFreePick(){$("#fPick").innerHTML=ORDER.map(s=>`<button class="${FB.s===s?"on":""}" data-s="${s}" style="--c:${CAP[s]}"><i></i>${SAMPLES[s].n}</button>`).join("");$$("#fPick button").forEach(b=>b.onclick=()=>{FB.s=b.dataset.s;FB.done=[];FB.last=null;drawFreePick()});drawFree()}
function drawFree(){const s=FB.s;$("#fTitle").innerHTML=`<span class="dot" style="--c:${CAP[s]}"></span>${E(SAMPLES[s].n)}<span class="muted">${SAMPLES[s].ar} · ${GROUPS[SAMPLES[s].grp]}</span>`;
 $("#fStage").innerHTML=FB.last?resultHTML(s,FB.last,FB.anim):`<div class="stage"><div class="sceneBox">${VIS.render(OUT[R[s].look].v)}</div><div class="obs"><span class="lab">Free bench</span><div class="see">اختار أي أداة من الرف</div><div class="why">${I("brain")}<span>هنا مفيش عدّاد ولا ضغط. كل أداة هتشوف نتيجتها، وتعرف بتكتب إيه وليه، والريبورت بيتملا قدامك.</span></div></div></div>`;FB.anim=false;
 $("#fShelf").innerHTML=shelfHTML(FB.done,null);$("#fHow").innerHTML=FB.last?`<span class="hh">${I("hand")} اتعملت إزاي</span>${T(FB.last).how}`:"";
 $$("#fShelf .tool").forEach(b=>b.onclick=()=>{const t=b.dataset.t;if(!Engine.ok(t,FB.done)&&!FB.done.includes(t)){toast(NEEDWHY[t],"warn");SND.bad();return}if(FB.busy)return;const go2=()=>{FB.busy=false;if(!FB.done.includes(t)){FB.done.push(t);FB.anim=true}FB.last=t;OUT[R[s][t]].v.type==="bubbles"?SND.bub():SND.glass();drawFree();if(window.innerWidth<900)$("#fStage").scrollIntoView({behavior:"smooth",block:"start"})};if(FB.done.includes(t)){go2();return}FB.busy=true;SND.click();fly(b,$("#fStage"),go2)});
 $("#fKey").innerHTML=`<b>تعرفه من:</b> ${KEY[s]}`;$("#fSheet").innerHTML=sheetHTML(s);}
/* ================= WEAK SPOTS ================= */
const LNAME=t=>t==="form"?"Condition":t==="col"?"Colour":(T(t)||{en:t}).en;
function weakList(){const m=STORE.d.miss||{};return Object.entries(m).filter(([,n])=>n>0).sort((x,y)=>y[1]-x[1]).slice(0,4)}
function renderWeak(){const el=$("#weak");if(!el)return;const w=weakList();
 el.innerHTML=w.length?`<div class="wk"><div><h3>أكتر حاجات بتغلط فيها</h3><p class="muted small">اللعبة بتسجّل غلطاتك، والجولة السريعة بتركّز عليها.</p></div><div class="wkc">${w.map(([t,n])=>`<span class="pill"><b>${n}×</b> ${LNAME(t)}</span>`).join("")}</div><button class="btn soft" onclick="startQuick(1)">${I("bolt")} جولة على غلطاتي</button></div>`:""}
/* ================= MODE 3: QUICK ================= */
const QK={};
function makeQ(depth=0){const F=QK.focus;
 const kinds=F?[...(F.some(t=>TESTS.some(x=>x.id===t))?["which","write","result"]:[]),...(F.includes("form")?["form"]:[]),...(F.includes("col")?["col"]:[])]:["which","write","result","form"];
 const ty=kinds[Math.floor(Math.random()*kinds.length)]||"result";
 if(ty==="form"||ty==="col"){const pool=ty==="form"?ORDER.filter(x=>SAMPLES[x].grp!=="L"):ORDER;const s=pool[Math.floor(Math.random()*pool.length)];const opts=lineOptions(s,ty);
  return {vis:OUT[R[s].look].v,q:`السامبل ${E(SAMPLES[s].n)}: هتكتب إيه في سطر <b>${ty==="form"?"Condition":"Colour"}</b>؟`,opts:opts.map(o=>({h:o.w,ok:o.ok,en:1})),why:opts.find(o=>o.ok).why}}
 const valid=[];ORDER.forEach(s=>TESTS.forEach(t=>{if(F&&!F.includes(t.id))return;const k=R[s][t.id];if(!OUT[k].na&&!(t.id==="smell"&&k==="odorless"))valid.push([s,t.id])}));
 for(let tries=0;tries<120&&valid.length;tries++){const [s,t]=valid[Math.floor(Math.random()*valid.length)];const k=R[s][t];const T2=ty==="which"&&tries>40?"result":ty;
  if(T2==="which"){const same=ORDER.filter(x=>R[x][t]===k),diff=ORDER.filter(x=>R[x][t]!==k);if(same.length>2||diff.length<3)continue;const right=same[Math.floor(Math.random()*same.length)];const opts=shuffle([right,...shuffle(diff).slice(0,3)]);
   return {vis:OUT[k].v,t,q:`عملت <b>${T(t).t}</b> وشفت: «${OUT[k].see}». مين من دول ممكن يكون السامبل؟`,opts:opts.map(x=>({h:E(SAMPLES[x].n),ok:x===right,en:1})),why:`${E(SAMPLES[right].n)}: ${KEY[right]}`}}
  const others=[...new Set(ORDER.map(x=>R[x][t]))].filter(x=>x!==k&&OUT[x].w!==OUT[k].w&&(T2==="result"||!OUT[x].na));if(others.length<1)continue;const opts=shuffle([k,...shuffle(others).slice(0,3)]);
  if(T2==="write")return {vis:OUT[k].v,t,q:`في <b>${T(t).t}</b> شفت: «${OUT[k].see}». هتكتب إيه في الورقة؟`,opts:opts.map(x=>({h:OUT[x].w,ok:x===k,en:1})),why:OUT[k].why};
  return {vis:null,q:`السامبل ${E(SAMPLES[s].n)}: إيه اللي هتشوفه في <b>${T(t).t}</b>؟`,opts:opts.map(x=>({h:OUT[x].see,ok:x===k})),why:OUT[k].why}}
 if(depth<1){const f=QK.focus;QK.focus=null;const q=makeQ(depth+1);QK.focus=f;return q}
 return {vis:null,q:`Glycerol: إيه حالته؟`,opts:[{h:"سايل تقيل (viscous)",ok:true},{h:"سايل خفيف (mobile)",ok:false}],why:OUT.liqVisc.why}}
function startQuick(focus){QK.focus=focus?weakList().map(x=>x[0]).filter(t=>t==='form'||t==='col'||TESTS.some(T0=>T0.id===t)):null;if(QK.focus&&!QK.focus.length)QK.focus=null;QK.i=0;QK.ok=0;QK.n=10;QK.q=makeQ();go("quick");drawQuick()}
window.askReset=()=>askReset();
function drawQuick(){if(QK.i>=QK.n){const p=QK.ok;STORE.d.quick=Math.max(STORE.d.quick||0,p);STORE.save();SND.win();const st=p>=9?3:p>=7?2:p>=5?1:0;
  $("#qBody").innerHTML=`<div class="mhead"><div class="stars">${[0,1,2].map(i=>`<span class="${i<st?"on":""}">★</span>`).join("")}</div><span class="lab">Drill complete</span><h2>${p} من ${QK.n}</h2><p class="muted">${p>=8?"انت فاهم الملاحظات كويس.":"راجع السامبلات في المعمل الحر، وارجع جرّب تاني."}</p><div class="row" style="justify-content:center"><button class="btn pri" onclick="startQuick()">${I("redo")} جولة تانية</button><button class="btn" onclick="go('home')">${I("home")} الرئيسية</button></div></div>`;return}
 const Q=QK.q;$("#qBody").innerHTML=`<div class="qhead"><div><span class="lab">${QK.focus?"Your weak spots":"Quick drill"}</span><h2>${QK.focus?"جولة على غلطاتك · ":""}سؤال ${QK.i+1}</h2></div><span class="pill">${QK.ok} صح</span></div><div class="bar"><i style="width:${QK.i/QK.n*100}%"></i></div>
 <div class="card">${Q.vis?`<div class="qvis">${VIS.render(Q.vis,{pour:!!DROPC[Q.t],drop:DROPC[Q.t]})}</div>`:""}<div class="qq">${Q.q}</div>${Q.opts.map((o,j)=>`<button class="opt ${o.en?"":"ar"}" data-j="${j}">${o.h}</button>`).join("")}<div id="qFb"></div></div>`;
 $$("#qBody .opt").forEach(b=>b.onclick=()=>{if($("#qBody .opt.ok"))return;const o=Q.opts[+b.dataset.j];$$("#qBody .opt").forEach((x,j)=>{if(Q.opts[j].ok)x.classList.add("ok")});if(o.ok){QK.ok++;SND.click()}else{b.classList.add("no");SND.bad()}
  $("#qFb").innerHTML=`<div class="why fb ${o.ok?"g":"r"}">${I(o.ok?"check":"x")}<span>${Q.why}</span></div><button class="btn pri" id="qN">التالي ${I("arrow")}</button>`;$("#qN").onclick=()=>{QK.i++;QK.q=makeQ();drawQuick()}})}
/* ================= ARCHIVE ================= */
function openRef(s="gly"){go("ref");$("#refPick").innerHTML=ORDER.map(x=>`<button class="${x===s?"on":""}" data-s="${x}" style="--c:${CAP[x]}"><i></i>${SAMPLES[x].n}</button>`).join("");$$("#refPick button").forEach(b=>b.onclick=()=>openRef(b.dataset.s));$("#refBody").innerHTML=`<div class="keyl"><b>${E(SAMPLES[s].n)} · ${SAMPLES[s].ar}:</b> ${KEY[s]}</div>${sheetHTML(s)}`}
/* ================= CERTIFICATE ================= */
function cert(){let nm="";try{nm=localStorage.getItem("organic-lab-name")||""}catch(e){}const n=Object.keys(STORE.d.mastered).length;
 modal(`<div class="cert"><div class="seal">${I("flask")}</div><span class="lab">Certificate of readiness</span><h2>جاهز لامتحان معمل العضوية</h2>
 <p>اتعرّف على الـ <b>13 سامبل</b> بالدليل، وكتب الريبورت بتاع كل واحد صح.</p>
 <input id="cName" class="cin" maxlength="40" placeholder="اكتب اسمك" value="${nm.replace(/[&<>"']/g,"")}">
 <div class="cfoot"><span>The Organic Lab</span><span>${new Date().toLocaleDateString("ar-EG")}</span></div></div>
 <div class="row" style="justify-content:center"><button class="btn pri" onclick="closeModal()">تمام</button></div>`);
 const ci=$("#cName");ci.oninput=()=>{try{localStorage.setItem("organic-lab-name",ci.value)}catch(e){}}}
/* ================= ONBOARDING ================= */
const TOUR=[
 {v:{type:"unknown"},h:"هتاخد سامبل مجهول",p:"زي الامتحان بالظبط: أنبوبة فيها واحد من الـ 13 سامبل، وانت مش عارف هو إيه."},
 {v:{type:"bubbles"},h:"اختار تجربة",p:"في الأول اللعبة بتقولك <b>التجربة الجاية</b> وبتتعمل إزاي، وانت تدوس <b>«اعمل التجربة»</b>. وكل ما المستوى يعلى، انت اللي بتختار التجربة."},
 {v:{type:"liquid",fill:"#7c3aed",glow:1},h:"شوف النتيجة، واقرا تكتب إيه",p:"النتيجة بتظهر على البنش، ومعاها <b>الجملة اللي بتتكتب في الورقة</b> بالإنجليزي زي الاسكيما، و<b>ليه</b> حصل كده."},
 {v:{type:"elem",e:[1,1,0]},h:"الاحتمالات بتتشطب لوحدها",p:"كل سامبل مش ماشي مع النتيجة بيتشطب. لما يفضل واحد، اللعبة بتسألك <b>«مين السامبل؟»</b>، وبعدها تكتب سطور الريبورت."}];
let tourI=0;
function tour(i=0){tourI=i;const s=TOUR[i];modal(`<div class="tour"><div class="tv">${VIS.render(s.v)}</div><div class="tdots">${TOUR.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("")}</div><span class="lab">خطوة ${i+1} من ${TOUR.length}</span><h2>${s.h}</h2><p>${s.p}</p>
 <div class="row" style="justify-content:space-between"><button class="btn ghost" onclick="endTour()">تخطي</button><button class="btn pri" onclick="${i<TOUR.length-1?`tour(${i+1})`:"endTour(1)"}">${i<TOUR.length-1?"التالي":"يلا نبدأ"} ${I("arrow")}</button></div></div>`)}
function endTour(start){try{localStorage.setItem("organic-lab-tour","1")}catch(e){}closeModal();if(start)startMystery()}
/* ================= BOOT ================= */
window.cert=()=>cert();
function setSnd(){$("#snd").innerHTML=I(SND.on?"sOn":"sOff");$("#snd").setAttribute("aria-label",SND.on?"إيقاف الصوت":"تشغيل الصوت")}
function boot(){STORE.load();try{SND.on=localStorage.getItem("organic-lab-snd")==="1"}catch(e){}
 MY.code="#"+Math.floor(100+Math.random()*900);setSnd();
 $("#snd").onclick=()=>{SND.on=!SND.on;setSnd();try{localStorage.setItem("organic-lab-snd",SND.on?"1":"0")}catch(e){}SND.click()};
 $$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",I(e.dataset.ic)));
 $$(".nav button").forEach(b=>b.onclick=()=>{const g=b.dataset.go;g==="mystery"?startMystery():g==="free"?openFree():g==="quick"?startQuick():g==="ref"?openRef():go(g)});
 $("#ov").onclick=e=>{if(e.target.id==="ov")closeModal()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
 renderHome();
 $("#helpBtn").onclick=()=>tour(0);
 let seen=null;try{seen=localStorage.getItem("organic-lab-tour")}catch(e){}if(!seen)setTimeout(()=>tour(0),500)}
boot();
