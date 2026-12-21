
(function(){
"use strict";
const ART=document.getElementById("bn-atelier"),OV=document.getElementById("bn-adapt");if(!ART||!OV)return;
document.body.appendChild(OV);
const $=id=>document.getElementById(id);
const RANGS=[["I","Uelnamon","Votre Uelnamon, ou Sire","I"],["II","Haut Caltu-Vellauni","Votre Haut Caltu-Vellauni","II"],["III","Caltu-Vellauni","Votre Caltu-Vellauni","III"],["IV","Katurigios","Votre Katurigios","IV"],["V","Katuribaktos","Votre Katuribaktos","V-VI"],["VI","Mori-Kantos","Votre Mori-Kantos","V-VI"],["VII","Haut Partisan Dignitaire","Votre Haut Honorable","VII"],["VIII","Haut Partisan Primordial","Votre Honorable","VIII-X"],["IX","Vergo-Partisan Primordial","Votre Honorable","VIII-X"],["X","Vergo-Partisan Honorable","Votre Honorable","VIII-X"],["XI","Vergo-Partisan","Partisan","XI-XV"],["XII","Partisan Primordial","Partisan","XI-XV"],["XIII","Partisan Honorable","Partisan","XI-XV"],["XIV","Partisan","Partisan","XI-XV"],["XV","Ambakti","Partisan","XI-XV"]];
const P=(k,l,logo)=>({k,l,logo});
const INST=[
 {k:"dgc",n:"Directeur Général des Conseils",fab:"dgc",tint:"#e8e3c8",logo:"or",seul:1},
 {k:"dsa",n:"Directrice Suprême d'Administration",fab:"dsa",tint:"#7a007a",logo:"or",seul:1},
 {k:"cc",n:"Conseil Choisi",de:"du Conseil Choisi",fab:"cc",tint:"#3a1d00",roles:[P("prestige","Membre de Prestige","argent"),P("auditeur","Membre Auditeur","argent")]},
 {k:"cs",n:"Conseil Suprême",de:"du Conseil Suprême",fab:"cs",tint:"#cfcfcf",roles:[P("p","Président","argent"),P("m","Membre","argent")]},
 {k:"crii",n:"Conseil de Respect de l'Idéal Idéologique",de:"du Conseil de Respect de l'Idéal Idéologique",fab:"crii",tint:"#510000",roles:[P("m","Membre","argent")],note:"Douze membres et aucun Président."},
 {k:"cp",n:"Conseil Populaire",de:"du Conseil Populaire",fab:"cp",tint:"#df0000",roles:[P("p","Président","or"),P("m","Membre","or")]},
 {k:"cpb",n:"Conseils par Branches",de:"d'un Conseil par Branches",fab:"cp",tint:"#df0000",roles:[P("m","Membre","argent")]},
 {k:"cri",n:"Concilium des Relations Internationales",de:"du Concilium des Relations Internationales",fab:"cri",tint:"#000045",roles:[P("p","Président","or"),P("m","Membre","argent")]},
 {k:"cff",n:"Conseil des Finances et des Fonds",de:"du Conseil des Finances et des Fonds",fab:"cff",tint:"#004a00",roles:[P("m","Membre","argent")],note:"La Directrice Suprême d'Administration en est la Présidente."},
 {k:"cep",n:"Conseil de l'Effort Patriotique",de:"du Conseil de l'Effort Patriotique",fab:"cep",tint:"#000045",roles:[P("p","Président","or"),P("m","Membre","argent")]},
 {k:"cd",n:"Conseil de Défense",de:"du Conseil de Défense",fab:"cd",tint:"#735d47",roles:[P("p","Président","or"),P("m","Membre","argent")]},
 {k:"cpc",n:"Conseil de la Propagation et de la Communication",de:"du Conseil de la Propagation et de la Communication",fab:"cpc",tint:"#002ad1",roles:[P("p","Président","or"),P("m","Membre","argent")]}];
const PROV=[["franc","Province Franc","#0a0a47","franc"],["bretonne","Province Bretonne","#2e002e","bretonne"],["gauloise","Province Gauloise","#1e1206","gaule"],["aquitaine","Province Aquitaine","#002422","aquitaine"],["transalpine","Province Transalpine","#4f0000","transalpine"],["corse","Province Corse","#000000","corse"]];
const NIV=[["Province","or"],["Terre","argent"],["Cité","rouge"]];
const TER=[
 {k:"vergo",n:"Vergo-bret de Province",v:"Province",fur:"vergobretus",fg:"fg_or",fgt:"Fourragère d'or"},
 {k:"cdl",n:"Camno-Dunon-Labaros",v:"Province",fg:"fg_c_or",fgt:"Fourragère d'or"},
 {k:"blp",n:"Membre d'un Bratu-Labaros de Province",v:"Province",bl:1,fg:"fg_or",fgt:"Fourragère d'or"},
 {k:"bretus",n:"Bretus de Terre",v:"Terre",fur:"bretus",fg:"fg_argent",fgt:"Fourragère d'argent"},
 {k:"ctl",n:"Camno-Touta-Labaros",v:"Terre",fg:"fg_c_argent",fgt:"Fourragère d'argent"},
 {k:"blt",n:"Membre d'un Bratu-Labaros de Terre",v:"Terre",bl:1,fg:"fg_argent",fgt:"Fourragère d'argent"},
 {k:"accordeur",n:"Accordeur de Citée",v:"Cité",fur:"accordeur",fg:"fg_argent",fgt:"Fourragère d'argent"},
 {k:"cl",n:"Camno-Labaros",v:"Cité",fg:"fg_c_blanche",fgt:"Fourragère blanche"},
 {k:"blc",n:"Membre d'un Bratu-Labaros de Citée",v:"Cité",bl:1,fg:"fg_c_blanche",fgt:"Fourragère blanche"}];
const LOGO={or:"Or",argent:"Argent",rouge:"Rouge"};
const SLOTS=["fur-g","fur-d","lisere","fab","bande","bar","logo","plaque"];
const ETAT0={r:14,type:"aucune",inst:"cri",role:"p",prov:"franc",niv:"Province",terr:"vergo",cum:false,tissu:"base"};
const TISSUS=()=>{const T=T_();if(!aT())return[];if(st.cum&&(T.k==="accordeur"||T.k==="cl"))return["inst","base","bande"];if(!st.cum&&T.k==="accordeur")return["base","bande"];return[];};
const st=Object.assign({},ETAT0);
const aI=()=>st.type==="inst",aT=()=>st.type==="terr"||(st.type==="inst"&&st.cum);
const CITE=TER.filter(t=>t.v==="Cité").map(t=>t.k);
let D=null,W=872,H=1589,premier=true,ouvert=false;
const lent=!matchMedia("(prefers-reduced-motion: reduce)").matches;
const scene=$("ad-scene"),piece=$("ad-piece");
const I_=()=>INST.find(i=>i.k===st.inst),T_=()=>TER.find(t=>t.k===st.terr),PV=()=>PROV.find(p=>p[0]===st.prov);
const lay=k=>{const l=D.L[k];return {src:l[0],css:`left:${l[1]/W*100}%;top:${l[2]/H*100}%;width:${l[3]/W*100}%;height:${l[4]/H*100}%`}};
function mini(keys,w){if(!D)return `<span class="ad-mini" style="--w:${w||46}px"></span>`;const X=0,Y=0,WW=872,HH=1380;return `<span class="ad-mini" style="--w:${w||46}px">`+keys.filter(Boolean).map(k=>{const l=D.L[k];return `<img alt="" src="${l[0]}" style="left:${(l[1]-X)/WW*100}%;top:${(l[2]-Y)/HH*100}%;width:${l[3]/WW*100}%;height:${l[4]/HH*100}%">`}).join("")+`</span>`}
function etat(){
 const I=I_(),T=T_();let fab="fab_cs",logo="rouge",bande=null,lis=null,fur=null,tint="#f1f1f1";
 const tis=TISSUS().includes(st.tissu)?st.tissu:null;
 if(aT()){bande="bande_"+st.prov;tint=PV()[2];logo=NIV.find(n=>n[0]===T.v)[1];if(T.bl)lis="lisere_"+st.prov;fur=T.fur||null;if(tis==="base")bande=null;}
 if(aI()){const lg=I.seul?I.logo:(I.roles.find(r=>r.k===st.role)||I.roles[0]).logo;
  if(st.cum){if(T.k==="blc")logo=lg;if(tis==="inst"){fab="fab_"+I.fab;tint=I.tint;bande=null;}}
  else{fab="fab_"+I.fab;tint=I.tint;bande=null;logo=lg;}}
 return {fab,bande,lisere:lis,"fur-g":fur?`fourrure_${fur}_g`:null,"fur-d":fur?`fourrure_${fur}_d`:null,bar:"bar",logo:"logo_"+logo,plaque:"plaque_"+RANGS[st.r][3],_logo:logo,_tint:tint};
}
// ---------- règles de la Constitution ----------
function regle(src){
 let n="";
 if(st.type==="inst"&&st.inst==="dgc"){if(st.r!==0){if(src==="rang"){st.type=st.cum?"terr":"aucune";st.inst="cri";st.cum=false;}else st.r=0;}}
 else if(st.r===0){if(src==="rang"){st.cum=st.type==="terr"&&CITE.includes(st.terr);st.type="inst";st.inst="dgc";}else st.r=1;}
 if(st.type!=="inst")st.cum=false;
 if(st.tissu==="inst"&&!st.cum)st.tissu="base";
 if(st.cum&&!CITE.includes(st.terr)){st.niv="Cité";st.terr=CITE[0];}
 if(st.type==="inst"&&st.inst==="cc"&&st.role==="prestige"&&st.r>7){if(src==="rang"){st.role="auditeur";n="Les Membres de Prestige du Conseil Choisi ont au moins le Rang VIII (Constitution, article 45|3) : Membre Auditeur retenu.";}else{st.r=7;n="Les Membres de Prestige du Conseil Choisi ont au moins le Rang VIII (Constitution, article 45|3).";}}
 const I=I_();if(st.type==="inst"&&!I.seul&&!I.roles.some(r=>r.k===st.role))st.role=I.roles[0].k;
 if(n)note(n);
}
function note(){}
// ---------- couches ----------
const couche={};
SLOTS.forEach((k,i)=>{const d=document.createElement("div");d.className="ad-l";d.dataset.k=k;d.style.setProperty("--z",i);piece.appendChild(d);couche[k]={el:d,cle:null}});
function anime(el,kf,o){if(!lent)return {finished:Promise.resolve()};return el.animate(kf,Object.assign({fill:"both",easing:"cubic-bezier(.2,.8,.2,1)"},o));}
function reflet(k,img,delai){if(!lent||!img)return;const g=document.createElement("i");g.className="ad-glint";g.style.cssText=img.style.cssText;const u=`url("${img.dataset.t||img.src}")`;g.style.webkitMaskImage=u;g.style.maskImage=u;couche[k].el.appendChild(g);g.animate([{backgroundPosition:"130% 0"},{backgroundPosition:"-30% 0"}],{duration:1100,delay:delai||0,easing:"ease-in-out",fill:"both"}).finished.then(()=>g.remove()).catch(()=>g.remove());}
const IN={fab:[[{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)"}],{duration:900}],bande:[[{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)"}],{duration:800,delay:120}],lisere:[[{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)"}],{duration:800,delay:120}],logo:[[{opacity:0,transform:"scale(.82)"},{opacity:1,transform:"scale(1.03)",offset:.7},{opacity:1,transform:"scale(1)"}],{duration:650,delay:160}],plaque:[[{opacity:0,transform:"translateY(22%)"},{opacity:1,transform:"translateY(-3%)",offset:.72},{opacity:1,transform:"translateY(0)"}],{duration:650,delay:40}],bar:[[{opacity:0,transform:"translateY(-60%)"},{opacity:1,transform:"translateY(0)"}],{duration:600}],"fur-g":[[{opacity:0,transform:"translateX(55%)"},{opacity:1,transform:"translateX(0)"}],{duration:700,delay:180}],"fur-d":[[{opacity:0,transform:"translateX(-55%)"},{opacity:1,transform:"translateX(0)"}],{duration:700,delay:180}]};
const OUT={"fur-g":[{opacity:1,transform:"translateX(0)"},{opacity:0,transform:"translateX(55%)"}],"fur-d":[{opacity:1,transform:"translateX(0)"},{opacity:0,transform:"translateX(-55%)"}],plaque:[{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(16%)"}],logo:[{opacity:1},{opacity:0,transform:"scale(.92)"}]};
function plaque(cle){
 const b=lay(cle),w=document.createElement("div");w.className="ad-pq";w.style.cssText=b.css;
 const im=new Image();im.alt="";im.decoding="async";im.src=b.src;w.appendChild(im);
 const P=D.P&&D.P[cle.replace("plaque_","")];
 if(P&&P.m.etoile){const cv=document.createElement("canvas");cv.className="ad-fac";w.appendChild(cv);const mi=new Image();mi.src=P.m.etoile;w._fac={cv,mi,cx:P.centre[0],cy:P.centre[1]};}
 if(P){for(const k of ["metal","grave","or","laurier"]){if(!P.m[k])continue;const f=document.createElement("i");f.className="fx "+k;const u=`url("${P.m[k]}")`;f.style.webkitMaskImage=u;f.style.maskImage=u;if(k==="etoile"){f.style.setProperty("--cx",P.centre[0]*100+"%");f.style.setProperty("--cy",P.centre[1]*100+"%");}w.appendChild(f);
   if(k==="metal"||k==="or"){const s=document.createElement("i");s.className="fx spec "+k;s.style.webkitMaskImage=u;s.style.maskImage=u;w.appendChild(s);}}
  (P.lettres||[]).forEach((l,i)=>{const s=document.createElement("i");s.className="ad-eclat";s.style.left=l[0]*100+"%";s.style.top=l[1]*100+"%";s.dataset.n=i;w.appendChild(s);});
  (P.pointe||[]).forEach(p=>{const s=document.createElement("i");s.className="ad-eclat pt";s.style.left=p[0]*100+"%";s.style.top=p[1]*100+"%";w.appendChild(s);});}
 return w;
}
function fxPlaque(w,delai){
 if(!lent||!w)return;const d=delai||0,o=(e,kf,op)=>{if(e)e.animate(kf,Object.assign({fill:"both",easing:"ease-in-out"},op)).finished.catch(()=>{})};
 o(w.querySelector(".fx.metal"),[{opacity:0,backgroundPosition:"115% 0"},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0,backgroundPosition:"-15% 0"}],{duration:1500,delay:d});
 o(w.querySelector(".fx.grave"),[{opacity:0,backgroundPosition:"115% 0"},{opacity:.9,offset:.3},{opacity:0,backgroundPosition:"-15% 0"}],{duration:1500,delay:d+150});
 setTimeout(()=>balayage(w,2000,1),d+150);
 o(w.querySelector(".fx.laurier"),[{opacity:0,"--r0":"0%"},{opacity:1,offset:.12},{opacity:1,offset:.8},{opacity:0,"--r0":"120%"}],{duration:1600,delay:d+100});
 o(w.querySelector(".fx.or:not(.spec)"),[{opacity:0,backgroundPosition:"120% 0"},{opacity:1,offset:.1},{opacity:1,offset:.85},{opacity:0,backgroundPosition:"-20% 0"}],{duration:1300,delay:d+420});
 w.querySelectorAll(".ad-eclat:not(.pt)").forEach((s,i)=>o(s,[{opacity:0,transform:"translate(-50%,-50%) scale(0) rotate(0deg)"},{opacity:1,transform:"translate(-50%,-50%) scale(1) rotate(45deg)",offset:.45},{opacity:0,transform:"translate(-50%,-50%) scale(.2) rotate(90deg)"}],{duration:700,delay:d+520+i*230}));
 w.querySelectorAll(".ad-eclat.pt").forEach(s=>o(s,[{opacity:0,transform:"translate(-50%,-50%) scale(0) rotate(0deg)"},{opacity:1,transform:"translate(-50%,-50%) scale(1.3) rotate(45deg)",offset:.45},{opacity:0,transform:"translate(-50%,-50%) scale(.2) rotate(90deg)"}],{duration:800,delay:d+1250}));
}

// ---------- étoile à huit branches : la lumière prend chaque facette ----------
const RAD=Math.PI/180;let balaie=0;
function facettes(w,phi,force){
 const f=w&&w._fac;if(!f||!f.mi.complete||!f.mi.naturalWidth)return;
 const cw=w.offsetWidth,ch=w.offsetHeight;if(!cw||!ch)return;
 const dpr=Math.min(2,window.devicePixelRatio||1),W2=Math.round(cw*dpr),H2=Math.round(ch*dpr),cv=f.cv;
 if(cv.width!==W2||cv.height!==H2){cv.width=W2;cv.height=H2;}
 const x=cv.getContext("2d");x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation="source-over";x.clearRect(0,0,W2,H2);
 if(force<=.01)return;
 const X=f.cx*W2,Y=f.cy*H2,R=Math.max(W2,H2);
 for(let k=0;k<16;k++){
  const a1=k*22.5*RAD,a2=(k+1)*22.5*RAD;
  const n=k%2===0?(k*22.5+62)*RAD:((k+1)*22.5-62)*RAD;
  const I=Math.cos(n-phi);
  x.beginPath();x.moveTo(X,Y);x.arc(X,Y,R,a1,a2);x.closePath();
  x.fillStyle=I>0?`rgba(240,243,250,${(Math.pow(I,1.6)*.62*force).toFixed(3)})`:`rgba(0,0,0,${(-I*.42*force).toFixed(3)})`;
  x.fill();
 }
 x.globalCompositeOperation="destination-in";x.drawImage(f.mi,0,0,W2,H2);
}
let enCours=false;
function balayage(w,duree,force){
 if(!lent||!w||!w._fac)return;const t0=performance.now(),p0=-140*RAD;balaie++;const id=balaie;enCours=true;
 const pas=t=>{if(id!==balaie)return;const k=Math.min(1,(t-t0)/duree),env=Math.sin(Math.PI*k);facettes(w,p0+k*2*Math.PI,force*Math.pow(env,.6));if(k<1)requestAnimationFrame(pas);else enCours=false;};
 requestAnimationFrame(pas);
}
function plaqueActive(){const l=couche.plaque.el.querySelectorAll(".ad-pq");return l[l.length-1]||null;}
scene.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||enCours)return;const w=plaqueActive();if(!w||!w._fac)return;requestAnimationFrame(()=>{if(enCours)return;const r=w.getBoundingClientRect(),cx=r.left+w._fac.cx*r.width,cy=r.top+w._fac.cy*r.height;facettes(w,Math.atan2(e.clientY-cy,e.clientX-cx),.55);});});
scene.addEventListener("pointerleave",()=>{const w=plaqueActive();if(w&&!enCours)facettes(w,0,0);});
let tFx=0;function fxBoucle(){clearInterval(tFx);tFx=setInterval(()=>{if(!ouvert||document.hidden)return;const w=plaqueActive();if(!w)return;const o=(e,kf,op)=>{if(e)e.animate(kf,Object.assign({fill:"both",easing:"ease-in-out"},op)).finished.catch(()=>{})};
 balayage(w,1800,.85);
 w.querySelectorAll(".ad-eclat").forEach((s,i)=>o(s,[{opacity:0,transform:"translate(-50%,-50%) scale(0) rotate(0deg)"},{opacity:.9,transform:"translate(-50%,-50%) scale(.9) rotate(45deg)",offset:.5},{opacity:0,transform:"translate(-50%,-50%) scale(.2) rotate(90deg)"}],{duration:650,delay:300+i*220}));
},7000);}
function logoTisse(cle){
 const b=lay(cle),w=document.createElement("div");w.className="ad-lg";w.style.cssText=b.css;w.dataset.t=D.T[cle];
 const im=new Image();im.alt="";im.decoding="async";im.src=b.src;w.appendChild(im);
 const f=document.createElement("i");f.className="ad-fil "+cle.replace("logo_","");const u=`url("${D.T[cle]}")`;f.style.webkitMaskImage=u;f.style.maskImage=u;w.appendChild(f);
 return w;
}

// ---------- le logo se tisse : la chaîne apparaît, puis la navette passe rang par rang ----------
function tissage(w,delai,opt){
 opt=opt||{};const im=w.querySelector("img"),fil=w.querySelector(".ad-fil");
 if(!im)return Promise.resolve();
 const cv=document.createElement("canvas");cv.className="ad-metier";cv.style.filter=getComputedStyle(im).filter;w.appendChild(cv);
 im.style.opacity="0";if(fil)fil.style.opacity="0";
 const metal=/or|argent/.test(w.querySelector(".ad-fil")?w.querySelector(".ad-fil").className:"")||opt.metal;
 return new Promise(fin=>{
  const go=()=>{
   const W2=im.naturalWidth,H2=im.naturalHeight;if(!W2){im.style.opacity="";cv.remove();return fin();}
   cv.width=W2;cv.height=H2;const x=cv.getContext("2d");
   const ch=document.createElement("canvas");ch.width=W2;ch.height=H2;const cx=ch.getContext("2d");
   cx.drawImage(im,0,0);cx.globalCompositeOperation="destination-in";cx.beginPath();for(let i=0;i<W2;i+=4)cx.rect(i,0,1.5,H2);cx.fill();
   const P=4,N=Math.ceil(H2/P),TR=opt.rang||360,T=opt.duree||1900,ST=(T-TR)/Math.max(1,N-1);
   const lueur=metal?"255,246,214":"255,214,214";
   const t0=performance.now()+(delai||0);let fini=false;
   const pas=t=>{
    if(fini)return;const e=t-t0;
    if(e<0){requestAnimationFrame(pas);return}
    x.globalCompositeOperation="source-over";x.clearRect(0,0,W2,H2);
    const aCh=Math.min(1,e/320)*(1-Math.min(1,Math.max(0,(e-T+200)/300)));
    if(aCh>0){x.globalAlpha=.5*aCh;x.drawImage(ch,0,0);x.globalAlpha=1}
    let r0=0;while(r0<N&&e-r0*ST-180>=TR)r0++;
    if(r0>0)x.drawImage(im,0,0,W2,Math.min(H2,r0*P),0,0,W2,Math.min(H2,r0*P));
    const actifs=[];
    for(let r=r0;r<N;r++){const s=e-r*ST-180;if(s<=0)break;const k=Math.min(1,s/TR),ke=1-Math.pow(1-k,2.2),y=r*P,h=Math.min(P,H2-y),wp=W2*ke,dir=r%2?-1:1,xs=dir>0?0:W2-wp;
     if(wp>=1)x.drawImage(im,xs,y,wp,h,xs,y,wp,h);if(k<1)actifs.push([dir>0?wp:W2-wp,y+h/2]);}
    if(actifs.length){x.globalCompositeOperation="source-atop";
     for(const[a,b]of actifs){const g=x.createRadialGradient(a,b,0,a,b,16);g.addColorStop(0,`rgba(${lueur},.95)`);g.addColorStop(1,`rgba(${lueur},0)`);x.fillStyle=g;x.fillRect(a-16,b-6,32,12);}
     x.globalCompositeOperation="source-over";}
    if(r0>=N&&aCh<=0){fini=true;im.style.opacity="";if(fil)fil.style.opacity="";cv.remove();fin();return}
    requestAnimationFrame(pas);
   };
   requestAnimationFrame(pas);
  };
  if(im.complete&&im.naturalWidth)go();else{im.addEventListener("load",go,{once:true});im.addEventListener("error",()=>{im.style.opacity="";cv.remove();fin()},{once:true})}
 });
}
function poser(k,cle,decal){
 const c=couche[k];if(c.cle===cle)return;c.cle=cle;
 const anciens=[...c.el.querySelectorAll(":scope > img, :scope > .ad-pq, :scope > .ad-lg")];
 if(cle){let el;
  if(k==="plaque"&&D.P){el=plaque(cle);}else if(k==="logo"&&D.T&&D.T[cle]){el=logoTisse(cle);}else{const b=lay(cle);el=new Image();el.alt="";el.decoding="async";el.src=b.src;el.style.cssText=b.css;}
  c.el.appendChild(el);
  const e=IN[k],o=Object.assign({},e[1]);o.delay=(o.delay||0)+(decal||0);
  if(k==="logo"&&lent&&el.classList.contains("ad-lg")){
   const fin=tissage(el,o.delay+80);
   fin.then(()=>{if(el.isConnected)reflet(k,el,0);anciens.forEach(x=>x.remove());});
   if(OUT[k])anciens.forEach(x=>anime(x,OUT[k],{duration:420,delay:o.delay}).finished.then(()=>x.remove()).catch(()=>x.remove()));
   return;
  }
  const a=anime(el,e[0],o);
  if(k==="logo")reflet(k,el,o.delay+o.duration*.55);
  if(k==="plaque")fxPlaque(el,o.delay+o.duration*.6);
  a.finished.then(()=>{anciens.forEach(x=>x.remove());el.getAnimations&&el.getAnimations().forEach(x=>x.cancel());}).catch(()=>{});
  if(OUT[k])anciens.forEach(x=>anime(x,OUT[k],{duration:350}).finished.then(()=>x.remove()).catch(()=>x.remove()));
 }else anciens.forEach(x=>{if(!lent){x.remove();return}anime(x,OUT[k]||[{opacity:1},{opacity:0}],{duration:380}).finished.then(()=>x.remove()).catch(()=>x.remove());});
}
function dessiner(){
 const E=etat();
 scene.style.setProperty("--tint",E._tint);
 if(D){
  if(premier){premier=false;[["bar",0],["fab",320],["bande",850],["lisere",850],["logo",1100],["plaque",1450],["fur-g",1800],["fur-d",1800]].forEach(([k,d])=>poser(k,E[k],d));setTimeout(()=>reflet("bar",couche.bar.el.querySelector("img"),0),650);}
  else SLOTS.forEach(k=>poser(k,E[k]));
 }
 scene.toggleAttribute("data-fur",!!E["fur-g"]);scene.toggleAttribute("data-bande",!!E.bande);
 $("ad-e-logo").textContent=LOGO[E._logo];
 textes();
}
// ---------- textes et états ----------
function fonctions(){const I=I_(),T=T_(),L=[];
 if(st.type==="inst")L.push(I.seul?I.n:(I.roles.find(r=>r.k===st.role)||I.roles[0]).l+" "+I.de);
 if(aT())L.push((st.lieu&&T.k==="accordeur"?"Accordeur de la Citée de "+st.lieu:T.n)+" · "+PV()[1]);
 return L.length?L:["Sans fonction"];
}
function textes(){
 const R=RANGS[st.r],I=I_(),T=T_();
 $("ad-rn").textContent=R[0];$("ad-rnom").textContent=R[1];$("ad-rapp").textContent="« "+R[2]+" »";
 const fn=fonctions().join(" et ");
 piece.setAttribute("aria-label","Banniérette, Rang "+R[0]+", "+fn);
 scene.toggleAttribute("data-fg",aT());if(aT()){$("ad-fg-t").textContent=T.fgt+", portée sur l'autre bras";if(D)$("ad-fg-i").src=D.I[T.fg];}
 const nC=I.seul?4:5,nT=aI()?nC+1:3;OV.querySelector("[data-e=inst] .ad-en").textContent=3;OV.querySelector("[data-e=role] .ad-en").textContent=4;OV.querySelector("[data-e=cumul] .ad-en").textContent=nC;OV.querySelector("[data-e=prov] .ad-en").textContent=nT;OV.querySelector("[data-e=terr] .ad-en").textContent=nT+1;
 $("ad-cum").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.c==="1")===!!st.cum));
 OV.querySelector("[data-e=role]").hidden=!!I.seul;
 // panneau
 OV.querySelectorAll(".ad-ri").forEach(b=>{const on=+b.dataset.i===st.r;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
 OV.querySelectorAll(".ad-ty").forEach(b=>{const t=b.dataset.t;b.setAttribute("aria-pressed",t===st.type);b.hidden=b.disabled=st.r===0&&t!=="inst"});
 $("ad-verrou").hidden=st.r!==0;
 OV.querySelectorAll(".ad-ins").forEach(b=>{b.setAttribute("aria-pressed",st.type==="inst"&&b.dataset.k===st.inst);b.hidden=b.disabled=st.r===0?b.dataset.k!=="dgc":b.dataset.k==="dgc"});
 OV.querySelectorAll(".ad-pv").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===st.prov));
 $("ad-pli-inst").classList.toggle("ouvert",aI());$("ad-pli-terr").classList.toggle("ouvert",aT());
 $("ad-pli-inst").inert=!aI();$("ad-pli-terr").inert=!aT();
 // fonction dans l'institution
 const rs=$("ad-role");
 const opts=I.seul?[{k:"seul",l:I.k==="dgc"?"Fonction unique":"Fonction unique"}]:I.roles;
 const sig=I.k+"|"+opts.map(o=>o.k).join(",");
 if(rs.dataset.sig!==sig){rs.dataset.sig=sig;rs.innerHTML=`<i class="ind"></i>`+opts.map(o=>`<button type="button" data-r="${o.k}">${o.l}</button>`).join("");}
 rs.querySelectorAll("button").forEach(b=>{const nonPossible=I.k==="cc"&&b.dataset.r==="prestige"&&st.r>7;b.hidden=nonPossible;b.disabled=opts.length<2||nonPossible});
 rs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",I.seul||opts.length<2||b.dataset.r===st.role));
 $("ad-role-n").textContent=I.seul?"":(I.k==="cc"?"Membre de Prestige : Rang VIII au moins (Constitution, article 45|3).":(I.note||""));
 // niveaux et fonctions territoriales
 const nv=$("ad-niv");nv.hidden=aI();nv.querySelectorAll("button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.v===st.niv);b.disabled=aI()&&b.dataset.v!=="Cité"});
 const ro=$("ad-roles");
 if(ro.dataset.v!==st.niv||!ro.dataset.ok&&D){ro.dataset.v=st.niv;ro.dataset.ok=D?"1":"";ro.innerHTML=TER.filter(t=>t.v===st.niv).map(t=>`<button type="button" class="ad-ro" data-t="${t.k}" aria-pressed="false"><span class="ics">${t.fur?`<img src="${D?D.I["fur_"+t.fur]:""}" alt="">`:""}<img src="${D?D.I[t.fg]:""}" alt="">${t.bl?`<img class="b" src="${D?D.I.bande:""}" alt="">`:""}</span><span><b>${t.n}</b><small>${[t.fur?"Fourrures":"",t.bl?"Bande à la couleur de la Province":"",t.fgt+", portée sur l'autre bras"].filter(Boolean).join(" · ")}</small></span></button>`).join("");}
 ro.querySelectorAll(".ad-ro").forEach(b=>b.setAttribute("aria-pressed",aT()&&b.dataset.t===st.terr));
 const tz=$("ad-tis"),TS=TISSUS();tz.hidden=!TS.length;
 if(TS.length){const sig=TS.join(",")+"|"+st.inst;if(tz.dataset.sig!==sig){tz.dataset.sig=sig;const NOMS={inst:"Tissu de l'institution",base:"Tissu classique",bande:"Classique avec bande"};
   tz.innerHTML=TS.map(t=>`<button type="button" class="ad-tb" data-t="${t}" aria-pressed="false"><span class="ad-tbv"><img alt=""></span><span>${NOMS[t]}</span></button>`).join("");}
  tz.querySelectorAll(".ad-tb").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.t===(TS.includes(st.tissu)?st.tissu:TS[0]));
   if(D){const s=Object.assign({},st,{tissu:b.dataset.t}),im=b.querySelector("img"),k=JSON.stringify(s);if(im.dataset.k!==k){im.dataset.k=k;vignette(s,120).then(u=>{if(im.dataset.k===k)im.src=u}).catch(()=>{})}}});}
 requestAnimationFrame(()=>OV.querySelectorAll(".ad-seg").forEach(seg));
}
function seg(s){const i=s.querySelector(".ind"),b=s.querySelector("button[aria-pressed=true]")||s.querySelector("button");if(!i||!b)return;i.style.left=b.offsetLeft+"px";i.style.width=b.offsetWidth+"px";}
// ---------- construction du panneau ----------
const cfv=$("ad-cf-v"),cfr=$("ad-cf-r");
function construire(){
 cfr.innerHTML=RANGS.map((r,i)=>`<button type="button" class="ad-ri" data-i="${i}" aria-label="Rang ${r[0]}, ${r[1]}"><img alt="" data-k="plaque_${r[3]}"><b>${r[0]}</b><span>${r[1]}</span></button>`).reverse().join("");
 $("ad-types").innerHTML=[["aucune","Sans fonction",["fab_cs","bar","logo_rouge"]],["inst","Fonction institutionnelle",["fab_cri","bar","logo_or"]],["terr","Fonction dans l'Organisation Territoriale",["fourrure_vergobretus_g","fourrure_vergobretus_d","fab_cs","bande_gauloise","bar","logo_or"]]].map(t=>`<button type="button" class="ad-ty" data-t="${t[0]}" data-m="${t[2].join(",")}" aria-pressed="false"><span class="m"></span><b>${t[1]}</b></button>`).join("");
 $("ad-inst").innerHTML=INST.map(i=>`<button type="button" class="ad-ins" data-k="${i.k}" data-m="fab_${i.fab},bar,logo_${i.seul?i.logo:i.roles[0].logo}" aria-pressed="false"><span class="m"></span><b>${i.n}</b></button>`).join("");
 $("ad-prov").innerHTML=PROV.map(p=>`<button type="button" class="ad-pv" data-p="${p[0]}" style="--c:${p[2]}" aria-pressed="false"><img src="img/embleme-${p[3]}.png" alt="" loading="lazy"><b>${p[1].replace("Province ","")}</b></button>`).join("");
 $("ad-niv").innerHTML=`<i class="ind"></i>`+NIV.map(n=>`<button type="button" data-v="${n[0]}" aria-pressed="false">${n[0]==="Cité"?"Citée":n[0]}</button>`).join("");
}
function images(){
 OV.querySelectorAll(".ad-ri img").forEach(i=>i.src=D.L[i.dataset.k][0]);
 OV.querySelectorAll("[data-m]").forEach(b=>{const s=b.querySelector(".m");if(s)s.outerHTML=mini(b.dataset.m.split(","),b.classList.contains("ad-ty")?54:44);});
 $("ad-roles").dataset.ok="";
}
// ---------- carrousel des rangs ----------
let raf=0,auto=false,tScroll=0;
function cfStyle(){
 const v=cfv.getBoundingClientRect(),cx=v.left+v.width/2;let best=0,bd=1e9;
 cfr.querySelectorAll(".ad-ri").forEach((b,i)=>{const r=b.getBoundingClientRect(),d=(r.left+r.width/2-cx)/(r.width+8);const a=Math.abs(d);if(a<bd){bd=a;best=i}
  if(lent)b.style.transform=`rotateY(${Math.max(-55,Math.min(55,-d*26))}deg) scale(${1-Math.min(a,3)*.08})`;b.style.opacity=1-Math.min(a,3)*.2;});
 return +cfr.children[best].dataset.i;
}
function cfAller(i,lisse){const b=cfr.querySelector(`[data-i="${i}"]`);if(!b)return;auto=true;cfv.scrollTo({left:b.offsetLeft+b.offsetWidth/2-cfv.clientWidth/2,behavior:lisse&&lent?"smooth":"auto"});clearTimeout(tScroll);tScroll=setTimeout(()=>{auto=false;cfStyle()},lisse?650:60);}
cfv.addEventListener("scroll",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const i=cfStyle();if(!auto&&i!==st.r){clearTimeout(tScroll);tScroll=setTimeout(()=>{changer("rang",()=>{st.r=i})},110);}});},{passive:true});
cfv.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();cfv.scrollLeft+=e.deltaY;}},{passive:false});
$("ad-cf-g").addEventListener("click",()=>changer("rang",()=>{st.r=Math.min(14,st.r+1)},true));
$("ad-cf-d").addEventListener("click",()=>changer("rang",()=>{st.r=Math.max(0,st.r-1)},true));
// ---------- changements ----------
function changer(src,fn,versCf){const r0=st.r;fn();regle(src);dessiner();if(st.r!==r0||versCf)cfAller(st.r,true);}
OV.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||!OV.contains(b))return;
 if(b.classList.contains("ad-ri"))return changer("rang",()=>{st.r=+b.dataset.i},true);
 if(b.classList.contains("ad-ty")&&st.r===0)return;
 if(b.classList.contains("ad-ty"))return changer("fonction",()=>{st.type=b.dataset.t;if(st.type==="inst"&&(!st.inst||(st.inst==="dgc"&&st.r!==0)))st.inst="cri";});
 if(b.classList.contains("ad-ins"))return changer("fonction",()=>{st.type="inst";if(st.inst!==b.dataset.k){st.inst=b.dataset.k;const I=I_();if(!I.seul&&!I.roles.some(r=>r.k===st.role))st.role=I.roles[0].k;}});
 if(b.closest("#ad-role")&&b.dataset.r&&b.dataset.r!=="seul")return changer("fonction",()=>{st.role=b.dataset.r});
 if(b.classList.contains("ad-pv"))return changer("fonction",()=>{st.prov=b.dataset.p});
 if(b.closest("#ad-tis"))return changer("fonction",()=>{st.tissu=b.closest(".ad-tb").dataset.t});
 if(b.closest("#ad-cum"))return changer("fonction",()=>{st.cum=b.dataset.c==="1";if(st.cum){st.niv="Cité";if(!CITE.includes(st.terr))st.terr=CITE[0];}});
 if(b.closest("#ad-niv")&&aI()&&b.dataset.v!=="Cité")return;
 if(b.closest("#ad-niv"))return changer("fonction",()=>{st.niv=b.dataset.v;const T=T_();if(!T||T.v!==st.niv)st.terr=TER.find(t=>t.v===st.niv).k;});
 if(b.classList.contains("ad-ro"))return changer("fonction",()=>{if(aI())st.cum=true;else st.type="terr";st.terr=b.dataset.t});
 if(b.id==="ad-ecl"){const on=scene.classList.toggle("eclate");b.setAttribute("aria-pressed",on);b.querySelector("span").textContent=on?"Rassembler":"Voir les pièces";return;}
 if(b.id==="ad-hasard")return changer("fonction",()=>{
  st.cum=false;st.tissu=Math.random()<.5?"base":"bande";const x=Math.random();st.prov=PROV[Math.floor(Math.random()*6)][0];
  if(x<.1){st.type="aucune";st.r=1+Math.floor(Math.random()*14);}
  else if(x<.68){st.type="inst";const I=INST[1+Math.floor(Math.random()*(INST.length-1))];st.inst=I.k;if(!I.seul)st.role=I.roles[Math.floor(Math.random()*I.roles.length)].k;st.r=1+Math.floor(Math.random()*14);}
  else{st.type="terr";const T=TER[Math.floor(Math.random()*TER.length)];st.terr=T.k;st.niv=T.v;st.r=1+Math.floor(Math.random()*14);}
 },true);
 if(b.id==="ad-x")return fermer();
});
// ---------- inclinaison ----------
let rt=0;
scene.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(rt);rt=requestAnimationFrame(()=>{piece.style.setProperty("--ry",(x*14).toFixed(2)+"deg");piece.style.setProperty("--rx",(-y*8).toFixed(2)+"deg");scene.style.setProperty("--mx",(50+x*16).toFixed(1)+"%");scene.style.setProperty("--sx",((x+.5)*100).toFixed(1));});});
scene.addEventListener("pointerleave",()=>{piece.style.setProperty("--ry","0deg");piece.style.setProperty("--rx","0deg");scene.style.setProperty("--mx","50%")});
// ---------- ouverture ----------
let charge=null;
function charger(){if(charge)return charge;charge=fetch("img/bn/atelier.json").then(r=>r.json()).then(j=>{D=j;W=j.frame[0];H=j.frame[1];images();textes();if(ouvert)demarrer();}).catch(()=>{charge=null;$("ad-charge").querySelector("span").textContent="Chargement impossible";});return charge;}
function demarrer(){$("ad-charge").classList.add("fini");dessiner();cfAller(st.r,false);fxBoucle();}
const btn=$("bx-ouvrir");let retour=null;
function ouvrir(depuis){
 retour=document.activeElement;const r=((depuis&&depuis.getBoundingClientRect)?depuis:btn).getBoundingClientRect();OV.style.setProperty("--ox",(r.left+r.width/2)+"px");OV.style.setProperty("--oy",(r.top+r.height/2)+"px");
 OV.hidden=false;document.documentElement.style.overflow="hidden";ouvert=true;
 requestAnimationFrame(()=>requestAnimationFrame(()=>OV.classList.add("ouvert")));
 setTimeout(()=>$("ad-x").focus({preventScroll:true}),400);
 textes();
 if(D)setTimeout(demarrer,lent?380:0);else charger();
}
function fermer(){if(!ouvert)return;ouvert=false;OV.classList.remove("ouvert");if(edition){edition=null;setTimeout(()=>{OV.classList.remove("edition");$("ad-titre").textContent="Adaptation aux Partisans";$("ad-enr").hidden=true;Object.assign(st,ETAT0);textes();if(D)dessiner();},lent?780:0);}const fin=()=>{OV.hidden=true;document.documentElement.style.overflow="";};if(lent)setTimeout(fin,760);else fin();if(retour&&retour.focus)retour.focus({preventScroll:true});}
btn.addEventListener("click",()=>ouvrir());
// ---------- les Banniérettes des Partisans (profils, gestion) ----------
let edition=null;
function propre(o){const s=Object.assign({},ETAT0,o||{});s.r=Math.max(0,Math.min(14,parseInt(s.r,10)||0));
 if(!["aucune","inst","terr"].includes(s.type))s.type="aucune";if(!INST.some(i=>i.k===s.inst))s.inst="cri";
 const T=TER.find(t=>t.k===s.terr)||TER[0];s.terr=T.k;s.niv=T.v;if(!PROV.some(p=>p[0]===s.prov))s.prov="franc";
 s.cum=!!s.cum&&s.type==="inst";if(!["base","bande","inst"].includes(s.tissu))s.tissu=s.bande?"bande":"base";delete s.bande;if(s.tissu==="inst"&&!s.cum)s.tissu="base";return s;}
