/* ================= ICONS (single-stroke line set) ================= */
const IC={
 look:'<circle cx="12" cy="12" r="3.2"/><path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12z"/>',
 smell:'<path d="M6 20c0-3 2-3.5 2-6s-2-3-2-6"/><path d="M12 20c0-3 2-3.5 2-6s-2-3-2-6"/><path d="M18 20c0-3 2-3.5 2-6s-2-3-2-6"/>',
 water:'<path d="M12 3.5s6 6.6 6 10.6a6 6 0 0 1-12 0c0-4 6-10.6 6-10.6z"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.8 2.8"/>',
 litmus:'<rect x="8" y="3" width="8" height="18" rx="1.5"/><path d="M8 13h8"/><path d="M10 6v4"/>',
 cuso4:'<path d="M3 15h18"/><path d="M5 15l1.5 4.5h11L19 15"/><path d="M8 12l2-5 2 3 2-4 2 6"/>',
 alk:'<path d="M5 4v12a2.5 2.5 0 0 0 5 0V4"/><path d="M14 4v12a2.5 2.5 0 0 0 5 0V4"/><path d="M4 4h7M13 4h7"/><path d="M5 11h5M14 13h5"/>',
 sodaC:'<path d="M4 14h16l-2 6H6z"/><path d="M14 4l-3 10"/><circle cx="15" cy="3.5" r="1.2"/>',
 sodaH:'<path d="M12 21c-3.5 0-6-2.4-6-5.6C6 12 9 10.5 9 7c2.2 1.3 3.4 3 3.6 5 .9-1 1.4-2.3 1.4-3.8 2.7 2 4 4.6 4 7.2 0 3.2-2.5 5.6-6 5.6z"/>',
 naco3:'<circle cx="8" cy="16" r="2.5"/><circle cx="15" cy="11" r="3.2"/><circle cx="10" cy="6" r="1.8"/><circle cx="17.5" cy="18" r="1.4"/>',
 fecl3:'<path d="M9 3h6"/><path d="M10 3v5l-4.5 9.5A2.2 2.2 0 0 0 7.5 21h9a2.2 2.2 0 0 0 2-3.5L14 8V3"/><path d="M7 15h10"/>',
 elem:'<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
 hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
 redo:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
 home:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/>',
 sOn:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
 sOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
 lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
 check:'<path d="M5 12.5l4.2 4.2L19 7"/>',
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
 brain:'<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.3A3 3 0 0 0 8 17.5 2.5 2.5 0 0 0 12 19V5.5a2 2 0 0 0-3-1z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.3 3 3 0 0 1-3.5 4.7A2.5 2.5 0 0 1 12 19"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7s-5-1.5-6.5-4L3 13a1.5 1.5 0 0 1 2.5-1.6L8 14"/>',
 board:'<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M8 4v16M3.5 9.5h17M3.5 15h17"/>',
 flask:'<path d="M9 3h6"/><path d="M10 3v6L5 18.5A1.8 1.8 0 0 0 6.6 21h10.8a1.8 1.8 0 0 0 1.6-2.5L14 9V3"/>',
 bolt:'<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
 doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 arrow:'<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 tube:'<path d="M9 3h6M10 3v14a2 2 0 0 0 4 0V3"/><path d="M10 11h4"/>'};
const I=(k,c="")=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||""}</svg>`;

/* ================= SCENE RENDERER =================
   Visual approximation of what the observer sees; colours follow the scheme's words. */
const VIS={n:0,
 uid(){return "v"+(++this.n)},
 shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));return "#"+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)},
 defs(u){return `<defs>
  <linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".18" stop-color="#fff" stop-opacity=".06"/><stop offset=".7" stop-color="#fff" stop-opacity=".03"/><stop offset=".9" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
  <radialGradient id="${u}l" cx=".5" cy=".18" r=".75"><stop offset="0" stop-color="#fff4dc" stop-opacity=".16"/><stop offset=".5" stop-color="#9fc4ff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2326"/><stop offset="1" stop-color="#101618"/></linearGradient>
  <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3236"/><stop offset="1" stop-color="#161c1f"/></linearGradient>
  <pattern id="${u}t" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#fff" stroke-opacity=".035"/></pattern>
  <filter id="${u}s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <clipPath id="${u}c"><path d="M-17 -98 V70 a17 17 0 0 0 34 0 V-98 Z"/></clipPath></defs>`},
 /* glass tube centred at (0,0) local; inner = svg drawn in local coords: x -17..17, y -98..87 */
 tube(u,inner,x=160,y=118,sc=1.15,glow){return `<g transform="translate(${x} ${y}) scale(${sc})">
  ${glow?`<ellipse cx="0" cy="40" rx="30" ry="60" fill="${glow}" opacity=".35" filter="url(#${u}s)"/>`:""}
  <g clip-path="url(#${u}c)">${inner}</g>
  <path d="M-17 -98 V70 a17 17 0 0 0 34 0 V-98" fill="url(#${u}g)" stroke="#c9d6ea" stroke-opacity=".7" stroke-width="1.3"/>
  <path d="M-21 -100 h42" stroke="#dbe5f3" stroke-opacity=".8" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M-11 -88 V64" stroke="#fff" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M11 -80 V40" stroke="#fff" stroke-opacity=".12" stroke-width="1.2" stroke-linecap="round"/></g>`},
 liquid(u,col,top=-10,op=.92){const id=this.uid();return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${this.shade(col,.25)}"/><stop offset="1" stop-color="${this.shade(col,-.25)}"/></linearGradient></defs>
  <rect class="pour" x="-20" y="${top}" width="40" height="${100-top}" fill="url(#${id})" opacity="${op}"/><ellipse class="pour" cx="0" cy="${top}" rx="17" ry="2.6" fill="${this.shade(col,.45)}" opacity="${op}"/>`},
 grains(col,n=40,y0=74,spread=16,r=2.2,stroke="#94a3b8"){let g="";for(let i=0;i<n;i++){const x=-14+((i*37)%28),y=y0+((i*13)%spread)-((i%5)*1.2);g+=`<circle cx="${x}" cy="${y}" r="${r+(i%3)*.5}" fill="${col}" stroke="${stroke}" stroke-opacity=".35" stroke-width=".5"/>`}return g},
 rack(u){return `<rect x="84" y="176" width="152" height="8" rx="2" fill="#5a4636"/><rect x="84" y="176" width="152" height="2" fill="#8a6c52"/><rect x="92" y="184" width="5" height="27" fill="#3b2e24"/><rect x="223" y="184" width="5" height="27" fill="#3b2e24"/><rect x="84" y="140" width="152" height="5" rx="2" fill="#5a4636" opacity=".9"/>`},
 scene(u,body){return `<svg viewBox="0 0 320 250" class="scene" role="img" aria-hidden="true">${this.defs(u)}
  <rect width="320" height="250" fill="url(#${u}b)"/><rect width="320" height="214" fill="url(#${u}t)"/><rect width="320" height="250" fill="url(#${u}l)"/>
  <rect y="210" width="320" height="40" fill="url(#${u}w)"/><path d="M0 210.5 H320" stroke="#fff" stroke-opacity=".09"/>
  <ellipse cx="160" cy="214" rx="78" ry="5" fill="#000" opacity=".5"/>${body}</svg>`},
 drop(col){return `<g class="dropper"><path d="M148 -6 h24 v26 l-6 10 h-12 l-6 -10z" fill="#d7e0ee" opacity=".85"/><rect x="152" y="-30" width="16" height="26" rx="5" fill="#334155"/><circle class="drip" cx="160" cy="36" r="3.6" fill="${col}"/></g>`},
 label(x,y,t,c="#e2e8f0"){return `<g><rect x="${x-46}" y="${y-13}" width="92" height="24" rx="12" fill="#151d21" stroke="#3a4a52"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${c}" font-family="Inter,system-ui">${t}</text></g>`},
 render(v,opt={}){const u=this.uid();const t=v.type;let b="";
  const dc=opt.drop||"#e2e8f0";
  if(t==="liquid"){let inner=this.liquid(u,v.fill,-10,v.op||.9);
   if(opt.pour&&v.glow){const cid=this.uid();inner=`${this.liquid(u,"#f3e3b0",-10,.32)}<defs><clipPath id="${cid}"><circle cx="0" cy="-8" r="0"><animate attributeName="r" begin="0.75s" dur="1.5s" values="0;30;140" keyTimes="0;.35;1" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1;.3 .6 .3 1"/></circle></clipPath></defs><g clip-path="url(#${cid})">${this.liquid(u,v.fill,-10,v.op||.9).replace(/class="pour"/g,"")}</g>`+[0,1,2].map(k=>`<path d="M${-6+k*5} -6 q${8-k*6} 18 ${-2+k*3} 34 t${4-k*4} 30" fill="none" stroke="${this.shade(v.fill,.35)}" stroke-width="${2.4-k*.6}" stroke-linecap="round" opacity="0" stroke-dasharray="90" stroke-dashoffset="90"><animate attributeName="opacity" begin="${.75+k*.1}s" dur="1.6s" values="0;.9;0" fill="freeze"/><animate attributeName="stroke-dashoffset" begin="${.75+k*.1}s" dur="1.2s" values="90;0" fill="freeze"/></path>`).join("")}
   if(v.visc)inner=`<g class="slosh">${inner}</g>`;
   b=(opt.pour?this.drop(dc):"")+this.tube(u,inner,160,122,1.0,v.glow?v.fill:null);
   if(v.bath)b=`<g><rect x="96" y="128" width="128" height="80" rx="10" fill="#0f2a44" stroke="#38bdf8" stroke-opacity=".45"/><path d="M104 146 q8-5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#7dd3fc" stroke-opacity=".5"/><text x="160" y="232" text-anchor="middle" font-size="10" fill="#7dd3fc" font-family="Inter" letter-spacing="1.5">WATER BATH</text></g>`+b+this.steam();}
  else if(t==="solid"){b=this.tube(u,`<g class="settle">${this.grains(v.fill,46,72,18,2.3)}</g>`,160,122,1.0)}
  else if(t==="cloudy"){b=(opt.pour?this.drop("#e0f2fe"):"")+this.tube(u,this.liquid(u,"#c7d2e0",-10,.55)+`<g class="settle">${this.grains("#f1f5f9",30,76,14,2)}</g>`,160,122,1.0)}
  else if(t==="layers"){b=(opt.pour?this.drop("#e0f2fe"):"")+this.tube(u,this.liquid(u,"#7cc4ef",22,.75)+`<rect class="pour" x="-20" y="-12" width="40" height="34" fill="#fde68a" opacity=".42"/><path d="M-17 22 H17" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 2"/>`,160,122,1.0)+`<path d="M182 112 h26" stroke="#64708a"/><text x="212" y="116" font-size="11" fill="#fde68a" font-family="Inter">sample</text><path d="M182 152 h26" stroke="#64708a"/><text x="212" y="156" font-size="11" fill="#7dd3fc" font-family="Inter">water</text>`}
  else if(t==="bubbles"){let bb="";for(let i=0;i<18;i++)bb+=`<circle class="bub" style="animation-delay:${(i*.12).toFixed(2)}s" cx="${-12+(i*17)%24}" cy="${80-(i*5)%16}" r="${1.4+(i%3)*.7}" fill="none" stroke="#f0f9ff" stroke-width=".9"/>`;const burst=[-9,-2,5,11].map((x,k)=>`<circle cx="${x}" cy="-10" r="0" fill="none" stroke="#f0f9ff" stroke-width=".8"><animate attributeName="r" begin="${(k*.37).toFixed(2)}s" dur=".9s" values="0;3.6" repeatCount="indefinite"/><animate attributeName="opacity" begin="${(k*.37).toFixed(2)}s" dur=".9s" values="1;0" repeatCount="indefinite"/></circle>`).join("");
   const surf=`<path d="M-18 -10 q4.5 -2.5 9 0 t9 0 t9 0 t9 0" fill="none" stroke="#e8f4ff" stroke-opacity=".6" stroke-width="1"><animate attributeName="d" dur=".7s" repeatCount="indefinite" values="M-18 -10 q4.5 -2.5 9 0 t9 0 t9 0 t9 0;M-18 -10 q4.5 2.5 9 0 t9 0 t9 0 t9 0;M-18 -10 q4.5 -2.5 9 0 t9 0 t9 0 t9 0"/></path>`;
   b=(opt.pour?this.drop("#f1f5f9"):"")+this.tube(u,this.liquid(u,"#a9c4dc",-10,.3)+bb+burst+surf,160,122,1.0)}
  else if(t==="ppt"){const cl=opt.pour?`<g opacity="0">${Array.from({length:26},(_,i)=>`<circle cx="${-13+(i*41)%26}" cy="${-4+(i*29)%46}" r="${2.4+(i%3)}" fill="${v.ppt}"/>`).join("")}<animate attributeName="opacity" begin=".8s" dur="1.6s" values="0;.9;0" fill="freeze"/></g>`:"";b=(opt.pour?this.drop("#f59e0b"):"")+this.tube(u,this.liquid(u,v.fill,-10,.8)+cl+`<g class="${opt.pour?"settle2":"settle"}">${this.grains(v.ppt,44,72,16,2.3,"#8a6a45")}</g>`,160,122,1.0)}
  else if(t==="litmus"){b=`<g transform="translate(160 40)"><rect x="-22" y="0" width="44" height="150" rx="4" fill="#2563eb"/><rect class="stain" x="-22" y="70" width="44" height="80" rx="4" fill="${v.to}"/><rect x="-22" y="0" width="44" height="150" rx="4" fill="none" stroke="#dbe5f3" stroke-opacity=".35"/></g><g class="rod"><path d="M210 0 L168 120" stroke="#dbe5f3" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="120" r="4.5" fill="#bae6fd" opacity=".8"/></g><text x="160" y="232" text-anchor="middle" font-size="10" fill="#9aa7bd" font-family="Inter" letter-spacing="1.5">BLUE LITMUS</text>`}
  else if(t==="powder"){const g1=this.grains(v.from,50,72,18,2.4,"#94a3b8"),g2=this.grains(v.to,50,72,18,2.4,"#0369a1");b=(opt.pour?this.drop("#e0f2fe"):"")+this.tube(u,`${g1}<g class="stain">${g2}</g>`,160,122,1.0)+`<text x="160" y="232" text-anchor="middle" font-size="10" fill="#9aa7bd" font-family="Inter" letter-spacing="1.5">ANHYDROUS CuSO₄</text>`}
  else if(t==="vapor"){let w="";for(let i=0;i<3;i++)w+=`<ellipse class="vap" style="animation-delay:${i*.85}s" cx="${150+i*10}" cy="${v.hot?14:22}" rx="13" ry="7" fill="#dbe5f3" opacity=".45"/>`;
   b=this.tube(u,`${this.grains("#e2e8f0",40,74,14,2.1)}`,160,v.hot?104:122,v.hot?.9:1.0)+w+(v.hot?this.flame():"")+(v.lbl?this.label(250,40,v.lbl,v.lbl==="—"?"#64708a":"#fde68a"):"")}
  else if(t==="three"){const L=["NaOH","Na₂CO₃","HCl"];L.forEach((l,i)=>{const ok=v.res[i];const inner=ok?this.liquid(u,"#cfe8fb",-6,.55):this.liquid(u,"#c7d2e0",-6,.5)+this.grains("#f8fafc",22,74,12,1.9);b+=this.tube(u,inner,90+i*70,128,.85)+`<text x="${90+i*70}" y="20" text-anchor="middle" font-size="11" fill="#9aa7bd" font-family="Inter">${l}</text><g transform="translate(${90+i*70} 236)">${ok?'<path d="M-6 0 l4 4 8-9" stroke="#34d399" stroke-width="2.2" fill="none" stroke-linecap="round"/>':'<path d="M-5 -5 l10 10 M5 -5 l-10 10" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/>'}</g>`})}
  else if(t==="elem"){["N","S","X"].forEach((l,i)=>{const ok=v.e[i];b+=`<g transform="translate(${90+i*70} 116)"><circle r="30" fill="${ok?"#0c2a24":"#2a1218"}" stroke="${ok?"#34d399":"#f87171"}" stroke-width="1.6"/><circle r="38" fill="none" stroke="${ok?"#34d399":"#f87171"}" stroke-opacity=".18"/><text y="7" text-anchor="middle" font-size="22" font-weight="700" fill="#f3efe6" font-family="Inter">${l}</text><text y="62" text-anchor="middle" font-size="11" fill="${ok?"#34d399":"#f87171"}" font-family="Inter" letter-spacing="1.5">${ok?"PRESENT":"ABSENT"}</text></g>`})}
  else if(t==="na"){b=`<g transform="translate(160 112)" opacity=".75"><circle r="44" fill="none" stroke="#3a4a6b" stroke-width="1.6" stroke-dasharray="5 6"/><path d="M-26 26 L26 -26" stroke="#3a4a6b" stroke-width="1.6"/></g><text x="160" y="190" text-anchor="middle" font-size="10" fill="#64708a" font-family="Inter" letter-spacing="1.5">NOT PART OF THIS REPORT</text>`}
  else if(t==="unknown"){b=this.tube(u,`<g class="slosh">${this.liquid(u,"#334155",30,.35)}</g>`,160,122,1.0,"#22d3ee")+`<text x="160" y="118" text-anchor="middle" font-size="26" font-weight="700" fill="#22d3ee" font-family="Inter" opacity=".9">?</text>`}
  return this.scene(u,(t==="vapor"&&v.hot?`<path d="M40 30 H140" stroke="#475569" stroke-width="4" stroke-linecap="round"/><rect x="132" y="22" width="16" height="16" rx="3" fill="#334155"/><path d="M40 20 V214" stroke="#334155" stroke-width="5"/>`:this.rack(u))+b)},
 flame(){return `<g transform="translate(160 214)"><rect x="-16" y="0" width="32" height="10" rx="2" fill="#475569"/><path class="flame" d="M-8 0 q-5-14 8-30 q13 16 8 30z" fill="#3b82f6" opacity=".85"/><path class="flame" d="M-4 0 q-3-8 4-17 q7 9 4 17z" fill="#93c5fd"/></g>`},
 steam(){let s="";for(let i=0;i<3;i++)s+=`<path class="vap" style="animation-delay:${i*.7}s" d="M${120+i*40} 126 q-6-10 0-18 q6-8 0-16" fill="none" stroke="#bae6fd" stroke-opacity=".5"/>`;return s}};
