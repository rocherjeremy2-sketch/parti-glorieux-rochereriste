
/* ---------- Recrutement : parcours au défilement, liens internes sans changer d'adresse ---------- */
(function(){const fil=document.getElementById("rec-fil");if(!fil)return;
  const ets=[...fil.querySelectorAll(".rf-et")],calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let att=false;
  function maj(){att=false;if(!fil.offsetParent)return;const r=fil.getBoundingClientRect(),lim=innerHeight*.62;
    const k=Math.min(1,Math.max(0,(lim-r.top)/r.height));fil.style.setProperty("--k",k.toFixed(3));
    ets.forEach(e=>{const n=e.querySelector(".rf-n").getBoundingClientRect();e.classList.toggle("atteint",n.top+n.height/2<lim)})}
  const plan=()=>{if(!att){att=true;requestAnimationFrame(maj)}};
  addEventListener("scroll",plan,{passive:true});addEventListener("resize",plan);addEventListener("hashchange",()=>setTimeout(maj,80));
  if(calme||!("IntersectionObserver" in window))ets.forEach(e=>e.classList.add("vu"));
  else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vu");io.unobserve(x.target)}}),{threshold:.22,rootMargin:"0px 0px -8% 0px"});ets.forEach(e=>io.observe(e))}
  maj();
  /* les cartes du haut de la page font défiler vers leur partie, sans changer l'adresse */
  document.addEventListener("click",ev=>{const a=ev.target.closest&&ev.target.closest('#p-recrutement a[href="#rec-1"],#p-recrutement a[href="#rec-2"],#p-recrutement a[href="#avantages"]');if(!a)return;
    const c=document.getElementById(a.getAttribute("href").slice(1));if(!c)return;ev.preventDefault();c.scrollIntoView({behavior:calme?"auto":"smooth",block:"start"})});
})();
/* ---------- corrections du panel ---------- */
(function(){
  /* la fenêtre de connexion ne doit pas dépendre d'une page cachée */
  const ac=document.getElementById("acces");if(ac&&ac.parentElement!==document.body)document.body.appendChild(ac);
  /* le modèle de discours (#discours-exemple, /discours-exemple/) : seulement pour un administrateur connecté.
     Pour tout autre visiteur, la page reste cachée (style html:not([data-admin])) et l'on revient à la page Discours :
     tout de suite sans compte connecté, sinon dès que la vérification du compte est faite (événement pgr-admin). */
  const versDiscours=()=>{if(document.querySelector('base[href="/"]')){history.replaceState(null,"","/discours/");dispatchEvent(new HashChangeEvent("hashchange"))}else location.replace("#discours")};
  const garde=()=>{if(routeCourante()!=="discours-exemple"||document.documentElement.hasAttribute("data-admin"))return;
    if(window.PGR_ADMIN_VU)versDiscours()};
  addEventListener("hashchange",garde);addEventListener("popstate",garde);addEventListener("pgr-admin",garde);garde();
  /* onglets qui débordent */
  const ong=()=>document.querySelectorAll(".ges-onglets").forEach(o=>{const d=o.scrollWidth>o.clientWidth+2;o.classList.toggle("deborde",d);if(!d)return;const g=o.scrollLeft>4,f=o.scrollLeft+o.clientWidth>=o.scrollWidth-4;o.classList.toggle("fin",g&&f);o.classList.toggle("milieu",g&&!f);if(!o._ec){o._ec=1;o.addEventListener("scroll",ong,{passive:true})}});
  addEventListener("resize",ong);addEventListener("hashchange",()=>setTimeout(ong,300));setTimeout(ong,800);
  /* l'onglet actif reste visible */
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".ges-onglets button");if(b)b.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})});
})();
/* ---------- Histoire du Parti : la frise au défilement, les mots du nom ---------- */
(function(){const fr=document.getElementById("hi-frise");
  if(fr){const ets=[...fr.querySelectorAll(".hf-et")],calme=matchMedia("(prefers-reduced-motion: reduce)").matches;let att=false;
    const maj=()=>{att=false;if(!fr.offsetParent)return;const r=fr.getBoundingClientRect(),lim=innerHeight*.62;fr.style.setProperty("--k",Math.min(1,Math.max(0,(lim-r.top)/r.height)).toFixed(3));
      ets.forEach(e=>{const p=e.querySelector(".hf-pt").getBoundingClientRect();e.classList.toggle("atteint",p.top+p.height/2<lim)})};
    addEventListener("scroll",()=>{if(!att){att=true;requestAnimationFrame(maj)}},{passive:true});addEventListener("resize",maj);addEventListener("hashchange",()=>setTimeout(maj,80));
    if(calme||!("IntersectionObserver" in window))ets.forEach(e=>e.classList.add("vu"));
    else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vu");io.unobserve(x.target)}}),{threshold:.2,rootMargin:"0px 0px -8% 0px"});ets.forEach(e=>io.observe(e))}
    maj()}
  /* un mot du nom éclaire le paragraphe qui l'explique */
  const tx=document.querySelector(".hn-texte");if(!tx)return;let fige=null;
  const montre=p=>{tx.classList.toggle("choix-on",!!p);tx.querySelectorAll("p[data-i]").forEach(x=>x.classList.toggle("on",x.dataset.i===p));document.querySelectorAll(".hn-m").forEach(m=>m.classList.toggle("on",!!p&&m.dataset.p===p))};
  document.querySelectorAll(".hn-m").forEach(m=>{m.addEventListener("mouseenter",()=>{if(!fige)montre(m.dataset.p)});m.addEventListener("mouseleave",()=>{if(!fige)montre(null)});
    m.addEventListener("click",()=>{fige=fige===m?null:m;montre(fige?m.dataset.p:null)})});
})();
/* ---------- Recrutement : le choix Actif / Passif et le petit formulaire vivant ---------- */
(function(){
  /* II : survoler ou choisir une carte éclaire son chemin */
  const fo=document.querySelector(".rf-fourche");let choisi=null;
  const eclaire=k=>{if(!fo)return;fo.querySelectorAll(".rf-br").forEach(p=>p.classList.toggle("on",p.classList.contains(k)))};
  document.querySelectorAll(".rf-choix").forEach(c=>{const k=c.dataset.br;
    c.addEventListener("mouseenter",()=>eclaire(k));c.addEventListener("mouseleave",()=>eclaire(choisi));
    const pr=()=>{choisi=choisi===k?null:k;document.querySelectorAll(".rf-choix").forEach(x=>x.classList.toggle("on",x.dataset.br===choisi));eclaire(choisi)};
    c.addEventListener("click",pr);c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pr()}})});
  /* III : le formulaire se remplit tout seul, question après question */
  const f=document.querySelector(".rf-form2");if(!f)return;
  const sc=f.querySelector(".rf2-scene"),cpt=f.querySelector(".rf2-cpt"),bar=f.querySelector(".rf2-bar i"),bt=f.querySelector(".rf2-bt");
  const Q=[{n:1,t:"Prénom et Nom de famille",champs:["Jean","Dupont"]},{n:5,t:"Commune",champs:["Loudes · 43320"]},{n:7,t:"Ambition au sein du Parti",ops:["Devenir un membre simple","Devenir membre d'un Organe Partisan","Devenir Candidat pour le Parti"],ch:1}];
  const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;let vu=false,tour=0,minuteur=null;
  const pause=ms=>new Promise(r=>{minuteur=setTimeout(r,ms)});
  const dessine=q=>{cpt.textContent=q.n+" / 10";bar.style.width=(q.n*10)+"%";
    sc.innerHTML=`<small>Question ${q.n}</small><b>${q.t}</b>`+(q.champs?q.champs.map(()=>`<span class="rf2-in"></span>`).join(""):q.ops.map((o,j)=>`<span class="rf2-op"><i>${"ABC"[j]}</i>${o}</span>`).join(""))};
  async function joue(){const id=++tour;
    for(let k=0;vu&&id===tour;k=(k+1)%Q.length){const q=Q[k];
      sc.classList.remove("entre");sc.classList.add("sort");await pause(300);if(id!==tour)return;sc.classList.remove("sort");dessine(q);sc.classList.add("entre");await pause(600);
      if(q.champs){const ins=[...sc.querySelectorAll(".rf2-in")];for(let j=0;j<ins.length;j++){ins[j].classList.add("actif");for(const ch of q.champs[j]){if(id!==tour)return;ins[j].textContent+=ch;await pause(95)}await pause(250);ins[j].classList.remove("actif")}}
      else{await pause(500);sc.querySelectorAll(".rf2-op")[q.ch].classList.add("choisi")}
      await pause(700);bt.classList.add("appui");await pause(180);bt.classList.remove("appui");await pause(250)}}
  if(calme){dessine(Q[0]);sc.querySelectorAll(".rf2-in").forEach((x,j)=>x.textContent=Q[0].champs[j]);return}
  dessine(Q[0]);
  new IntersectionObserver(es=>es.forEach(e=>{vu=e.isIntersecting;clearTimeout(minuteur);if(vu)joue();else tour++}),{threshold:.35}).observe(f);
})();