function avec(s,fn){const sauve=Object.assign({},st);Object.assign(st,propre(s));try{return fn()}finally{Object.assign(st,sauve)}}
const IMG=new Map();
const image=u=>{if(!IMG.has(u))IMG.set(u,new Promise((ok,ko)=>{const i=new Image();i.decoding="async";i.onload=()=>ok(i);i.onerror=ko;i.src=u}));return IMG.get(u)};
async function composer(s,larg){await charger();const E=avec(s&&s.porte==="inst"?Object.assign({},s,{cum:false}):s,etat),k=(larg||300)/W,c=document.createElement("canvas");c.width=Math.round(W*k);c.height=Math.round(H*k);
 const x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 const L=await Promise.all(SLOTS.map(sl=>E[sl]?image(D.L[E[sl]][0]).then(i=>[sl,i,D.L[E[sl]]]):null));
 for(const l of L){if(!l)continue;const[sl,i,b]=l;x.save();if(sl==="fab"){x.shadowColor="rgba(60,40,10,.28)";x.shadowBlur=16*k;x.shadowOffsetY=12*k;}x.drawImage(i,b[1]*k,b[2]*k,b[3]*k,b[4]*k);x.restore();}
 return c;}
const VIG=new Map();
function vignette(s,larg){const cle=JSON.stringify(propre(s))+"|"+(larg||300);if(!VIG.has(cle))VIG.set(cle,composer(s,larg).then(c=>c.toDataURL("image/png")).catch(e=>{VIG.delete(cle);throw e}));return VIG.get(cle);}
function libelle(s){return avec(s,()=>{const R=RANGS[st.r];return{rang:R[0],nom:R[1],appellation:R[2],fonctions:fonctions()}})}
function editer(s,o){edition=o||{};Object.assign(st,propre(s));OV.classList.add("edition");$("ad-titre").textContent=edition.titre||"Banniérette du Partisan";const e=$("ad-enr");e.hidden=false;e.disabled=false;e.textContent="Enregistrer";if(D&&!premier)dessiner();else textes();ouvrir(edition.depuis);}
$("ad-enr").addEventListener("click",async()=>{if(!edition||!edition.enregistrer)return;const b=$("ad-enr"),s=propre(st);b.disabled=true;b.textContent="Enregistrement…";
 try{await edition.enregistrer(s);b.textContent="Enregistrée";setTimeout(fermer,650)}catch(e){b.disabled=false;b.textContent="Réessayer l'enregistrement"}});
(()=>{const v=document.getElementById("bx-v");if(!v||!lent||!("IntersectionObserver" in window))return;const lg=v.querySelector(".bx-logo");v.classList.add("a-tisser");
 const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;io.disconnect();v.classList.remove("a-tisser");tissage(lg,250)}},{threshold:.55});io.observe(v)})();
window.BN={tissage,propre,composer,vignette,libelle,editer,charger,RANGS};
addEventListener("keydown",e=>{if(!ouvert)return;if(e.key==="Escape")fermer();else if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.target.closest(".ad-seg")){e.preventDefault();changer("rang",()=>{st.r=Math.max(0,Math.min(14,st.r+(e.key==="ArrowRight"?-1:1)))},true);}});
addEventListener("resize",()=>{if(ouvert){OV.querySelectorAll(".ad-seg").forEach(seg);cfAller(st.r,false);}});
construire();textes();
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){charger();o.disconnect();}},{rootMargin:"600px 0px"}).observe(ART);
})();
