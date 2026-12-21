
/* Contact : blocs qui s'ouvrent, représentants des organes, courrier aux institutions */
(function(){
 const $=id=>document.getElementById(id),esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const blocs=[...document.querySelectorAll(".ct-bloc")];
 blocs.forEach(b=>b.addEventListener("click",()=>{const ouvert=b.getAttribute("aria-expanded")==="true";
  blocs.forEach(x=>{x.setAttribute("aria-expanded","false");$(x.dataset.v).hidden=true});
  if(!ouvert){b.setAttribute("aria-expanded","true");const v=$(b.dataset.v);v.hidden=false;if(innerWidth<900)setTimeout(()=>v.scrollIntoView({behavior:"smooth",block:"nearest"}),80)}}));
 /* Représentants : titre du dirigeant, organe, nom (ou « Non-communiqué ») */
 const DR=d=>`img/dr-${d}`,EMB=e=>`img/embleme-${e}.png`;
 const G=[
  ["Titulaires des Grands Honneurs du Parti",[
   ["Président du Conseil Suprême","Conseil Suprême","conseil-supreme",DR("supreme.jpg"),null,"au Président du Conseil Suprême"],
   ["Membres du Conseil","Conseil de Respect de l'Idéal Idéologique","conseil-du-respect-de-l-ideal-ideologique",DR("respect.jpg"),["Douze membres et aucun Président."],"au Conseil de Respect de l'Idéal Idéologique"]]],
  ["Le Parlement",[
   ["Président de l'Assemblée Partisane","Assemblée Partisane","assemblee-partisane","img/logo.png",null,"au Président de l'Assemblée Partisane"]]],
  ["Conseils du Peuple",[
   ["Présidents des Conseils Populaires","Un Conseil Populaire par Province","conseil-populaire",DR("peuple.jpg"),null,"aux Présidents des Conseils Populaires"],
   ["Délégués des Conseils par Branches","Conseils par Branches","conseils-par-branches-sociales",DR("branches.jpg"),null,"aux Délégués des Conseils par Branches"]]],
  ["Conseils Spéciaux",[
   ["Président du Concilium","Concilium des Relations Internationales","concilium-des-relations-internationales",DR("ri.jpg"),null,"au Président du Concilium des Relations Internationales"],
   ["Présidente du Conseil","Conseil des Finances et des Fonds","conseil-des-finances-et-des-fonds",DR("finances.png"),"ROUSSEAU Alexandra","à la Présidente du Conseil des Finances et des Fonds"],
   ["Président du Conseil","Conseil de l'Effort Patriotique","conseil-de-l-effort-patriotique",DR("effort.jpg"),null,"au Président du Conseil de l'Effort Patriotique"],
   ["Président du Conseil de Défense","Conseil de Défense","conseil-de-defense",DR("defense.jpg"),null,"au Président du Conseil de Défense"],
   ["Haut-Dignitaire de la Garde","Garde Partisane","conseil-de-defense",DR("defense.jpg"),null,"au Haut-Dignitaire de la Garde"],
   ["Président du Conseil","Conseil de la Propagation et de la Communication","conseil-de-la-propagande-et-de-la-communication",DR("propagation.jpg"),null,"au Président du Conseil de la Propagation et de la Communication"]]],
  ["Provinces",[["Franc","franc"],["Gauloise","gaule"],["Transalpine","transalpine"],["Corse","corse"],["Aquitaine","aquitaine"],["Bretonne","bretonne"]].map(([p,e])=>["Vergo-bret de Province","Province "+p,"province-"+p.toLowerCase(),EMB(e),null,"au Vergo-bret de la Province "+p])]
 ];
 const z=$("ct-reps");
 if(z)z.innerHTML=G.map(([g,L])=>`<p class="ct-gr">${esc(g)}</p><div class="ct-reps">${L.map(([t,o,sl,im,nm,dest])=>{const cl=im.includes("embleme")?" emb":im.includes("logo")?" lg":im.includes("finances")?" tri":"",note=Array.isArray(nm);
  return`<div class="ct-rep"><span class="fl${cl}"><img src="${im}" alt="" loading="lazy"></span><div class="x"><span class="tt">${esc(t)}</span><span class="o">${esc(o)}</span><span class="nm${nm&&!note?"":" nc"}">${esc(note?nm[0]:nm||"Non communiqué")}</span></div><button type="button" class="ct-ec" data-ecrire="${sl}" data-a="${esc(dest)}">Écrire</button></div>`}).join("")}</div>`).join("");
 /* Courrier */
 const dlg=$("ecrire"),f=$("form-ec"),msg=$("ec-msg");let vers=null,a=null;
 const B="https://drcctfzkludeezasoido.supabase.co",K="sb_publishable_8Hfagm6807YcFt_ZiXot_g_BK7bxu4h",ADR="contact@parti-glorieux-rochereriste.fr";
 window.PGR_ECRIRE=(slug,dest)=>{vers=slug;a=dest;f.reset();msg.textContent="";$("ec-champs").hidden=false;$("ec-fait").hidden=true;$("ec-ok").disabled=false;
  $("ec-t").textContent="Écrire "+dest;$("ec-s").textContent="Votre courrier sera remis à l'institution, qui vous répondra à l'adresse e-mail indiquée.";
  try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}setTimeout(()=>f.prenom.focus(),60)};
 document.addEventListener("click",ev=>{const b=ev.target.closest("[data-ecrire]");if(b){ev.preventDefault();PGR_ECRIRE(b.dataset.ecrire,b.dataset.a||"")}});
 $("ec-fermer").onclick=$("ec-fin").onclick=()=>dlg.close();
 dlg.addEventListener("click",ev=>{if(ev.target===dlg)dlg.close()});
 const ERR={nom:"Indiquez votre prénom et votre nom.",email:"Indiquez une adresse e-mail valide.",objet:"Indiquez l'objet de votre courrier.",message:"Votre message est trop court.",accord:"Cochez la case d'accord pour que le destinataire puisse vous répondre.",trop:"Vous avez déjà envoyé plusieurs courriers : réessayez dans une heure.",destinataire:"Ce destinataire ne reçoit pas de courrier par le site."};
 const fini=t=>{$("ec-champs").hidden=true;$("ec-fait").hidden=false;$("ec-fait-t").textContent=t;msg.textContent=""};
 f.addEventListener("submit",async ev=>{ev.preventDefault();const q={vers,prenom:f.prenom.value.trim(),nom:f.nom.value.trim(),email:f.email.value.trim(),objet:f.objet.value.trim(),message:f.message.value.trim(),site:f.site.value,accord:f.accord.checked,qualite:a};
  const loc=!q.prenom||!q.nom?"nom":!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(q.email)?"email":q.objet.length<3?"objet":q.message.length<10?"message":!q.accord?"accord":null;
  if(loc){msg.textContent=ERR[loc];return}
  $("ec-ok").disabled=true;msg.textContent="Envoi en cours…";let r=null;
  try{r=await fetch(B+"/functions/v1/pgr-ecrire",{method:"POST",headers:{apikey:K,"Content-Type":"application/json"},body:JSON.stringify(q)})}catch(e){r=null}
  if(r&&r.ok){fini("Votre courrier a été remis "+(a||"à l'institution")+". La réponse vous parviendra à l'adresse "+q.email+".");return}
  if(r&&r.status!==404&&r.status<500){let e={};try{e=await r.json()}catch(_){}msg.textContent=ERR[e.erreur]||"L'envoi n'a pas abouti : vérifiez les champs.";$("ec-ok").disabled=false;return}
  /* Repli : la messagerie de l'expéditeur, vers l'adresse de contact du Parti */
  const sujet="[À l'attention "+String(a||"").replace(/^aux /,"des ").replace(/^au /,"du ").replace(/^à la /,"de la ").replace(/^à l'/,"de l'")+"] "+q.objet;
  location.href="mailto:"+ADR+"?subject="+encodeURIComponent(sujet)+"&body="+encodeURIComponent(q.message+"\n\n"+q.prenom+" "+q.nom+"\n"+q.email);
  fini("Votre messagerie s'ouvre avec votre courrier prêt à partir vers "+ADR+". Il ne vous reste qu'à l'envoyer.")});
})();
