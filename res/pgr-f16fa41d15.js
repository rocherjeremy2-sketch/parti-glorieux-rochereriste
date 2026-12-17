
/* Envoi des formulaires vers le compte PGR. Actif seulement sur le domaine du Parti. */
(function(){
 const H=location.hostname;if(!(/(^|\.)parti-glorieux-rochereriste\.fr$/.test(H)||window.PGR_ESSAI))return;
 const B="https://drcctfzkludeezasoido.supabase.co",K="sb_publishable_8Hfagm6807YcFt_ZiXot_g_BK7bxu4h";
 const uid=()=>{if(crypto.randomUUID)return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,"0")).join("");return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20)};
 const TYP={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/heic":"heic","application/pdf":"pdf"};
 const ext=f=>{const m=(f.name||"").match(/\.([a-z0-9]{1,6})$/i);return m?m[1].toLowerCase():(TYP[f.type]||"bin")};
 const blob=u=>{const[t,b]=u.split(",");const a=atob(b),o=new Uint8Array(a.length);for(let i=0;i<a.length;i++)o[i]=a.charCodeAt(i);return new Blob([o],{type:(t.match(/data:([^;]+)/)||[])[1]||"image/png"})};
 async function piece(form,dep,champ,i,f){const ch=form+"/"+dep+"/"+champ+"-"+(i+1)+"."+ext(f);
  const r=await fetch(B+"/storage/v1/object/depots/"+ch,{method:"POST",headers:{apikey:K,"Content-Type":f.type||"application/octet-stream","x-upsert":"false"},body:f});
  if(!r.ok)throw new Error("piece "+r.status);return{champ:champ,chemin:ch,nom:f.name||"",taille:f.size,type:f.type||""}}
 window.PGR_BROUILLON=function(o){return fetch(B+"/rest/v1/rpc/brouillon_adhesion",{method:"POST",keepalive:true,headers:{apikey:K,"Content-Type":"application/json"},body:JSON.stringify({p_id:o.id,p_email:o.mail,p_prenom:o.prenom||null,p_etape:o.etape||null,p_total:o.total||null,p_termine:!!o.termine})}).catch(()=>{})};
 window.PGR_BROUILLON_LIRE=async function(id){const r=await fetch(B+"/rest/v1/rpc/brouillon_lire",{method:"POST",headers:{apikey:K,"Content-Type":"application/json"},body:JSON.stringify({p_id:id})});if(!r.ok)return null;const j=await r.json();return j&&j[0]||null};
 window.PGR_ENVOI=async function(d,F){
  const form=d.formulaire==="morale"?"morale":"adhesion",dep=uid(),P=[];
  for(const champ of Object.keys(F||{})){const L=Array.isArray(F[champ])?F[champ]:[F[champ]];for(let i=0;i<L.length;i++)P.push(await piece(form,dep,champ,i,L[i]))}
  let sig=d.signature||null;
  if(sig&&/^data:image\//.test(sig)){const p=await piece(form,dep,"signature",0,blob(sig));P.push(p);sig="Signature dessinée : "+p.chemin}
  const R=Object.assign({},d);delete R.signature;delete R.commune_info;
  const ligne={id:dep,formulaire:form,invite:(form==="adhesion"&&window.PGR_INVITE&&window.PGR_INVITE())||undefined,email:String(d.mail||"").trim(),nom:d.nom||null,prenom:d.prenom||null,
   telephone:d.tel?((d.ind?d.ind+" ":"")+d.tel):null,commune:d.commune||null,commune_info:d.commune_info||null,reponses:R,signature:sig,pieces:P};
  const r=await fetch(B+"/rest/v1/depots",{method:"POST",headers:{apikey:K,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(ligne)});
  if(!r.ok)throw new Error("depot "+r.status);return{id:dep}};
})();
