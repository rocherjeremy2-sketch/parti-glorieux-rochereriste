
/* Actualités du Parti : la liste écrite dans la page est remplacée par celle du serveur (publications de l'Administration Suprême). */
(function(){
 const z=document.getElementById("actu-fil");if(!z||!window.fetch)return;
 const B="https://drcctfzkludeezasoido.supabase.co",K="sb_publishable_8Hfagm6807YcFt_ZiXot_g_BK7bxu4h";
 const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const jour=v=>{const d=new Date(v);if(isNaN(d))return"";const f=new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Paris"}).formatToParts(d),g=k=>(f.find(x=>x.type===k)||{}).value||"";const j=g("day");return (j==="1"?"1er":j)+" "+g("month")+" "+g("year")};
 const iso=v=>{try{return new Date(v).toISOString().slice(0,10)}catch(e){return""}};
 fetch(B+"/rest/v1/publications?select=titre,contenu,publie_le&espace=eq.administration-supreme&genre=eq.actualite&order=publie_le.desc&limit=30",{headers:{apikey:K}})
  .then(r=>r.ok?r.json():null).then(L=>{if(!L||!L.length)return;
   z.innerHTML=L.map(x=>`<article class="pub-a cadre"><time datetime="${iso(x.publie_le)}">${jour(x.publie_le)}</time><h4>${esc(x.titre)}</h4>${x.contenu?String(x.contenu).split(/\n{2,}/).map(p=>`<p class="actu-tx">${esc(p).replace(/\n/g,"<br>")}</p>`).join(""):""}</article>`).join("")}).catch(()=>{});
})();
