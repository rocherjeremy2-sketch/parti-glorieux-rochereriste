
{
/* thème clair / sombre : il change tout seul au lever et au coucher du soleil */
setInterval(()=>{try{PGR_THEME_POSE()}catch(e){}},60000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)try{PGR_THEME_POSE()}catch(e){}});
try{const c=new URLSearchParams(location.search).get("invite");if(c&&/^[A-Za-z2-9]{8}$/.test(c))localStorage.setItem("pgr_invite",c.toUpperCase())}catch(e){}
window.PGR_INVITE=()=>{try{const c=localStorage.getItem("pgr_invite");return c&&/^[A-Z2-9]{8}$/.test(c)?c:null}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NC="Non communiqué";
const SY={chef:'<span class="sym s1">✯</span>',prov:'<span class="sym s0">✵</span>',cite:'<span class="sym s2">✧</span>'};
const $=id=>document.getElementById(id);

/* ---------- apparitions au défilement ---------- */
const vu=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vu");vu.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px",threshold:.08});
const observe=r=>(r||document).querySelectorAll(".apparait:not(.vu)").forEach(el=>vu.observe(el));

/* ---------- Institutions ---------- */
const O=[
 {id:"dgc",num:"II",nom:"Directeur Général des Conseils",dr:"dgc",l:[["Constitution","Titre II, Articles 10 à 22."],["Fonctions","Président du Parti Glorieux Rocherériste, Vergo-rix [Territoriale]."],["Nom","Monsieur ROCHER Jérémy Estéban [ Fondateur du Parti Glorieux Rocherériste | Constituant Originaire de la Constitution Partisane | Penseur Idéologique Originaire de l'Idéologie Rocherériste | 《 Uelnamon | Rang I 》]."]]},
 {ens:"Composés des Membres de Trois Organes ainsi que des Titulaires des Grandes Dignités du Parti"},
 {id:"honneurs",num:"III",nom:"Titulaires des Grands Honneurs du Parti",l:[["Constitution","Titre III, Article 23."],["Attribution","Membres du Grand Conseil."]]},
 {id:"dsa",num:"III",nom:"Directrice Suprême d'Administration",dr:"dsa",l:[["Constitution","Titre III, Articles 36 à 41."],["Fonctions","Fait appliquer la Politique du Directeur Général des Conseils."],["Nom","Madame ROUSSEAU Alexandra [ 《 Haut Caltu-Vellauni | Rang II 》]."]]},
 {id:"supreme",num:"III",nom:"Conseil Suprême",dr:"supreme",l:[["Constitution","Titre III, Articles 26|1-1 à 26|3-4 et 27."],["Composition institutionnelle","Un Président et Trois Sections de sept Membres."],["Président","Nommé pour un an par le Directeur Général des Conseils parmi les Conseillers Suprêmes."],["Membres","Trois catégories, le Conseil se renouvelle par moitié tous les trois ans. Vingt-deux Membres."],["Fonctions par sections","Une ayant l'Initiative en matière des Livres du Codex Partisan et des Propositions de Programme. Une chargée de veiller au Respect des Protocoles. Une chargée de la Gestion des Registres."],["Fonctions globales","Dénoncer le Non-Respect des Normes Supérieures. Régit les 《Concilium-consulte》."]]},
 {id:"respect",num:"III",nom:"Conseil de Respect de l'Idéal Idéologique",dr:"respect",l:[["Constitution","Titre III, Articles 28 à 35|2."],["Composition institutionnelle","Douze membres et aucun Président."],["Fonction","Garantir la pureté Idéologique du Parti et son accord avec l'Idéologie voulue au temps de sa création."]]},
 {id:"dignites",num:"III",nom:"Titulaires des Grandes Dignités du Parti",l:[["Constitution","Titre III, Articles 24 et 25."],["Attribution","Membres du Grand Conseil Privé."],["Composition institutionnelle","Trois Organes. Le Président du Conseil de Défense. Le Haut-Dignitaire de la Garde Partisane. Les six Vergo-brets de Province."]]},
 {ens:"Organe d'information du Directeur Général des Conseils."},
 {id:"choisi",num:"IV",nom:"Conseil Choisi",dr:"choisi",l:[["Constitution","Titre IV, Articles 42 à 50."],["Membres","Deux catégories, les Membres de Prestige et les Membres Auditeurs. Tout membre du Conseil Choisi, est Membre de ce conseil sous secret de Fonction."],["Fonctions","Conseil dont les Membres sont choisis par le Directeur Général des Conseils pour sa mise en Information générale."]]},
 {ens:"Institutions permettant l'établissement des Programmes politiques des Membres du Parti Glorieux Rocherériste occupant des Fonctions au sein de l'État Français, la mise en place des textes législatifs intra et extra partisans."},
 {id:"parlement",num:"V",nom:"Le Parlement",dr:null,l:[["Constitution","Titre V, Articles 51 à 58|3."],["Composition institutionnelle","Trois Organes, le Conseil d'Étude des Propositions Politiques et Propositions de Lois, qui reçoit les Propositions de trois autres institutions pour les condenser en deux propositions, transférées ensuite à la seconde institution, l'Assemblée Partisane, qui débat sur celles-ci et la transfère ensuite à la Dernière, le Conseil de Validation des Propositions de Lois et Propositions Politiques."]]},
 {ens:"Institutions permettant la reconnaissance des différentes branches de la société Française au sein du Parti Glorieux Rocherériste pour sa mise en information."},
 {id:"populaires",num:"VI",nom:"Conseils du Peuple : Conseils Populaires",dr:"peuple",l:[["Constitution","Titre VI, Articles 59 à 61|7."],["Composition institutionnelle","Un Conseil Populaire par Province."],["Président","Nommé par le Directeur Général des Conseils parmi ses Membres."],["Membres","Un Nombre de Membres proportionné à l'étendue de la Population de chaque Province, composés des délégués des Conseils par Branches."],["Fonction","Rend compte des besoins de la France, des Français et des différentes couches sociales."]]},
 {id:"branches",num:"VI",nom:"Conseils par Branches",dr:"branches",ban:true,l:[["Constitution","Titre VI, Article 62 et suivants."],["Composition institutionnelle","Un par métiers ou Branches Sociales."],["Membres","Tout membre du parti pouvant justifier son appartenance à cette Branche."],["Fonction","Rend compte des besoins précis de Branches sociales et professionnelles de la France."]]},
 {ens:"Ensembles de Conseils et Concilium permettant la réalisation pratique des Grandes Volontés et Lignes Directrices voulues par le Directeur Général des Conseils. Leurs Présidents forment le Conseil de Gouvernance, présidé par la Directrice Suprême d'Administration."},
 {id:"ri",num:"VII",nom:"Concilium des Relations Internationales",dr:"ri",l:[["Constitution","Titre VII, Articles 67|1 à 67|7."],["Composition institutionnelle","Un Président qui détermine la taille de l'Organe."],["Fonction","Valoriser l'image du Parti Glorieux Rocherériste à l'étranger, permettre de bonnes relations entre le Parti et de potentielles puissances étrangères."],["Membres","Des experts dans des zones géographiques déterminées."],["Président","Nommé par le Directeur Général des Conseils parmi ses Membres."]]},
 {id:"finances",num:"VII",nom:"Conseil des Finances et des Fonds",dr:"finances.png",l:[["Constitution","Titre VII, Articles 68|1 à 68|10."],["Composition institutionnelle","Un Président et douze Membres."],["Président","La Directrice Suprême d'Administration est Présidente du Conseil des Finances et des Fonds."],["Membres","Des experts en Finances, divisés en plusieurs catégories en fonction des besoins de l'Organe."],["Fonction","Gérer les Finances ainsi que les investissements du Parti Glorieux Rocherériste. Établir les moyens Financiers de chaque Organe et chaque institution du Parti."]]},
 {id:"effort",num:"VII",nom:"Conseil de l'Effort Patriotique",dr:"effort",l:[["Constitution","Titre VII, Articles 69|1-1 à 69|5-3."],["Composition institutionnelle","Un Président qui détermine la taille de l'Organe."],["Fonction","Organe veillant à la bonne tenue du Parti Glorieux Rocherériste, aux procédures, aux délais, et au Codex Partisan. Seul Organe, non-directoire, pouvant exclure un membre pour ses actions."],["Président","Le Directeur Général des Conseils le nomme parmi trois membres proposés par le Conseil."]]},
 {id:"defense",num:"VII",nom:"Conseil de Défense",dr:"defense",l:[["Constitution","Titre VII, Articles 70|1 à 70|8 pour le Conseil de Défense et 71|1 et 71|2 pour la Garde Partisane."],["Composition institutionnelle","Un Conseil avec un Président et une Garde avec un Haut-Dignitaire."],["Fonction","Organe veillant à la Protection des sièges du Parti Glorieux Rocherériste, des événements organisés par le Parti Glorieux Rocherériste et en la Protection des personnalités les plus importantes du Parti."],["Président","Nommé par le Directeur Général des Conseils."]]},
 {id:"propagation",num:"VII",nom:"Conseil de la Propagation et de la Communication",dr:"propagation",l:[["Constitution","Titre VII, Articles 72|1 à 72|4."],["Composition institutionnelle","Un Président et deux Organes inférieurs, un spécialisé dans le Recrutement de Membres et l'autre dans la Communication."],["Membres","Composé de vingt-deux Membres, onze par Section."],["Fonction","Valoriser l'image du Parti Glorieux Rocherériste à l'intérieur du Territoire Français, Diffuser et faire propager l'Idéologie Rocherériste au sein de la Population, montrer la Grandeur et la Gloire du Parti et assurer le Recrutement de nouveaux Membres."]]}
];
const NATURE={honneurs:["e-inst","Institution réunissant plusieurs Organes"],dignites:["e-sous","Sous-Institution réunissant plusieurs Organes"],parlement:["e-app","Appellation d'ensembles d'Organes"]};
$("organes").innerHTML=O.map((o,oi)=>{if(o.ens)return`<p class="ensemble apparait" data-ed="i-ens-${oi}">${esc(o.ens)}</p>`;const dl=`<dl>${o.l.map((x,xi)=>`<dt data-ed="i-${o.id}-t${xi}">${esc(x[0])}</dt><dd data-ed="i-${o.id}-v${xi}">${esc(x[1])}</dd>`).join("")}</dl>`;
  if(!o.dr&&NATURE[o.id]){const[k,t]=NATURE[o.id];return`<article class="organe ens ${k} cadre apparait" id="o-${o.id}"><div class="bandeau"><span class="num">${esc(o.num)}</span><h3 data-ed="i-${o.id}-nom">${esc(o.nom)}</h3></div><p class="nature"><i></i>${esc(t)}</p><div class="corps">${dl}</div></article>`}
  return`<article class="organe cadre apparait" id="o-${o.id}"><div class="dr">${o.dr?`<img src="img/dr-${o.dr.includes(".")?o.dr:o.dr+".jpg"}"${o.dr==="finances.png"?' class="tri"':""} alt="Drapeau : ${esc(o.nom)}" loading="lazy">`:`<div class="vide"><img loading="lazy" decoding="async" src="img/logo.png" alt="">Drapeau en cours</div>`}</div><div><h3><span class="num">${esc(o.num)} |</span><span data-ed="i-${o.id}-nom">${esc(o.nom)}</span></h3>${dl}</div></article>`}).join("");
{const G=[];O.forEach(o=>{if(o.ens)return;if(!G.length||G[G.length-1].h.num!==o.num)G.push({h:o,l:[]});else G[G.length-1].l.push(o)});
  const TITRES={II:"Du Directeur Général des Conseils",III:"Des Titulaires des Grands Honneurs du Parti",IV:"Du Conseil Choisi",V:"Du Parlement et du Législatif",VI:"Des Conseils du Peuple",VII:"Des Conseils Spéciaux"};
  $("somm-liste").innerHTML=G.map(g=>`<div class="sg"><p class="sg-t"><b>Titre ${esc(g.h.num)}</b>${esc(TITRES[g.h.num]||"")}</p>${[g.h].concat(g.l).map(o=>`<a href="#o-${o.id}">${esc(o.nom)}</a>`).join("")}</div>`).join("");}
const LI={"dgc":[["Nomme et révoque les Titulaires des Grandes Dignités","dignites","Art. 25"],["Nomme le Président du Conseil Suprême","supreme","Art. 26|1-2"],["Nomme et révoque les conseillers du Conseil de Respect de l'Idéal Idéologique","respect","Art. 29"],["Nomme les Conseillers choisis de Prestige et désigne les Auditeurs","choisi","Art. 45|1 et 46|1"],["Nomme les membres du Conseil d'Étude et du Conseil de Validation, ainsi que le Président de l'Assemblée Partisane","parlement","Art. 55|1, 56|3 et 57|1"],["Fixe le nombre de Délégués par Branche","branches","Art. 62|3"],["Nomme le Président du Concilium des Relations Internationales","ri","Art. 67|2"],["Nomme le Président du Conseil de l'Effort Patriotique","effort","Art. 69|3"],["Nomme et révoque le Président du Conseil de Défense","defense","Art. 70|2"],["Choisit les présidents des entités du Conseil de la Propagation et de la Communication","propagation","Art. 72|3"],["Peut dissoudre tout conseil, après consultation du Conseil Choisi et de la Directrice Suprême d'Administration",["choisi","dsa"],"Art. 20|2"]],"honneurs":[["Le Grand Conseil de la Légion Partisane est présidé par le Directeur Général des Conseils","dgc","Art. 23"]],"dsa":[["Préside le Conseil de Gouvernance, où siègent les Présidents des Conseils Spéciaux",["ri","finances","effort","propagation"],"Art. 65 et 66"],["Présidente du Conseil des Finances et des Fonds","finances","Art. 68|4"],["Consultée par le Directeur Général des Conseils avant la dissolution d'un conseil","dgc","Art. 20|2"],["Peut demander une séance exceptionnelle du Conseil de Validation","parlement","Art. 57|2-2"],["Peut opposer son veto à une saisine du Conseil de l'Effort Patriotique","effort","Art. 69|5-3"]],"supreme":[["Compte des membres proposés par le Conseil Populaire","populaires","Art. 26|1-1"],["Ces membres sont approuvés par le Conseil de Respect de l'Idéal Idéologique","respect","Art. 26|1-1"],["Son Président est nommé par le Directeur Général des Conseils","dgc","Art. 26|1-2"],["Porte ses délibérations au Directeur Général des Conseils et au Conseil Choisi",["dgc","choisi"],"Art. 26|2"],["Ses propositions sont condensées par le Conseil d'Étude du Parlement","parlement","Art. 55|2"]],"respect":[["Ses conseillers sont nommés et révoqués par le Directeur Général des Conseils","dgc","Art. 29"],["Approuve les membres du Conseil Suprême proposés par le Conseil Populaire","supreme","Art. 26|1-1"],["Contrôle la conformité idéologique des actes de l'Organisation Territoriale et des Administrations","territoire","Art. 30"],["Communique toute dérive idéologique au Conseil Choisi","choisi","Art. 33"]],"dignites":[["Nommés et révoqués par le Directeur Général des Conseils","dgc","Art. 25"],["Comprennent le Président du Conseil de Défense et le Haut-Dignitaire de la Garde","defense","Art. 24"],["Comprennent les Vergo-brets des Provinces","territoire","Art. 24"]],"choisi":[["Conseiller direct du Directeur Général des Conseils, à qui il transmet l'information","dgc","Art. 42 et 47"],["Tout Organe Partisan a envers lui une Obligation d'Information",["supreme","respect","populaires","parlement","ri","finances","effort","defense","propagation"],"Art. 47"],["Remet la liste des membres potentiels du Conseil de Validation","parlement","Art. 57|1"],["Assure la Régence","dgc","Art. 15|6 et 16|1"],["Est présent au travail annuel du Conseil de Défense","defense","Art. 70|3"]],"parlement":[["Les membres du Conseil d'Étude et du Conseil de Validation sont nommés par le Directeur Général des Conseils","dgc","Art. 55|1 et 57|1"],["Le Conseil d'Étude condense les propositions, dont celles du Conseil Suprême","supreme","Art. 55|2"],["L'Assemblée Partisane compte des membres issus du Conseil Populaire et de l'Organisation Territoriale",["populaires","territoire"],"Art. 56|1"],["Un projet ayant une incidence sur le budget requiert l'avis d'un Vergo-bret de province","territoire","Art. 54"],["Le Conseil des Finances et des Fonds peut annuler une proposition jugée économiquement irréaliste","finances","Art. 68|8"],["Le Conseil Choisi remet la liste des membres potentiels du Conseil de Validation","choisi","Art. 57|1"]],"populaires":[["Propose des membres du Conseil Suprême","supreme","Art. 26|1-1"],["Composé des délégués des Conseils par Branches","branches","Art. 61|2"],["Son Président rend compte au Conseil Choisi","choisi","Art. 61|3"],["Cent membres de l'Assemblée Partisane en sont issus","parlement","Art. 56|1"]],"branches":[["Délèguent leurs membres au Conseil Populaire","populaires","Art. 61|2"],["Le nombre de Délégués par Branche est fixé par le Directeur Général des Conseils","dgc","Art. 62|3"]],"ri":[["Son Président est nommé par le Directeur Général des Conseils","dgc","Art. 67|2"],["Son Président siège au Conseil de Gouvernance","dsa","Art. 65"],["Dirige la politique étrangère durant la Régence du Conseil Choisi","choisi","Art. 67|4"]],"finances":[["Présidé par la Directrice Suprême d'Administration","dsa","Art. 68|4"],["Peut annuler ou développer des propositions au sein des organes parlementaires","parlement","Art. 68|8 et 68|9"]],"effort":[["Son Président est nommé par le Directeur Général des Conseils","dgc","Art. 69|3"],["Toute saisine est sujette au veto du Directeur Général des Conseils ou de la Directrice Suprême d'Administration",["dgc","dsa"],"Art. 69|5-3"],["Son Président siège au Conseil de Gouvernance","dsa","Art. 65"]],"defense":[["Son Président est nommé et révoqué par le Directeur Général des Conseils","dgc","Art. 70|2"],["Son Président et le Haut-Dignitaire de la Garde sont Titulaires des Grandes Dignités","dignites","Art. 24"],["Rend compte au travail annuel, en présence du Conseil Choisi","choisi","Art. 70|3"]],"propagation":[["Les présidents de ses entités sont choisis par le Directeur Général des Conseils","dgc","Art. 72|3"],["Son Président siège au Conseil de Gouvernance","dsa","Art. 65"]]};
const NOMS={territoire:"Organisation Territoriale"};O.forEach(o=>{if(o.id)NOMS[o.id]=o.nom});
const cibles=x=>Array.isArray(x)?x:[x];
const LIE={};const ajoute=(a,b)=>{(LIE[a]=LIE[a]||new Set()).add(b)};
Object.entries(LI).forEach(([o,l])=>l.forEach(r=>cibles(r[1]).forEach(c=>{if(c!==o){ajoute(o,c);ajoute(c,o)}})));
O.forEach(o=>{if(!o.id||!LI[o.id])return;const a=$("o-"+o.id).querySelector(":scope>div:last-child");a.insertAdjacentHTML("beforeend",`<details class="liens"><summary><h5>Liens constitutionnels</h5><span class="nb">${LI[o.id].length}</span></summary><ul>${LI[o.id].map(r=>`<li><button type="button" data-v="${cibles(r[1]).join(" ")}"><span>${esc(r[0])}</span><small>${esc(r[2])}</small></button></li>`).join("")}</ul></details>`)});
$("organes").addEventListener("click",ev=>{const b=ev.target.closest(".liens button");if(!b)return;const v=b.dataset.v.split(" ")[0];if(v==="territoire"){allerA("territoire");return}flash("o-"+v)});
$("organes").addEventListener("pointerover",ev=>{const b=ev.target.closest(".liens button");document.querySelectorAll(".organe.cible").forEach(x=>x.classList.remove("cible"));if(b)b.dataset.v.split(" ").forEach(v=>{const f=$("o-"+v);if(f)f.classList.add("cible")})});
/* zones du schéma, relevées au pixel près dans l'image d'origine (en %) */
const Z=[["choisi", 5.06, 0.5, 9.81, 4.76], ["dgc", 31.56, 0.5, 21.06, 4.76], ["dgc", 52.56, 0.5, 6.19, 4.76], ["honneurs", 0.06, 16.92, 9.69, 8.52], ["honneurs", 15.38, 16.92, 59.31, 5.14], ["respect", 15.38, 21.93, 14.25, 8.77], ["supreme", 29.56, 21.93, 7.81, 8.77], ["dsa", 37.31, 21.93, 15.31, 8.77], ["dignites", 52.56, 22.06, 22.12, 5.14], ["dignites", 88.0, 22.31, 9.75, 8.52], ["dignites", 52.56, 27.07, 6.88, 8.02], ["dignites", 59.38, 27.07, 6.69, 8.02], ["t-vergo", 65.94, 31.33, 8.81, 7.27], ["t-blp", 74.69, 31.33, 10.75, 7.27], ["t-cdl", 65.94, 38.47, 8.81, 3.51], ["populaires", 15.38, 41.35, 14.12, 4.89], ["branches", 15.38, 46.12, 14.12, 5.39], ["finances", 35.0, 46.62, 11.69, 8.52], ["defense", 46.62, 46.62, 10.88, 4.39], ["t-bretus", 65.94, 47.62, 8.81, 5.26], ["t-blt", 74.69, 47.62, 10.75, 7.27], ["defense", 46.62, 50.88, 10.88, 4.26], ["t-accordeur", 65.94, 54.76, 8.81, 5.27], ["t-blc", 74.69, 54.76, 10.75, 7.27], ["g-gouv", 35.06, 56.77, 22.31, 5.64], ["parlement", 15.38, 63.66, 14.12, 13.16], ["ri", 37.25, 64.79, 20.25, 6.52], ["effort", 37.25, 71.93, 20.25, 6.27], ["parlement", 15.38, 76.69, 14.12, 5.26], ["propagation", 37.25, 79.07, 20.25, 6.52], ["parlement", 15.38, 81.83, 14.12, 13.28], ["propagation", 37.25, 85.46, 10.06, 7.02], ["propagation", 47.25, 85.46, 10.25, 7.02], ["g-peuple", 15.5, 36.72, 13.88, 4.64], ["parlement", 15.5, 59.15, 13.63, 4.51], ["territoire", 66.06, 27.32, 18.94, 4.01], ["g-speciaux", 35.06, 41.85, 22.38, 4.76], ["t-ctl", 65.94, 52.88, 8.81, 1.88], ["t-cl", 65.94, 60.03, 8.81, 1.88], ["hautecour", 68.75, 0.0, 14.88, 4.89], ["exceptionnels", 35.0, 94.99, 22.56, 5.01]];
const NOMG={territoire:"Organisation Territoriale","g-peuple":"Conseils du Peuple","g-speciaux":"Conseils Spéciaux","g-gouv":"Conseil de Gouvernance",hautecour:"Haute Cour Partisane",exceptionnels:"Conseils Exceptionnels","t-vergo":"Vergo-bret de Province","t-blp":"Bratu-Labaros de Province","t-cdl":"Camno-Dunon-Labaros","t-bretus":"Bretus de Terre","t-ctl":"Camno-Touta-Labaros","t-blt":"Bratu-Labaros de Terre","t-accordeur":"Accordeur de Citée","t-cl":"Camno-Labaros","t-blc":"Bratu-Labaros de Citée"};
const sch=$("schema"),fd=sch.querySelector(".fd");
fd.insertAdjacentHTML("beforeend",Z.map(z=>{const[o,x,y,w,h]=z;return`<button type="button" class="zi" data-o="${o}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background-image:url(img/schema.png);background-size:${(1e4/w).toFixed(3)}% ${(1e4/h).toFixed(3)}%;background-position:${(x/(100-w)*100).toFixed(3)}% ${(y/(100-h)*100).toFixed(3)}%" aria-label="${esc(NOMG[o]||(O.find(q=>q.id===o)||{}).nom||o)}"></button>`}).join(""));
const zis=[...fd.querySelectorAll(".zi")];
/* hiérarchie lue sur le schéma : flèches et accolades (du supérieur vers le subordonné) ; ensembles : ce que chaque titre réunit */
const GRP={honneurs:["respect","supreme","dsa","dignites"],"g-peuple":["populaires","branches"],"g-speciaux":["finances","defense"],"g-gouv":["ri","effort","propagation"],territoire:["t-vergo","t-blp","t-cdl","t-bretus","t-ctl","t-blt","t-accordeur","t-cl","t-blc"],"t-prov":["t-vergo","t-blp","t-cdl"]};
const HIER=[["dgc","choisi"],["dgc","honneurs"],["honneurs","g-peuple"],["honneurs","parlement"],["dsa","g-speciaux"],["dsa","g-gouv"],["dignites","defense"],["t-prov","t-bretus"],["t-prov","t-blt"],["territoire","hautecour"]];
/* ensembles (appellations, institutions et sous-institutions du schéma) et rangées sans titre (accolade) */
const ENSK=new Set(["honneurs","dignites","parlement","g-peuple","g-speciaux","g-gouv","territoire","propagation","hautecour","exceptionnels"]),RANGEE=new Set(["t-prov"]),APPEL=new Set(["g-peuple","g-speciaux","parlement","territoire","t-prov"]);
const PAR={},ENF={},DANS={};const lien=(a,b)=>{(ENF[a]=ENF[a]||new Set()).add(b);(PAR[b]=PAR[b]||new Set()).add(a)};
HIER.forEach(([a,b])=>lien(a,b));Object.entries(GRP).forEach(([g,m])=>m.forEach(x=>{lien(g,x);(DANS[x]=DANS[x]||new Set()).add(g)}));
const ferme=(x,M)=>{const r=new Set(),f=[...(M[x]||[])];while(f.length){const y=f.pop();if(!r.has(y)){r.add(y);(M[y]||[]).forEach(z=>f.push(z))}}return r};
const RANG={choisi:9,echoisi:9,membre:8,ens:7,sup:5,inf:4,lien:3,ind:2};
const etats=o=>{const E={},pose=(x,e)=>{if(!E[x]||RANG[e]>RANG[E[x]])E[x]=e};
  const M=GRP[o]||[],S=[o,...M];pose(o,ENSK.has(o)?"echoisi":"choisi");M.forEach(x=>pose(x,"membre"));
  const cont=new Set();S.forEach(x=>(DANS[x]||[]).forEach(g=>{if(!S.includes(g)){cont.add(g);pose(g,"ens")}}));
  const anc=new Set(),des=new Set();S.forEach(x=>{ferme(x,PAR).forEach(y=>anc.add(y));ferme(x,ENF).forEach(y=>des.add(y))});
  const supD=new Set(),infD=new Set();
  (PAR[o]||[]).forEach(y=>{if(!cont.has(y))supD.add(y)});(ENF[o]||[]).forEach(y=>{if(!S.includes(y))infD.add(y)});
  cont.forEach(g=>{(PAR[g]||[]).forEach(y=>{if(!cont.has(y))supD.add(y)});if(RANGEE.has(g))(ENF[g]||[]).forEach(y=>{if(!S.includes(y)&&!GRP[g].includes(y))infD.add(y)})});
  (LIE[o]||[]).forEach(y=>{if(S.includes(y))return;if(anc.has(y))supD.add(y);else if(des.has(y))infD.add(y);else pose(y,"lien")});
  supD.forEach(y=>pose(y,"sup"));infD.forEach(y=>pose(y,"inf"));
  anc.forEach(y=>pose(y,"ind"));des.forEach(y=>pose(y,"ind"));
  /* une appellation (bandeau noir) ou une rangée n'est qu'un nom : le lien vaut pour chacun de ses organes ; une institution agit comme un tout */
  Object.keys(GRP).forEach(g=>{const e=E[g];if(APPEL.has(g)&&(e==="sup"||e==="inf"||e==="lien"||e==="ind"))GRP[g].forEach(x=>pose(x,e))});
  return E};
const ETATS=["choisi","echoisi","membre","ens","sup","inf","lien","ind"];
/* dans un ensemble dessiné avec ses organes, le titre (rangée du haut) est l'ensemble, le reste ses organes */
{const H={};Z.forEach(([o,,y])=>{H[o]=Math.min(H[o]??99,y)});zis.forEach((b,i)=>{b.dataset.r=Z[i][2]<=H[Z[i][0]]+.5?"t":"m";b.dataset.k=ENSK.has(Z[i][0])&&b.dataset.r==="t"?"e":"o"})}
const zon=o=>{sch.classList.toggle("survol",!!o);sch.classList.toggle("s-ens",!!o&&ENSK.has(o));sch.classList.toggle("s-org",!!o&&!ENSK.has(o));const E=o?etats(o):{};zis.forEach(b=>{let e=E[b.dataset.o];if(e==="echoisi"&&b.dataset.r==="m")e="membre";ETATS.forEach(k=>b.classList.toggle("z-"+k,e===k))})};
fd.addEventListener("pointerover",ev=>{const b=ev.target.closest(".zi");zon(b?b.dataset.o:null)});
let choisiO=null;fd.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")zon(null)});
fd.addEventListener("focusin",ev=>{const b=ev.target.closest(".zi");if(b)zon(b.dataset.o)});
fd.addEventListener("focusout",()=>zon(null));
fd.addEventListener("click",ev=>{const b=ev.target.closest(".zi");if(!b){if(TACTILE){choisiO=null;zon(null)}return}if(TACTILE&&choisiO!==b.dataset.o){choisiO=b.dataset.o;zon(choisiO);return}choisiO=null;if(b.dataset.o==="territoire"||b.dataset.o.startsWith("t-")){allerA("territoire");return}const OUV={"g-peuple":"populaires","g-speciaux":"finances","g-gouv":"dsa"};flash("o-"+(OUV[b.dataset.o]||b.dataset.o))});

/* ---------- Provinces, Terres, Cités ---------- */
const PROV=[
 {id:"franc",nom:"Province Franc",num:"I",emb:"franc"},
 {id:"gauloise",nom:"Province Gauloise",num:"II",emb:"gaule"},
 {id:"transalpine",nom:"Province Transalpine",num:"III",emb:"transalpine"},
 {id:"corse",nom:"Province Corse",num:"IV",emb:"corse"},
 {id:"aquitaine",nom:"Province Aquitaine",num:"V",emb:"aquitaine"},
 {id:"bretonne",nom:"Province Bretonne",num:"VI",emb:"bretonne"}];
$("liste-prov").innerHTML=PROV.map(p=>`<li><a href="#${p.id}" data-t="${p.id}"><b>${p.num}</b><span>| La ${esc(p.nom)}</span></a></li>`).join("");

const T=[
 {id:"arvernes",lt:"Arverne",titre:"Terre Arverne",chef:{nom:"de CLERMONT-FERRAND",g:"Nemossos",bl:"Arverne"},cites:["d'Ambert","de Vichy","d'Aurillac"]},
 {id:"velaves",lt:"Velave",titre:"Terre Velave",chef:{nom:"de LOUDES",g:"Ruessio",bl:"Velave",prov:true,acc:"Monsieur ROCHER Jérémy Estéban"},cites:["du Puy-en-Velay"]},
 {id:"gabales",lt:"Gabale",titre:"Terre Gabale",chef:{nom:"de MENDE",g:"Anderitum",bl:"Gabale"},cites:["de Florac"]},
 {id:"lemovices",lt:"Lémovices",titre:"Terre Lémovice",chef:{nom:"de SORNAC",g:"Sornacum",bl:"Lémovice"},cites:["de Guéret","de Tulle"]},
 {id:"turonnes",lt:"Turonne",titre:"Terre Turonne",chef:{nom:"d'AMBOISE",g:"Ambacia",bl:"Turonne"},cites:["de Tours","de Joué-lès-Tours"]},
 {id:"bituriges",lt:"Biturige",titre:"Terre Biturige",chef:{nom:"de BOURGES",g:"Avarikon",bl:"Biturige"},cites:["de Châteauroux","de Nevers","de Montluçon"]},
 {id:"eduens",lt:"Eduenne",titre:"Terre Eduen Bourguignonne",terre:"Eduen",chef:{nom:"d'AUXERRE",g:"Autessiodurum",bl:"Eduen"},cites:["de Montbard","de Chalon"]},
 {id:"ambarres",lt:"Ambarre",titre:"Terre Ambarre",chef:{nom:"d'ANNECY",g:"Boutae",bl:"Ambarre"},cites:["de Collonges","de Bourg-en-Bresse"]},
 {id:"segusiaves",lt:"Ségusiave",titre:"Terre Ségusiave",chef:{nom:"de LYON",g:"Lugdunum",bl:"Ségusiave"},cites:["de Saint-Étienne","de Villefranche"]},
 {id:"sequanes",lt:"Séquane",titre:"Terre Séquanes Bourguignonne",terre:"Séquanes",chef:{nom:"du GEX",g:"Gaesium",bl:"Séquanes"},cites:["de Saint-Claude","de Belfort","de Besançon"]},
 {id:"mandubiens",lt:"Mandubien",titre:"Terre Mandubien Bourguignonne",terre:"Mandubien",chef:{nom:"de BAIGNEUX",g:"Banniacum",bl:"Mandubien"},cites:[]}];
const CI=[{"i":1,"t":"arvernes","n":"de CLERMONT-FERRAND","f":"arvernes-0","b":[40.4,42.005,13.533,42.186]},{"i":2,"t":"arvernes","n":"d'Ambert","f":"arvernes-1","b":[48.333,55.736,12.467,26.468]},{"i":3,"t":"arvernes","n":"de Vichy","f":"arvernes-2","b":[45.067,29.539,15.733,28.546]},{"i":4,"t":"arvernes","n":"d'Aurillac","f":"arvernes-3","b":[36.133,63.144,10.133,21.409]},{"i":5,"t":"velaves","n":"de LOUDES","f":"velaves-4","b":[52.2,67.299,13.667,25.294]},{"i":6,"t":"velaves","n":"du Puy-en-Velay","f":"velaves-5","b":[58.0,64.499,13.4,16.26]},{"i":7,"t":"gabales","n":"de MENDE","f":"gabales-6","b":[47.667,77.778,14.6,15.808]},{"i":8,"t":"gabales","n":"de Florac","f":"gabales-7","b":[50.267,86.54,11.133,13.46]},{"i":9,"t":"lemovices","n":"de SORNAC","f":"lemovices-8","b":[35.467,42.547,7.8,33.875]},{"i":10,"t":"lemovices","n":"de Guéret","f":"lemovices-9","b":[23.267,39.476,17.8,18.609]},{"i":11,"t":"lemovices","n":"de Tulle","f":"lemovices-10","b":[23.933,53.839,13.067,25.745]},{"i":12,"t":"turonnes","n":"d'AMBOISE","f":"turonnes-11","b":[19.6,13.64,8.4,11.563]},{"i":13,"t":"turonnes","n":"de Tours","f":"turonnes-12","b":[12.133,8.582,12.8,10.298]},{"i":14,"t":"turonnes","n":"de Joué-lès-Tours","f":"turonnes-13","b":[8.6,15.808,15.933,17.164]},{"i":15,"t":"bituriges","n":"de BOURGES","f":"bituriges-14","b":[32.333,19.693,11.467,15.628]},{"i":16,"t":"bituriges","n":"de Châteauroux","f":"bituriges-15","b":[22.0,20.054,15.6,21.319]},{"i":17,"t":"bituriges","n":"de Nevers","f":"bituriges-16","b":[34.667,5.601,17.333,39.024]},{"i":18,"t":"bituriges","n":"de Montluçon","f":"bituriges-17","b":[34.4,33.243,12.4,13.279]},{"i":19,"t":"eduens","n":"d'AUXERRE","f":"eduens-18","b":[46.2,2.168,10.933,26.468]},{"i":20,"t":"eduens","n":"de Montbard","f":"eduens-19","b":[54.333,1.716,14.8,25.294]},{"i":21,"t":"eduens","n":"de Chalon","f":"eduens-20","b":[49.467,18.88,29.533,27.281]},{"i":22,"t":"ambarres","n":"d'ANNECY","f":"ambarres-21","b":[81.133,45.528,8.0,14.182]},{"i":23,"t":"ambarres","n":"de Collonges","f":"ambarres-22","b":[72.533,33.785,11.867,24.571]},{"i":24,"t":"ambarres","n":"de Bourg-en-Bresse","f":"ambarres-23","b":[70.467,31.617,7.6,22.313]},{"i":25,"t":"segusiaves","n":"de LYON","f":"segusiaves-24","b":[67.467,44.535,12.133,20.325]},{"i":26,"t":"segusiaves","n":"de Saint-Étienne","f":"segusiaves-25","b":[57.2,51.31,13.467,15.628]},{"i":27,"t":"segusiaves","n":"de Villefranche","f":"segusiaves-26","b":[57.733,41.915,13.067,18.067]},{"i":28,"t":"sequanes","n":"du GEX","f":"sequanes-27","b":[83.933,14.995,16.067,31.617]},{"i":29,"t":"sequanes","n":"de Saint-Claude","f":"sequanes-28","b":[77.133,13.279,16.6,30.804]},{"i":30,"t":"sequanes","n":"de Belfort","f":"sequanes-29","b":[84.4,0.0,13.267,15.989]},{"i":31,"t":"sequanes","n":"de Besançon","f":"sequanes-30","b":[76.6,7.498,14.867,21.59]},{"i":32,"t":"mandubiens","n":"de BAIGNEUX","f":"mandubiens-31","b":[63.6,0.542,10.333,20.416]}];
const TD={"br:osismes":[76,51.63,[[1,40.909,0.743,42.636,60.595],[2,0.364,9.789,53.455,52.54],[3,0.818,42.875,59.364,56.382],[4,59.545,7.807,40.091,60.967]]],"br:coriosolites":[76,57.73,[[5,4.284,0.444,58.523,91.111],[6,0.273,0.333,99.453,99.333]]],"br:redons":[76,80.47,[[7,0,0,100,100,"base"]]],"br:venetes":[76,38.32,[[8,0,0,100,100,"base"]]],"br:retz":[76,36.78,[[9,0,0,100,100,"base"]]],"br:andes":[76,62.29,[[10,40.129,2.667,33.476,42.909],[11,2.361,27.636,95.386,69.697]]],"br:aulerques":[76,56.36,[[12,1.818,18.956,97.364,60.84],[13,0.818,62.316,32.364,37.684],[14,38.909,1.022,56.818,36.436]]],"br:abricatuens":[76,42.8,[[15,0,0,100,100,"base"]]],"br:unelle":[55.54,84,[[16,0.181,0.111,68.966,99.889],[17,25.408,4.667,50.454,44.667],[18,59.347,46.444,40.29,44.222]]],"br:baiocasses":[76,63.91,[[19,1.312,7.333,98.688,92.667],[20,0.0,0.0,50.151,58.889]]],"br:lexoviens":[76,68.39,[[21,0,0,100,100,"base"]]],"ta:allobroges":[76,64.83,[[1,2.315,47.236,71.296,51.759],[2,60.648,2.513,36.806,42.965],[3,42.593,23.116,44.213,38.442]]],"ta:alpes":[65.22,84,[[4,51.02,65.011,45.683,32.506],[5,27.002,42.777,39.089,28.781],[6,3.297,27.427,44.427,27.878],[7,21.036,2.257,47.253,43.792]]],"ta:helviens":[76,80.94,[[8,3.195,51.389,82.748,45.556],[9,10.543,22.778,81.789,37.778],[10,46.645,2.778,49.84,38.889]]],"ta:voconces":[76,67.7,[[11,2.528,39.422,51.201,53.745],[12,15.424,2.628,33.628,57.162],[13,38.432,29.698,33.502,45.335],[14,34.387,43.89,62.832,53.482]]],"ta:cavares":[76,70.9,[[15,2.506,2.488,94.737,94.776]]],"ta:volques":[76,63.79,[[16,61.166,49.515,8.031,9.83],[17,36.304,2.427,52.365,41.99],[18,2.2,34.223,58.856,63.107]]],"ta:provence":[76,53.12,[[19,2.404,34.395,62.981,57.643],[20,65.385,25.478,31.971,53.185],[21,26.202,3.185,56.25,47.134],[22,25.962,50.318,61.298,46.178]]],"ta:phoceennes":[76,27.71,[[23,2.296,19.825,42.939,53.936],[24,68.772,5.831,28.932,58.601],[25,33.295,40.816,54.305,52.77]]],"ta:narbonnaise":[76,78.31,[[26,2.726,21.381,58.86,69.042],[27,54.399,2.227,43.123,51.002],[28,11.4,61.247,52.416,37.639]]],"ta:rutenes":[76,73.74,[[29,29.898,2.216,43.396,63.158],[30,2.322,50.693,64.296,38.227],[31,17.852,18.56,79.826,78.947]]],"ta:tectosages":[70.94,84,[[32,2.36,1.845,58.702,52.249],[33,47.788,26.759,49.558,49.712],[34,14.454,42.676,58.702,55.479]]],"g:ambarres":[76.0,72.74,[[22,55.539,51.429,36.632,48.286],[23,11.374,8.286,57.755,88.857],[24,0.443,0.0,38.109,79.571]]],"g:arvernes":[55.76,84.0,[[1,17.987,22.895,53.961,75.789],[2,49.679,47.895,49.893,47.632],[3,36.617,0.263,62.955,51.711],[4,1.285,61.316,39.4,38.289]]],"g:bituriges":[76.0,68.13,[[15,37.368,34.103,35.658,37.772],[16,4.211,36.005,48.816,50.679],[17,44.737,0.0,54.342,94.429],[18,43.026,67.255,39.474,32.065]]],"g:eduens":[76.0,67.2,[[19,7.5,4.408,28.289,56.474],[20,24.737,4.545,46.842,52.617],[21,16.579,40.083,83.026,59.504],[32,55.395,0.275,29.211,44.077]]],"g:gabales":[76.0,79.3,[[7,0.826,0.293,99.008,69.941],[8,18.182,39.443,75.868,59.384]]],"g:lemovices":[61.38,84.0,[[9,60.895,8.158,39.105,83.289],[10,0.973,0.395,87.549,45.789],[11,4.669,36.579,63.813,63.421]]],"g:mandubiens":[62.57,84.0,[[32,0.763,0.0,98.855,100.0]]],"g:segusiaves":[76.0,58.74,[[25,45.95,12.522,53.903,79.718],[26,0.295,38.624,59.499,61.376],[27,2.946,1.058,57.732,72.134]]],"g:sequanes":[61.97,84.0,[[28,31.792,32.895,67.052,67.105],[29,2.89,28.553,70.328,65.789],[30,34.682,0.263,54.528,33.816],[31,0.193,16.579,63.006,45.658]]],"g:turonnes":[76.0,65.0,[[12,57.018,20.886,42.544,46.677],[13,19.298,0.633,63.45,41.456],[14,17.69,29.272,64.181,68.671]]],"g:velaves":[76.0,75.51,[[5,0.847,10.921,71.328,89.079],[6,30.508,1.053,68.503,56.184]]],"f:alsace":[47.88,84.0,[[40,0.249,62.632,58.105,36.974],[41,19.95,0.0,74.813,44.605],[42,16.459,34.737,48.878,47.105]]],"f:aulerques":[76.0,68.22,[[16,25.526,21.031,47.368,27.68],[17,14.474,0.0,74.474,44.64],[18,11.842,35.55,84.474,56.445],[19,0.526,47.083,99.474,52.917]]],"f:carnutes":[76.0,74.46,[[12,26.462,20.395,71.866,76.053],[13,3.343,0.0,57.242,26.974],[14,0.836,19.474,43.175,43.816],[15,9.331,45.658,56.685,53.947]]],"f:champagne":[53.02,84.0,[[31,1.351,12.105,74.775,69.342],[32,21.847,0.395,33.784,35.263],[33,48.198,46.316,41.216,42.368],[34,50.901,60.921,48.423,38.553]]],"f:lorraine":[76.0,63.22,[[35,23.553,11.274,51.316,43.777],[36,3.816,0.732,37.105,65.154],[37,4.605,32.357,88.947,45.388],[38,13.158,37.628,86.053,62.225]]],"f:morins":[76.0,44.24,[[25,0.0,0.837,100.0,97.699],[26,23.158,37.866,55.658,58.368]]],"f:normandie":[76.0,52.39,[[20,16.842,40.989,77.237,58.834],[21,0.0,0.177,100.0,83.216]]],"f:paris":[76.0,67.85,[[1,0.395,30.15,38.684,59.618],[2,18.553,12.96,41.579,51.705],[3,41.974,12.96,39.079,57.844],[4,32.763,48.84,32.763,24.966],[5,39.474,68.076,11.579,19.509],[6,19.211,65.484,24.474,32.196],[7,48.026,27.967,33.158,67.394],[8,39.211,48.84,60.789,50.614]]],"f:picardie":[76.0,45.26,[[22,2.763,0.0,42.632,90.184],[23,33.553,37.832,33.816,61.554],[24,55.0,53.374,43.158,33.333]]],"f:senons":[76.0,49.61,[[9,0.263,33.582,76.974,33.955],[10,6.316,45.522,61.184,54.478],[11,47.895,0.0,51.711,90.299]]],"f:valois":[57.44,84.0,[[27,14.345,14.868,40.541,52.5],[28,53.846,0.0,42.827,33.553],[29,40.541,9.474,59.459,50.789],[30,0.0,51.447,61.538,48.421]]],"f:vosges":[76.0,65.63,[[39,0.263,0.0,99.737,99.154]]]};
const carteT=(p,t,alt)=>{const d=TD[p+":"+t];return `<div class="det zd" data-p="${p}" data-t="${t}" style="width:${d[0]}%;height:${d[1]}%"><img class="socle" src="img/td/${p}-${t}-base.png" alt="${alt}" loading="lazy"><div class="calques">${d[2].map(c=>`<img data-c="${c[0]}" src="img/td/${p}-${t}-${c[5]||c[0]}.png" alt="" loading="lazy" style="left:${c[1]}%;top:${c[2]}%;width:${c[3]}%;height:${c[4]}%">`).join("")}</div><div class="capt"></div></div>`};
const SK={"arvernes": 0.44, "velaves": 0.4, "gabales": 0.33, "lemovices": 0.44, "turonnes": 0.44, "bituriges": 0.44, "eduens": 0.41, "ambarres": 0.33, "segusiaves": 0.44, "sequanes": 0.44, "mandubiens": 0.44};
const ciDe=(t,n)=>(CI.find(c=>c.t===t&&c.n===n)||{}).i||0;
const ROM=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
const bloc=(k,titre,lignes,ci)=>`<div class="c"${ci?` data-c="${ci}"`:""}><div>${SY[k]}| Citée ${esc(titre)}</div>${lignes.map(l=>`<p>${Array.isArray(l)?esc(l[0])+" | "+esc(l[1]):esc(l)}</p>`).join("")}</div>`;
const ficheT=t=>{const c=t.chef,tn=t.terre||c.bl;const L=[["Nom Gaulois",c.g]];if(c.prov)L.push("Siège de la Province Gauloise.");L.push(`Siège de la Terre ${tn}.`,`Siège de la Citée ${c.nom}.`);if(c.prov)L.push("Bratu-Labaros de Gaule.");L.push(`Bratu-Labaros ${c.bl}.`);if(c.prov)L.push(["Vergo-bret de Gaule",NC]);L.push([`Bretus ${/^[AEIOUÉ]/.test(c.g)?"d'":"de "}${c.g}`,NC],[`Accordeur de la Citée ${c.nom}`,c.acc||NC]);
  return `<article class="fiche cadre" id="f-${t.id}"><div class="compo apparait"><img class="sil-t" style="--k:${Math.round(SK[t.id]*100)}%" src="img/s-${t.id}.png" alt="Silhouette de la ${esc(t.titre)}" loading="lazy">${carteT("g",t.id,"Carte de la "+esc(t.titre)+" et de ses Citées")}</div><div class="apparait" style="--d:.1s"><h4>Carte de la ${esc(t.titre)}</h4><div class="cm">${bloc(c.prov?"prov":"chef",c.nom,L,ciDe(t.id,c.nom))}${t.cites.map(n=>bloc("cite",n,[`Siège de la Citée ${n}.`,`Bratu-Labaros ${n}.`,[`Accordeur de la Citée ${n}`,NC]],ciDe(t.id,n))).join("")}</div></div></article>`};

const GAULE=`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-gaule.png" alt="Emblème de la Province Gauloise : le Sanglier"><h1 class="grave">Province Gauloise</h1><div class="filet"><i></i></div><p class="salut">Chers Partisans Gaulois,<br>Voici l'Organisation Territoriale de votre Province.</p><p>Vous trouverez ci-dessous une Carte de Gaule.</p></div>
<div class="band pierre"><div class="large intro-p texte">
<div class="tsec tg"><h2 class="grave" style="font-size:clamp(32px,3.8vw,48px)">L'Organisation Territoriale de la Province Gauloise.</h2><div class="filet"><i></i></div></div>
<p class="lettrine">Au sein de la Province Gauloise, l'on compte onze peuplades, celles-ci émanent des Temps anciens.</p>
<p>À la Différence des autres Provinces initialement Gauloises, le Peuple Gaulois de cette Province, n'a que très peu subi de brassage avec d'autres peuples, contrairement aux Transalpins se croisant aux Romains, aux Gaulois du Nord se croisant aux Francs donnant la Province Franc, en faisant alors son unicité. L'Emblème de cette province est le Sanglier et son incarnation est Vercingétorix.</p>
<p style="margin:0">Au sein de la Province Gauloise on dénombre alors, onze Terres. La Terre Arverne, la Terre Velave, la Terre Gabale, la Terre Ségusiave, la Terre Bituriges, la Terre Turonne ainsi que la Terre Ambarre étant des Terres émanant des Peuplades Gauloises Originelles uniques qu'elles représentent, tandis que les Terres Eduens Bourguignonne, Terres Séquanes Bourguignonne et les Terres Mandubiennes Bourguignonne, sont des Terres Gauloises abritant chacune une Peuplade Unique ayant été sous domination des Comtés et Duchés de Bourgogne.</p>
</div></div>
<div class="band"><div class="large carteduo">
<div class="cadre bl apparait"><div class="zone ga" id="z-ga"><img loading="lazy" decoding="async" class="socle" src="img/base-ga.png" alt=""><div class="calques"></div><div class="capt" role="img" aria-label="Carte de la Province Gauloise et de ses onze Terres"></div></div></div>
<div class="cote apparait" style="--d:.12s"><h3>Carte de la Province Gauloise</h3><p>Ainsi que ses Onze Terres.</p><div class="filet"><i></i></div>
<ol class="liste" id="liste-terres">${T.map((t,i)=>`<li><button type="button" data-t="${t.id}"><b>${ROM[i]}</b><span>| La Terre ${esc(t.lt)}</span></button></li>`).join("")}</ol><p class="leg">Chacune subdivisée en Citées</p></div></div></div>
<div class="band pierre"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée de la Province Gauloise</h2><div class="filet"><i></i></div><p>Précisant ses trente-deux Citées.</p></div>
<div class="large carteduo citesduo"><div class="cadre b"><div class="zone gc" id="z-gc"><img loading="lazy" decoding="async" class="socle" src="img/gaule-cites-op.png" alt="Carte détaillée de la Province Gauloise et de ses trente-deux Citées"><div class="calques">${CI.map(c=>`<img loading="lazy" decoding="async" data-c="${c.i}" data-t="${c.t}" src="img/c/${c.f}.png" alt="" style="left:${c.b[0]}%;top:${c.b[1]}%;width:${c.b[2]}%;height:${c.b[3]}%">`).join("")}</div><div class="capt" role="img" aria-label="Carte interactive des Citées"></div></div></div>
<ul class="cites" id="liste-cites">${T.map(t=>`<li><ul><li class="chef"><button type="button" data-c="${ciDe(t.id,t.chef.nom)}" data-f="${t.id}">${SY[t.chef.prov?"prov":"chef"]}| Citée ${esc(t.chef.nom)}&nbsp; [${esc(t.chef.g)}]</button></li>${t.cites.map(c=>`<li><button type="button" data-c="${ciDe(t.id,c)}" data-f="${t.id}">${SY.cite}| Citée ${esc(c)}</button></li>`).join("")}</ul></li>`).join("")}</ul></div></div>
<div class="band"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée des Terres de la Province Gauloise</h2><div class="filet"><i></i></div><p>Classées par Ordre Chronologique d'Adhésion à Vercingétorix</p></div>
<div class="large fiches">${T.map(ficheT).join("")}</div></div>`;

const CORSE_C=[["de Bastia"],["de Calvi"],["de Sartène"]];
const CORSE=`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-corse.png" alt="Emblème de la Province Corse : l'Aigle Impérial"><h1 class="grave">Province Corse</h1><div class="filet"><i></i></div><p class="salut">Chers Partisans Corses,<br>Voici l'Organisation Territoriale de votre Province.</p><p>Vous trouverez ci-dessous une Carte de Corse.</p></div>
<div class="band pierre"><div class="large intro-p texte">
<div class="tsec tg"><h2 class="grave" style="font-size:clamp(32px,3.8vw,48px)">L'Organisation Territoriale de la Province Corse.</h2><div class="filet"><i></i></div></div>
<p class="lettrine">La Province Corse se démarque des autres Provinces par sa Composition unique. Elle est à la fois une Province et une Terre.</p>
<p>L'Emblème de cette province est l'Aigle Impérial et son incarnation est Napoléon Bonaparte.</p>
<p style="margin:0">Au sein de la Province Corse on dénombre alors, une Terre et quatre Citées. La Terre Corse, subdivisée en la Citée [Siège de Province] d'AJACCIO, la Citée de Bastia, la Citée de Calvi ainsi que la Citée de Sartène.</p>
</div></div>
<div class="band"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte de la Province Corse</h2><div class="filet"><i></i></div></div>
<div class="large"><article class="fiche cadre"><div class="compo apparait" style="aspect-ratio:1/1.25;max-width:430px"><img loading="lazy" decoding="async" class="det" src="img/corse-detail.png" alt="Carte détaillée de la Province Corse" style="width:100%;height:100%;object-position:center"></div><div class="apparait" style="--d:.1s"><div class="cm">
${bloc("prov","d'AJACCIO",[["Nom Corse","Aiacciu"],"Siège de la Province Corse.","Siège de la Citée d'AJACCIO.","Bratu-Labaros de Corse.",["Vergo-bret de Corse",NC],["Bretus d'Aiacciu",NC],["Accordeur de la Citée d'AJACCIO",NC]])}
${CORSE_C.map(c=>bloc("cite",c[0],[`Siège de la Citée ${c[0]}.`,`Bratu-Labaros ${c[0]}.`,[`Accordeur de la Citée ${c[0]}`,NC]])).join("")}
</div></div></article></div></div>`;

const TF=[{"id":"paris","titre":"Terre de Paris","lt":"de Paris","ch":"MAISONS-LAFFITTE","g":"Mansio","prov":false,"cites":["Beauvais","Compiègne","Saint-Denis","Paris","Versailles","Melun","Mennecy"]},{"id":"senons","titre":"Terre Sénons d'Orléans","lt":"Sénons d'Orléans","ch":"FONTAINEBLEAU","g":"Nemeto","prov":true,"cites":["Montargis","Troyes"]},{"id":"carnutes","titre":"Terre Carnutes d'Orléans","lt":"Carnutes d'Orléans","ch":"ORLÉANS","g":"Cenabum Aurelianum","prov":false,"cites":["Chartres","Nogent","Blois"]},{"id":"aulerques","titre":"Terre Aulerques de Maine","lt":"Aulerques de Maine","ch":"JOUÉ-L'ABBÉ","g":"Gaudiacum","prov":false,"acc":"Madame ROUSSEAU Alexandra","acf":true,"cites":["Mamers","Le Mans","La Flèche"]},{"id":"normandie","titre":"Terre de Normandie","lt":"de Normandie","ch":"ROUEN","g":"Rotomagus","prov":false,"cites":["Le Havre"]},{"id":"picardie","titre":"Terre de Picardie","lt":"de Picardie","ch":"AMIENS","g":"Samarobriva","prov":false,"cites":["Péronne","Saint-Quentin"]},{"id":"morins","titre":"Terre Morins-Ménapes","lt":"Morins-Ménapes","ch":"LILLE","g":"Bagacum","prov":false,"cites":["Arras"]},{"id":"valois","titre":"Terre de Valois","lt":"de Valois","ch":"SOISSONS","g":"Suessionum","prov":false,"cites":["Vervins","Laon","Château-Thierry"]},{"id":"champagne","titre":"Terre de Champagne","lt":"de Champagne","ch":"REIMS","g":"Durocortorum","prov":false,"cites":["Sedan","Chaumont","Dijon"]},{"id":"lorraine","titre":"Terre Leuques de Lorraine","lt":"Leuques de Lorraine","ch":"METZ","g":"Divodurum Mediomatricorum","prov":false,"cites":["Verdun","Bar-le-Duc","Nancy"]},{"id":"vosges","titre":"Terre Leuques des Vosges","lt":"Leuques des Vosges","ch":"ÉPINAL","g":"Spinalium","prov":false,"cites":[]},{"id":"alsace","titre":"Terre d'Alsace","lt":"d'Alsace","ch":"DELLE","g":"Datira","prov":false,"cites":["Strasbourg","Colmar"]}];
const CIF=[{"i":1,"t":"paris","n":"MAISONS-LAFFITTE","f":"paris-1","b":[21.467,40.851,9.933,21.761]},{"i":2,"t":"paris","n":"Beauvais","f":"paris-2","b":[26.2,34.322,10.733,19.09]},{"i":3,"t":"paris","n":"Compiègne","f":"paris-3","b":[32.2,34.322,10.2,21.464]},{"i":4,"t":"paris","n":"Saint-Denis","f":"paris-4","b":[29.867,47.676,8.333,9.1]},{"i":5,"t":"paris","n":"Paris","f":"paris-5","b":[31.6,54.5,3.133,7.418]},{"i":6,"t":"paris","n":"Versailles","f":"paris-6","b":[26.4,53.61,6.333,12.067]},{"i":7,"t":"paris","n":"Melun","f":"paris-7","b":[33.933,40.059,8.533,24.53]},{"i":8,"t":"paris","n":"Mennecy","f":"paris-8","b":[31.533,47.676,15.533,18.595]},{"i":9,"t":"senons","n":"FONTAINEBLEAU","f":"senons-9","b":[27.333,63.699,22.6,10.682]},{"i":10,"t":"senons","n":"Montargis","f":"senons-10","b":[29.0,67.359,18.133,16.914]},{"i":11,"t":"senons","n":"Troyes","f":"senons-11","b":[41.333,53.511,15.2,28.091]},{"i":12,"t":"carnutes","n":"ORLÉANS","f":"carnutes-12","b":[18.533,65.48,18.867,31.355]},{"i":13,"t":"carnutes","n":"Chartres","f":"carnutes-13","b":[12.267,57.171,15.2,11.078]},{"i":14,"t":"carnutes","n":"Nogent","f":"carnutes-14","b":[11.667,64.985,11.333,18.398]},{"i":15,"t":"carnutes","n":"Blois","f":"carnutes-15","b":[14.0,76.063,15.133,22.255]},{"i":16,"t":"aulerques","n":"JOUÉ-L'ABBÉ","f":"aulerques-16","b":[4.067,69.931,7.067,6.133]},{"i":17,"t":"aulerques","n":"Mamers","f":"aulerques-17","b":[2.067,65.282,11.6,9.891]},{"i":18,"t":"aulerques","n":"Le Mans","f":"aulerques-18","b":[1.8,73.096,13.0,12.562]},{"i":19,"t":"aulerques","n":"La Flèche","f":"aulerques-19","b":[0.0,75.47,15.267,11.968]},{"i":20,"t":"normandie","n":"ROUEN","f":"normandie-20","b":[11.867,34.224,15.0,12.661]},{"i":21,"t":"normandie","n":"Le Havre","f":"normandie-21","b":[8.667,25.42,19.267,17.903]},{"i":22,"t":"picardie","n":"AMIENS","f":"picardie-22","b":[23.467,10.287,12.8,25.223]},{"i":23,"t":"picardie","n":"Péronne","f":"picardie-23","b":[32.667,20.574,10.0,17.31]},{"i":24,"t":"picardie","n":"Saint-Quentin","f":"picardie-24","b":[39.067,24.926,12.667,9.496]},{"i":25,"t":"morins","n":"LILLE","f":"morins-25","b":[25.467,0.0,29.067,26.805]},{"i":26,"t":"morins","n":"Arras","f":"morins-26","b":[32.2,10.089,16.2,16.123]},{"i":27,"t":"valois","n":"SOISSONS","f":"valois-27","b":[42.2,29.871,5.733,17.606]},{"i":28,"t":"valois","n":"Vervins","f":"valois-28","b":[47.8,25.025,6.2,11.276]},{"i":29,"t":"valois","n":"Laon","f":"valois-29","b":[45.933,28.586,8.4,16.617]},{"i":30,"t":"valois","n":"Château-Thierry","f":"valois-30","b":[40.2,42.136,8.733,16.222]},{"i":31,"t":"champagne","n":"REIMS","f":"champagne-31","b":[47.6,31.949,23.067,54.006]},{"i":32,"t":"champagne","n":"Sedan","f":"champagne-32","b":[53.667,23.046,11.0,27.695]},{"i":33,"t":"champagne","n":"Chaumont","f":"champagne-33","b":[62.0,57.072,12.667,34.322]},{"i":34,"t":"champagne","n":"Dijon","f":"champagne-34","b":[62.533,69.634,15.133,30.366]},{"i":35,"t":"lorraine","n":"METZ","f":"lorraine-35","b":[68.2,37.883,14.267,16.518]},{"i":36,"t":"lorraine","n":"Verdun","f":"lorraine-36","b":[62.4,34.026,10.6,24.629]},{"i":37,"t":"lorraine","n":"Bar-le-Duc","f":"lorraine-37","b":[62.467,45.697,24.933,17.112]},{"i":38,"t":"lorraine","n":"Nancy","f":"lorraine-38","b":[65.067,47.577,23.933,23.244]},{"i":39,"t":"vosges","n":"ÉPINAL","f":"vosges-39","b":[75.4,62.71,12.867,17.804]},{"i":40,"t":"alsace","n":"DELLE","f":"alsace-40","b":[84.2,73.689,9.467,16.815]},{"i":41,"t":"alsace","n":"Strasbourg","f":"alsace-41","b":[87.267,45.994,12.733,19.881]},{"i":42,"t":"alsace","n":"Colmar","f":"alsace-42","b":[86.733,61.424,8.067,21.068]}];
const SKF={"paris": 0.44, "senons": 0.44, "carnutes": 0.35, "aulerques": 0.44, "normandie": 0.44, "picardie": 0.44, "morins": 0.44, "valois": 0.44, "champagne": 0.44, "lorraine": 0.44, "vosges": 0.44, "alsace": 0.44};
const avec=n=>/^(Le|LE) /.test(n)?"du "+n.slice(3):/^[AEIOUÉÈÊÂaeiouéè]/.test(n)?"d'"+n:"de "+n;
const ficheF=t=>{const P=[["Nom Gaulois",t.g]];if(t.prov)P.push("Siège de la Province Franc.");P.push(`Siège de la ${t.titre}.`,`Siège de la Citée ${avec(t.ch)}.`);if(t.prov)P.push("Bratu-Labaros de la Province Franc.");P.push(`Bratu-Labaros de la ${t.titre}.`);if(t.prov)P.push(["Vergo-bret de la Province Franc",NC]);P.push([`Bretus ${avec(t.g)}`,NC],[`${t.acf?"Accordeuse":"Accordeur"} de la Citée ${avec(t.ch)}`,t.acc||NC]);
  return `<article class="fiche cadre" id="f-${t.id}"><div class="compo apparait"><img class="sil-t" style="--k:${Math.round(SKF[t.id]*100)}%" src="img/fr/s-${t.id}.png" alt="Silhouette de la ${esc(t.titre)}" loading="lazy">${carteT("f",t.id,"Carte de la "+esc(t.titre)+" et de ses Citées")}</div><div class="apparait" style="--d:.1s"><h4>Carte de la ${esc(t.titre)}</h4><div class="cm">${bloc(t.prov?"prov":"chef",avec(t.ch),P,ciF(t.id,t.ch))}${t.cites.map(n=>bloc("cite",avec(n),[`Siège de la Citée ${avec(n)}.`,`Bratu-Labaros ${avec(n)}.`,[`Accordeur de la Citée ${avec(n)}`,NC]],ciF(t.id,n))).join("")}</div></div></article>`};
const ciF=(t,n)=>(CIF.find(c=>c.t===t&&c.n===n)||{}).i||0;
const FRANC=`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-franc.png" alt="Emblème de la Province Franc"><h1 class="grave">Province Franc</h1><div class="filet"><i></i></div><p class="salut">Chers Partisans Francs,<br>Voici l'Organisation Territoriale de votre Province.</p><p>Vous trouverez ci-dessous une Carte de la Province Franc.</p></div>
<div class="band pierre"><div class="large intro-p texte">
<div class="tsec tg"><h2 class="grave" style="font-size:clamp(32px,3.8vw,48px)">L'Organisation Territoriale de la Province Franc.</h2><div class="filet"><i></i></div></div>
<p class="note attente" style="margin:0;font-size:16px">Le texte de présentation de la Province Franc prendra place ici.</p>
</div></div>
<div class="band"><div class="large carteduo">
<div class="cadre apparait"><div class="zone ga" id="z-fa" style="aspect-ratio:1100/742"><img loading="lazy" decoding="async" class="socle" src="img/fr/base-t.png" alt=""><div class="calques"></div><div class="capt" role="img" aria-label="Carte de la Province Franc et de ses douze Terres"></div></div></div>
<div class="cote apparait" style="--d:.12s"><h3>Carte de la Province Franc</h3><p>Ainsi que ses Douze Terres.</p><div class="filet"><i></i></div>
<ol class="liste" id="liste-terres-f">${TF.map((t,i)=>`<li><button type="button" data-t="${t.id}"><b>${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][i]}</b><span>| La Terre ${esc(t.lt)}</span></button></li>`).join("")}</ol><p class="leg">Chacune subdivisée en Citées</p></div></div></div>
<div class="band pierre"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée de la Province Franc</h2><div class="filet"><i></i></div><p>Précisant ses quarante-deux Citées.</p></div>
<div class="large carteduo citesduo"><div class="cadre"><div class="zone gc" id="z-fc" style="aspect-ratio:1500/1011"><img loading="lazy" decoding="async" class="socle" src="img/fr/base-c.png" alt="Carte détaillée de la Province Franc et de ses quarante-deux Citées"><div class="calques">${CIF.map(c=>`<img loading="lazy" decoding="async" data-c="${c.i}" data-t="${c.t}" src="img/fr/c/${c.f}.png" alt="" style="left:${c.b[0]}%;top:${c.b[1]}%;width:${c.b[2]}%;height:${c.b[3]}%">`).join("")}</div><div class="capt" role="img" aria-label="Carte interactive des Citées de la Province Franc"></div></div></div>
<ul class="cites" id="liste-cites-f">${TF.map(t=>`<li><ul><li class="chef"><button type="button" data-c="${ciF(t.id,t.ch)}" data-f="${t.id}">${SY[t.prov?"prov":"chef"]}| Citée ${esc(avec(t.ch))}&nbsp; [${esc(t.g)}]</button></li>${t.cites.map(c=>`<li><button type="button" data-c="${ciF(t.id,c)}" data-f="${t.id}">${SY.cite}| Citée ${esc(avec(c))}</button></li>`).join("")}</ul></li>`).join("")}</ul></div></div>
<div class="band"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée des Terres de la Province Franc</h2><div class="filet"><i></i></div></div>
<div class="large fiches">${TF.map(ficheF).join("")}</div></div>`;
const TTA=[{"id": "allobroges", "titre": "Terre Allobroges", "lt": "Allobroges", "ch": "GRENOBLE", "lat": "Cularo", "prov": false, "cites": ["Bonneville", "Chambéry"]}, {"id": "alpes", "titre": "Terre des Alpes", "lt": "des Alpes", "ch": "NICE", "lat": "Nicaea", "prov": false, "cites": ["Maurienne", "Bourg", "Barcelonnette"]}, {"id": "helviens", "titre": "Terre Helviens", "lt": "Helviens", "ch": "PIERRELATTE", "lat": "Augusta Tricastinorum", "prov": false, "cites": ["Valence", "Privas"]}, {"id": "voconces", "titre": "Terre Voconces", "lt": "Voconces", "ch": "NYONS", "lat": "Noviomagus", "prov": false, "cites": ["Die", "Gap", "Volonne"]}, {"id": "cavares", "titre": "Terre Cavares-senatus", "lt": "Cavares-senatus", "ch": "AVIGNON", "lat": "Avenio", "prov": false, "cites": []}, {"id": "volques", "titre": "Terre Volques-Arécomiques-senatus", "lt": "Volques-Arécomiques-senatus", "ch": "NÎMES", "lat": "Nemausus", "prov": true, "cites": ["Alès", "Montpellier"]}, {"id": "provence", "titre": "Terre de Provence", "lt": "de Provence", "ch": "AIX", "lat": "Aquae Sextiae", "prov": false, "cites": ["Digne", "Draguignan", "Cannes"]}, {"id": "phoceennes", "titre": "Terre Phocéennes", "lt": "Phocéennes", "ch": "MARSEILLE", "lat": "Massilia", "prov": false, "cites": ["Toulon", "Saint-Tropez"]}, {"id": "narbonnaise", "titre": "Terre Narbonnaise-senatus", "lt": "Narbonnaise-senatus", "ch": "NARBONNE", "lat": "Narbo Martius", "prov": false, "cites": ["Agde", "Perpignan"]}, {"id": "rutenes", "titre": "Terre Rutènes de Rodez", "lt": "Rutènes de Rodez", "ch": "RODEZ", "lat": "Segodunum", "prov": false, "cites": ["Millau", "Albe"]}, {"id": "tectosages", "titre": "Terre Tectosages-senatus", "lt": "Tectosages-senatus", "ch": "TOULOUSE", "lat": "Tolosa", "prov": false, "cites": ["Castres", "Foix"]}];
const CITA=[{"i": 1, "t": "allobroges", "n": "GRENOBLE", "f": "allobroges-1", "b": [56.752, 17.054, 23.175, 18.715]}, {"i": 2, "t": "allobroges", "n": "Bonneville", "f": "allobroges-2", "b": [75.821, 0.554, 11.953, 15.615]}, {"i": 3, "t": "allobroges", "n": "Chambéry", "f": "allobroges-3", "b": [69.891, 8.084, 14.416, 14.064]}, {"i": 4, "t": "alpes", "n": "NICE", "f": "alpes-4", "b": [85.219, 49.391, 14.416, 17.276]}, {"i": 5, "t": "alpes", "n": "Barcelonnette", "f": "alpes-5", "b": [77.646, 37.542, 12.318, 15.172]}, {"i": 6, "t": "alpes", "n": "Bourg", "f": "alpes-6", "b": [70.164, 29.236, 13.96, 14.839]}, {"i": 7, "t": "alpes", "n": "Maurienne", "f": "alpes-7", "b": [75.821, 15.836, 14.781, 23.256]}, {"i": 8, "t": "helviens", "n": "PIERRELATTE", "f": "helviens-8", "b": [49.361, 43.411, 13.321, 10.299]}, {"i": 9, "t": "helviens", "n": "Privas", "f": "helviens-9", "b": [50.547, 36.877, 13.23, 8.638]}, {"i": 10, "t": "helviens", "n": "Valence", "f": "helviens-10", "b": [56.387, 32.447, 8.029, 8.749]}, {"i": 11, "t": "voconces", "n": "NYONS", "f": "voconces-11", "b": [59.398, 40.199, 12.774, 15.836]}, {"i": 12, "t": "voconces", "n": "Die", "f": "voconces-12", "b": [62.591, 29.457, 8.394, 16.722]}, {"i": 13, "t": "voconces", "n": "Gap", "f": "voconces-13", "b": [68.339, 37.431, 8.485, 13.178]}, {"i": 14, "t": "voconces", "n": "Volonne", "f": "voconces-14", "b": [67.427, 41.528, 15.693, 15.615]}, {"i": 15, "t": "cavares", "n": "AVIGNON", "f": "cavares-15", "b": [50.547, 53.045, 18.157, 22.259]}, {"i": 16, "t": "volques", "n": "NÎMES", "f": "volques-16", "b": [41.606, 51.606, 16.697, 20.819]}, {"i": 17, "t": "volques", "n": "Alès", "f": "volques-17", "b": [44.982, 50.055, 11.131, 10.188]}, {"i": 18, "t": "volques", "n": "Montpellier", "f": "volques-18", "b": [37.591, 57.697, 12.774, 15.172]}, {"i": 19, "t": "provence", "n": "AIX", "f": "provence-19", "b": [60.584, 57.918, 20.894, 17.497]}, {"i": 20, "t": "provence", "n": "Cannes", "f": "provence-20", "b": [81.569, 55.15, 10.584, 16.168]}, {"i": 21, "t": "provence", "n": "Digne", "f": "provence-21", "b": [68.522, 48.394, 18.704, 14.175]}, {"i": 22, "t": "provence", "n": "Draguignan", "f": "provence-22", "b": [68.339, 62.68, 20.255, 14.064]}, {"i": 23, "t": "phoceennes", "n": "MARSEILLE", "f": "phoceennes-23", "b": [65.693, 73.865, 9.033, 5.537]}, {"i": 24, "t": "phoceennes", "n": "Saint-Tropez", "f": "phoceennes-24", "b": [79.745, 72.536, 6.113, 5.426]}, {"i": 25, "t": "phoceennes", "n": "Toulon", "f": "phoceennes-25", "b": [72.172, 75.969, 11.405, 5.426]}, {"i": 26, "t": "narbonnaise", "n": "NARBONNE", "f": "narbonnaise-26", "b": [17.336, 69.214, 17.062, 27.021]}, {"i": 27, "t": "narbonnaise", "n": "Agde", "f": "narbonnaise-27", "b": [32.299, 61.683, 12.5, 19.934]}, {"i": 28, "t": "narbonnaise", "n": "Perpignan", "f": "narbonnaise-28", "b": [19.891, 84.828, 15.146, 14.729]}, {"i": 29, "t": "rutenes", "n": "RODEZ", "f": "rutenes-29", "b": [19.434, 37.209, 12.318, 22.813]}, {"i": 30, "t": "rutenes", "n": "Albe", "f": "rutenes-30", "b": [11.588, 54.817, 18.248, 13.843]}, {"i": 31, "t": "rutenes", "n": "Millau", "f": "rutenes-31", "b": [16.058, 43.079, 22.628, 28.682]}, {"i": 32, "t": "tectosages", "n": "TOULOUSE", "f": "tectosages-32", "b": [0.456, 57.032, 16.423, 22.702]}, {"i": 33, "t": "tectosages", "n": "Castres", "f": "tectosages-33", "b": [13.139, 67.885, 13.96, 21.595]}, {"i": 34, "t": "tectosages", "n": "Foix", "f": "tectosages-34", "b": [3.832, 74.862, 16.423, 24.031]}];
const SKTA={"allobroges": 0.44, "alpes": 0.44, "helviens": 0.44, "voconces": 0.44, "cavares": 0.44, "volques": 0.44, "provence": 0.44, "phoceennes": 0.44, "narbonnaise": 0.44, "rutenes": 0.44, "tectosages": 0.44};
const ficheTA=t=>{const P=[["Nom Latin",t.lat]];if(t.prov)P.push("Siège de la Province Transalpine.");P.push(`Siège de la ${t.titre}.`,`Siège de la Citée ${avec(t.ch)}.`);if(t.prov)P.push("Bratu-Labaros de la Province Transalpine.");P.push(`Bratu-Labaros de la ${t.titre}.`);if(t.prov)P.push(["Vergo-bret de la Province Transalpine",NC]);P.push([`Bretus ${avec(t.lat)}`,NC],[`${t.acf?"Accordeuse":"Accordeur"} de la Citée ${avec(t.ch)}`,t.acc||NC]);
  return `<article class="fiche cadre" id="f-${t.id}"><div class="compo apparait"><img class="sil-t" style="--k:${Math.round(SKTA[t.id]*100)}%" src="img/ta/s-${t.id}.png" alt="Silhouette de la ${esc(t.titre)}" loading="lazy">${carteT("ta",t.id,"Carte de la "+esc(t.titre)+" et de ses Citées")}</div><div class="apparait" style="--d:.1s"><h4>Carte de la ${esc(t.titre)}</h4><div class="cm">${bloc(t.prov?"prov":"chef",avec(t.ch),P,ciTA(t.id,t.ch))}${t.cites.map(n=>bloc("cite",avec(n),[`Siège de la Citée ${avec(n)}.`,`Bratu-Labaros ${avec(n)}.`,[`Accordeur de la Citée ${avec(n)}`,NC]],ciTA(t.id,n))).join("")}</div></div></article>`};
const ciTA=(t,n)=>(CITA.find(c=>c.t===t&&c.n===n)||{}).i||0;
const TRANSALPINE=`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-transalpine.png" alt="Emblème de la Province Transalpine"><h1 class="grave">Province Transalpine</h1><div class="filet"><i></i></div><p class="salut">Chers Partisans Transalpins,<br>Voici l'Organisation Territoriale de votre Province.</p><p>Vous trouverez ci-dessous une Carte de la Province Transalpine.</p></div>
<div class="band pierre"><div class="large intro-p texte">
<div class="tsec tg"><h2 class="grave" style="font-size:clamp(32px,3.8vw,48px)">L'Organisation Territoriale de la Province Transalpine.</h2><div class="filet"><i></i></div></div>
<p class="note attente" style="margin:0;font-size:16px">Le texte de présentation de la Province Transalpine prendra place ici.</p>
</div></div>
<div class="band"><div class="large carteduo">
<div class="cadre apparait"><div class="zone ga" id="z-ta" style="aspect-ratio:1100/906"><img loading="lazy" decoding="async" class="socle" src="img/ta/base-t.png" alt=""><div class="calques"></div><div class="capt" role="img" aria-label="Carte de la Province Transalpine et de ses onze Terres"></div></div></div>
<div class="cote apparait" style="--d:.12s"><h3>Carte de la Province Transalpine</h3><p>Ainsi que ses Onze Terres.</p><div class="filet"><i></i></div>
<ol class="liste" id="liste-terres-ta">${TTA.map((t,i)=>`<li><button type="button" data-t="${t.id}"><b>${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][i]}</b><span>| La Terre ${esc(t.lt)}</span></button></li>`).join("")}</ol><p class="leg">Chacune subdivisée en Citées</p></div></div></div>
<div class="band pierre"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée de la Province Transalpine</h2><div class="filet"><i></i></div><p>Précisant ses trente-quatre Citées.</p></div>
<div class="large carteduo citesduo"><div class="cadre"><div class="zone gc" id="z-tc" style="aspect-ratio:1096/903"><img loading="lazy" decoding="async" class="socle" src="img/ta/base-c.png" alt="Carte détaillée de la Province Transalpine et de ses trente-quatre Citées"><div class="calques">${CITA.map(c=>`<img loading="lazy" decoding="async" data-c="${c.i}" data-t="${c.t}" src="img/ta/c/${c.f}.png" alt="" style="left:${c.b[0]}%;top:${c.b[1]}%;width:${c.b[2]}%;height:${c.b[3]}%">`).join("")}</div><div class="capt" role="img" aria-label="Carte interactive des Citées de la Province Transalpine"></div></div></div>
<ul class="cites" id="liste-cites-ta">${TTA.map(t=>`<li><ul><li class="chef"><button type="button" data-c="${ciTA(t.id,t.ch)}" data-f="${t.id}">${SY[t.prov?"prov":"chef"]}| Citée ${esc(avec(t.ch))}&nbsp; [${esc(t.lat)}]</button></li>${t.cites.map(c=>`<li><button type="button" data-c="${ciTA(t.id,c)}" data-f="${t.id}">${SY.cite}| Citée ${esc(avec(c))}</button></li>`).join("")}</ul></li>`).join("")}</ul></div></div>
<div class="band"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée des Terres de la Province Transalpine</h2><div class="filet"><i></i></div></div>
<div class="large fiches">${TTA.map(ficheTA).join("")}</div></div>`;
const TBR=[{"id": "osismes", "titre": "Terre Osismes de Bretagne", "lt": "Osismes de Bretagne", "ch": "CARHAIX", "lat": "Vorgium", "prov": false, "cites": ["Brest", "Quimper", "St-Brieuc"]}, {"id": "coriosolites", "titre": "Terre Coriosolites de Bretagne", "lt": "Coriosolites de Bretagne", "ch": "PLOUBALAY", "lat": "Plouvalae", "prov": false, "cites": ["Dinan"]}, {"id": "redons", "titre": "Terre Rédons de Bretagne", "lt": "Rédons de Bretagne", "ch": "RENNES", "lat": "Condate Riedonum", "prov": false, "cites": []}, {"id": "venetes", "titre": "Terre Vénètes de Bretagne", "lt": "Vénètes de Bretagne", "ch": "VANNES", "lat": "Darioritum", "prov": false, "cites": []}, {"id": "retz", "titre": "Terre Vénètes de Retz", "lt": "Vénètes de Retz", "ch": "NANTES", "lat": "Condevincum", "prov": false, "cites": []}, {"id": "andes", "titre": "Terre Andes-Pictons d'Anjou", "lt": "Andes-Pictons d'Anjou", "ch": "ANGERS", "lat": "Juliomagus", "prov": true, "cites": ["Poitiers"]}, {"id": "aulerques", "titre": "Terre Aulerques", "lt": "Aulerques", "ch": "MAYENNE", "lat": "Noviodunum", "prov": false, "cites": ["Laval", "Évreux"]}, {"id": "abricatuens", "titre": "Terre Abricatuens", "lt": "Abricatuens", "ch": "AVRANCHES", "lat": "Ingena", "prov": false, "cites": []}, {"id": "unelle", "titre": "Terre Unelle Normande", "lt": "Unelle Normande", "ch": "COUTANCES", "lat": "Cosedia", "prov": false, "cites": ["Bretteville", "Saint-Lô"]}, {"id": "baiocasses", "titre": "Terre Baiocasses Normandes", "lt": "Baiocasses Normandes", "ch": "CAEN", "lat": "Catomagos", "prov": false, "cites": ["Bayeux"]}, {"id": "lexoviens", "titre": "Terre Lexoviens Normandes", "lt": "Lexoviens Normandes", "ch": "LISIEUX", "lat": "Lexoviorum", "prov": false, "cites": []}];
const CIBR=[{"i": 1, "t": "osismes", "n": "CARHAIX", "f": "osismes-1", "b": [13.972, 21.166, 14.271, 16.307]}, {"i": 2, "t": "osismes", "n": "Brest", "f": "osismes-2", "b": [0.499, 23.542, 18.064, 14.255]}, {"i": 3, "t": "osismes", "n": "Quimper", "f": "osismes-3", "b": [0.599, 32.937, 19.96, 14.471]}, {"i": 4, "t": "osismes", "n": "St-Brieuc", "f": "osismes-4", "b": [20.259, 23.326, 13.473, 15.875]}, {"i": 5, "t": "coriosolites", "n": "PLOUBALAY", "f": "coriosolites-5", "b": [30.539, 26.674, 13.872, 19.33]}, {"i": 6, "t": "coriosolites", "n": "Dinan", "f": "coriosolites-6", "b": [29.541, 26.674, 23.653, 21.058]}, {"i": 7, "t": "redons", "n": "RENNES", "f": "redons-7", "b": [41.317, 31.317, 21.557, 26.674]}, {"i": 8, "t": "venetes", "n": "VANNES", "f": "venetes-8", "b": [14.97, 37.905, 44.81, 26.134]}, {"i": 9, "t": "retz", "n": "NANTES", "f": "retz-9", "b": [38.024, 61.447, 24.85, 13.823]}, {"i": 10, "t": "andes", "n": "ANGERS", "f": "andes-10", "b": [59.281, 45.68, 19.86, 24.406]}, {"i": 11, "t": "andes", "n": "Poitiers", "f": "andes-11", "b": [36.826, 60.043, 56.687, 39.525]}, {"i": 12, "t": "aulerques", "n": "MAYENNE", "f": "aulerques-12", "b": [58.184, 19.762, 41.417, 22.246]}, {"i": 13, "t": "aulerques", "n": "Laval", "f": "aulerques-13", "b": [57.784, 35.745, 13.473, 13.175]}, {"i": 14, "t": "aulerques", "n": "Évreux", "f": "aulerques-14", "b": [73.952, 13.067, 24.152, 13.283]}, {"i": 15, "t": "abricatuens", "n": "AVRANCHES", "f": "abricatuens-15", "b": [51.697, 25.378, 12.076, 7.991]}, {"i": 16, "t": "unelle", "n": "COUTANCES", "f": "unelle-16", "b": [46.507, 0.54, 10.878, 28.402]}, {"i": 17, "t": "unelle", "n": "Bretteville", "f": "unelle-17", "b": [50.399, 1.836, 8.184, 12.635]}, {"i": 18, "t": "unelle", "n": "Saint-Lô", "f": "unelle-18", "b": [55.988, 13.931, 6.387, 12.203]}, {"i": 19, "t": "baiocasses", "n": "CAEN", "f": "baiocasses-19", "b": [58.483, 11.123, 16.567, 15.335]}, {"i": 20, "t": "baiocasses", "n": "Bayeux", "f": "baiocasses-20", "b": [58.283, 9.935, 8.383, 9.179]}, {"i": 21, "t": "lexoviens", "n": "LISIEUX", "f": "lexoviens-21", "b": [73.453, 9.935, 12.275, 12.851]}];
const SKBR={"osismes": 0.44, "coriosolites": 0.44, "redons": 0.44, "venetes": 0.44, "retz": 0.44, "andes": 0.44, "aulerques": 0.44, "abricatuens": 0.44, "unelle": 0.44, "baiocasses": 0.44, "lexoviens": 0.44};
const ficheBR=t=>{const P=[["Nom Latin",t.lat]];if(t.prov)P.push("Siège de la Province Bretonne.");P.push(`Siège de la ${t.titre}.`,`Siège de la Citée ${avec(t.ch)}.`);if(t.prov)P.push("Bratu-Labaros de la Province Bretonne.");P.push(`Bratu-Labaros de la ${t.titre}.`);if(t.prov)P.push(["Vergo-bret de la Province Bretonne",NC]);P.push([`Bretus ${avec(t.lat)}`,NC],[`${t.acf?"Accordeuse":"Accordeur"} de la Citée ${avec(t.ch)}`,t.acc||NC]);
  return `<article class="fiche cadre" id="f-${t.id}"><div class="compo apparait"><img class="sil-t" style="--k:${Math.round(SKBR[t.id]*100)}%" src="img/br/s-${t.id}.png" alt="Silhouette de la ${esc(t.titre)}" loading="lazy">${carteT("br",t.id,"Carte de la "+esc(t.titre)+" et de ses Citées")}</div><div class="apparait" style="--d:.1s"><h4>Carte de la ${esc(t.titre)}</h4><div class="cm">${bloc(t.prov?"prov":"chef",avec(t.ch),P,ciBR(t.id,t.ch))}${t.cites.map(n=>bloc("cite",avec(n),[`Siège de la Citée ${avec(n)}.`,`Bratu-Labaros ${avec(n)}.`,[`Accordeur de la Citée ${avec(n)}`,NC]],ciBR(t.id,n))).join("")}</div></div></article>`};
const ciBR=(t,n)=>(CIBR.find(c=>c.t===t&&c.n===n)||{}).i||0;
const BRETONNE=`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-bretonne.png" alt="Emblème de la Province Bretonne"><h1 class="grave">Province Bretonne</h1><div class="filet"><i></i></div><p class="salut">Chers Partisans Bretons,<br>Voici l'Organisation Territoriale de votre Province.</p><p>Vous trouverez ci-dessous une Carte de la Province Bretonne.</p></div>
<div class="band pierre"><div class="large intro-p texte">
<div class="tsec tg"><h2 class="grave" style="font-size:clamp(32px,3.8vw,48px)">L'Organisation Territoriale de la Province Bretonne.</h2><div class="filet"><i></i></div></div>
<p class="note attente" style="margin:0;font-size:16px">Le texte de présentation de la Province Bretonne prendra place ici.</p>
</div></div>
<div class="band"><div class="large carteduo">
<div class="cadre apparait"><div class="zone ga" id="z-br" style="aspect-ratio:1100/1017"><img loading="lazy" decoding="async" class="socle" src="img/br/base-t.png" alt=""><div class="calques"></div><div class="capt" role="img" aria-label="Carte de la Province Bretonne et de ses onze Terres"></div></div></div>
<div class="cote apparait" style="--d:.12s"><h3>Carte de la Province Bretonne</h3><p>Ainsi que ses Onze Terres.</p><div class="filet"><i></i></div>
<ol class="liste" id="liste-terres-br">${TBR.map((t,i)=>`<li><button type="button" data-t="${t.id}"><b>${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][i]}</b><span>| La Terre ${esc(t.lt)}</span></button></li>`).join("")}</ol><p class="leg">Chacune subdivisée en Citées</p></div></div></div>
<div class="band pierre"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée de la Province Bretonne</h2><div class="filet"><i></i></div><p>Précisant ses vingt et une Citées.</p></div>
<div class="large carteduo citesduo"><div class="cadre"><div class="zone gc" id="z-bc" style="aspect-ratio:1002/926"><img loading="lazy" decoding="async" class="socle" src="img/br/base-c.png" alt="Carte détaillée de la Province Bretonne et de ses vingt et une Citées"><div class="calques">${CIBR.map(c=>`<img loading="lazy" decoding="async" data-c="${c.i}" data-t="${c.t}" src="img/br/c/${c.f}.png" alt="" style="left:${c.b[0]}%;top:${c.b[1]}%;width:${c.b[2]}%;height:${c.b[3]}%">`).join("")}</div><div class="capt" role="img" aria-label="Carte interactive des Citées de la Province Bretonne"></div></div></div>
<ul class="cites" id="liste-cites-br">${TBR.map(t=>`<li><ul><li class="chef"><button type="button" data-c="${ciBR(t.id,t.ch)}" data-f="${t.id}">${SY[t.prov?"prov":"chef"]}| Citée ${esc(avec(t.ch))}&nbsp; [${esc(t.lat)}]</button></li>${t.cites.map(c=>`<li><button type="button" data-c="${ciBR(t.id,c)}" data-f="${t.id}">${SY.cite}| Citée ${esc(avec(c))}</button></li>`).join("")}</ul></li>`).join("")}</ul></div></div>
<div class="band"><div class="tsec"><h2 class="grave" style="font-size:clamp(34px,4.4vw,56px)">Carte Détaillée des Terres de la Province Bretonne</h2><div class="filet"><i></i></div></div>
<div class="large fiches">${TBR.map(ficheBR).join("")}</div></div>`;

const ATTENTE=p=>`<div class="entete"><img loading="lazy" decoding="async" class="sceau emb" src="img/embleme-${p.emb}.png" alt="Emblème de la ${esc(p.nom)}"><h1 class="grave">${esc(p.nom)}</h1><div class="filet"><i></i></div></div><div class="band" style="padding-top:0"><div class="etroit attente"><p class="note" style="font-size:16px">Partisans, vous aurez bientôt accès à cette page.</p><div class="boutons"><a class="btn" href="#territoire">Retour à l'Organisation Territoriale</a></div></div></div>`;

/* ---------- cartes interactives (calques pleine taille) ---------- */
let TACTILE=matchMedia("(hover:none), (pointer:coarse)").matches;if(TACTILE)document.documentElement.classList.add("tactile");
addEventListener("pointerdown",ev=>{if(ev.pointerType==="touch"&&!TACTILE){TACTILE=true;document.documentElement.classList.add("tactile")}},{capture:true,passive:true});
const tapNom=(zone,txt,suite)=>{let e=zone.querySelector(".tap-nom");if(!e){e=document.createElement("div");e.className="tap-nom";zone.appendChild(e)}if(!txt){e.classList.remove("vu");return}e.innerHTML=`<b>${esc(txt)}</b>${suite?`<span>${esc(suite)}</span>`:""}`;e.classList.add("vu")};
const nomListe=id=>{const b=document.querySelector(`[data-t="${id}"]`);return b?b.textContent.replace(/^\s*[IVXL]+\s*\|?\s*/,"").replace(/^\|\s*/,"").trim():""};
function carte(zoneId,W,H,couches,surClic){
  const zone=$(zoneId);if(!zone)return null;const cal=zone.querySelector(".calques"),capt=zone.querySelector(".capt");
  cal.innerHTML=couches.map(c=>`<img loading="lazy" decoding="async" data-k="${c.id}" src="${c.src}" alt="">`).join("");
  const M={};let sur=null;
  couches.forEach(c=>{const im=cal.querySelector(`[data-k="${c.id}"]`);const prend=()=>{const cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data;const m=new Uint8Array(W*H);let a=W,b=H,e=0,f=0;for(let i=0;i<W*H;i++)if(d[i*4+3]>60){m[i]=1;const px=i%W,py=(i/W)|0;if(px<a)a=px;if(px>e)e=px;if(py<b)b=py;if(py>f)f=py}M[c.id]=m;im.style.transformOrigin=`${(a+e)/2/W*100}% ${(b+f)/2/H*100}%`};im.complete&&im.naturalWidth?prend():im.addEventListener("load",prend,{once:true})});
  const pointe=ev=>{const r=capt.getBoundingClientRect();const x=Math.floor((ev.clientX-r.left)/r.width*W),y=Math.floor((ev.clientY-r.top)/r.height*H);if(x<0||y<0||x>=W||y>=H)return null;for(let i=couches.length-1;i>=0;i--){const m=M[couches[i].id];if(m&&m[y*W+x])return couches[i]}return null};
  const allume=c=>{if(c===sur)return;sur=c;zone.classList.toggle("survol",!!c);cal.querySelectorAll("img").forEach(im=>im.classList.toggle("on",!!c&&im.dataset.k===c.id));document.querySelectorAll("[data-t]").forEach(b=>{if(!b.closest(".zone"))b.classList.toggle("on",!!c&&b.dataset.t===c.id)})};
  capt.addEventListener("pointermove",ev=>{if(ev.pointerType==="touch")return;const c=pointe(ev);capt.style.cursor=c?"pointer":"default";allume(c)});
  capt.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")allume(null)});
  capt.addEventListener("click",ev=>{const c=pointe(ev);
    if(TACTILE){if(!c){allume(null);tapNom(zone,null);return}if(c!==sur){allume(c);tapNom(zone,nomListe(c.id),"Touchez à nouveau pour ouvrir");return}tapNom(zone,null)}
    if(c)surClic(c)});
  return {allume};
}
const lierListe=(id,obj,liste)=>{const l=$(id);if(!l||!obj)return;l.addEventListener("pointerover",ev=>{const b=ev.target.closest("[data-t]");obj.allume(b?liste.find(x=>x.id===b.dataset.t):null)});l.addEventListener("pointerleave",()=>obj.allume(null))};
const FR=carte("z-fr",1215,985,PROV.map(p=>({id:p.id,src:`img/p-${p.id}.png`})),c=>{allerA(c.id)});
lierListe("liste-prov",FR,PROV);

/* ---------- carte des trente-deux Cités ---------- */
function carteCites(zid,lid,CI,hmSrc){
  const zone=$(zid);if(!zone)return;const capt=zone.querySelector(".capt"),ims=[...zone.querySelectorAll(".calques img")],liste=$(lid);
  let idx=null,IW=750,IH=553,cur=0;const hm=new Image();hm.onload=()=>{const cv=document.createElement("canvas");IW=cv.width=hm.naturalWidth;IH=cv.height=hm.naturalHeight;const x=cv.getContext("2d");x.drawImage(hm,0,0);const d=x.getImageData(0,0,IW,IH).data;idx=new Uint8Array(IW*IH);for(let i=0;i<IW*IH;i++)idx[i]=d[i*4]};hm.src=hmSrc;
  const allume=i=>{if(i===cur)return;cur=i;const c=CI.find(q=>q.i===i);zone.classList.toggle("survol",!!c);ims.forEach(im=>{im.classList.toggle("on",!!c&&+im.dataset.c===i);im.classList.toggle("t",!!c&&im.dataset.t===c.t)});liste.querySelectorAll("button").forEach(b=>b.classList.toggle("on",!!c&&+b.dataset.c===i))};
  const pointe=ev=>{if(!idx)return 0;const r=capt.getBoundingClientRect();const x=Math.floor((ev.clientX-r.left)/r.width*IW),y=Math.floor((ev.clientY-r.top)/r.height*IH);if(x<0||y<0||x>=IW||y>=IH)return 0;return idx[y*IW+x]};
  capt.addEventListener("pointermove",ev=>{if(ev.pointerType==="touch")return;const i=pointe(ev);capt.style.cursor=i?"pointer":"default";allume(i)});
  capt.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")allume(0)});
  capt.addEventListener("click",ev=>{const i=pointe(ev);const c=CI.find(q=>q.i===i);
    if(TACTILE){if(!c){allume(0);tapNom(zone,null);return}if(i!==cur){allume(i);tapNom(zone,"Citée "+(/^(de |du |des |d')/i.test(c.n)?c.n:avec(c.n)),"Touchez à nouveau pour ouvrir sa Terre");return}tapNom(zone,null)}
    if(c)flash("f-"+c.t)});
  liste.addEventListener("pointerover",ev=>{const b=ev.target.closest("button[data-c]");allume(b?+b.dataset.c:0)});
  liste.addEventListener("pointerleave",()=>allume(0));
  liste.addEventListener("focusin",ev=>{const b=ev.target.closest("button[data-c]");if(b)allume(+b.dataset.c)});
}

/* ---------- cartes des Terres dans les fiches ---------- */
function cartesTerres(root){root.querySelectorAll(".zd").forEach(z=>{const capt=z.querySelector(".capt"),ims=[...z.querySelectorAll(".calques img")],fiche=z.closest(".fiche"),blocs=[...fiche.querySelectorAll(".c[data-c]")];let idx=null,IW=0,IH=0,cur=0,charge=false;
  const prend=()=>{if(charge)return;charge=true;const hm=new Image();hm.onload=()=>{const cv=document.createElement("canvas");IW=cv.width=hm.naturalWidth;IH=cv.height=hm.naturalHeight;const x=cv.getContext("2d");x.drawImage(hm,0,0);const d=x.getImageData(0,0,IW,IH).data;idx=new Uint8Array(IW*IH);for(let i=0;i<IW*IH;i++)idx[i]=d[i*4]};hm.src=`img/td/${z.dataset.p}-${z.dataset.t}-idx.png`};
  const allume=i=>{if(i===cur)return;cur=i;z.classList.toggle("survol",!!i);ims.forEach(im=>im.classList.toggle("on",!!i&&+im.dataset.c===i));blocs.forEach(b=>b.classList.toggle("on",!!i&&+b.dataset.c===i))};
  const pointe=ev=>{if(!idx)return 0;const r=capt.getBoundingClientRect();const x=Math.floor((ev.clientX-r.left)/r.width*IW),y=Math.floor((ev.clientY-r.top)/r.height*IH);return x<0||y<0||x>=IW||y>=IH?0:idx[y*IW+x]};
  capt.addEventListener("pointerenter",prend);capt.addEventListener("pointermove",ev=>{if(ev.pointerType==="touch")return;const i=pointe(ev);capt.style.cursor=i?"pointer":"default";allume(i)});capt.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")allume(0)});
  const nomBloc=i=>{const b=blocs.find(x=>+x.dataset.c===i);return b?(b.querySelector("div")||b).textContent.replace(/^[^|]*\|\s*/,"").trim():""};
  capt.addEventListener("click",ev=>{if(!TACTILE)return;const i=pointe(ev);if(!i||i===cur){allume(0);tapNom(z,null);return}allume(i);tapNom(z,nomBloc(i))});
  blocs.forEach(b=>{b.addEventListener("pointerenter",ev=>{if(ev.pointerType!=="touch")allume(+b.dataset.c)});b.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")allume(0)});b.addEventListener("click",()=>{if(!TACTILE)return;const i=+b.dataset.c;allume(i===cur?0:i)})});
  new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting){prend();ob.disconnect()}},{rootMargin:"300px"}).observe(z)})}

/* ---------- formulaires interactifs : une question par écran ---------- */
const QZ_GRATUIT=true;
const aExp=e=>R=>(R.experiences||[]).includes(e);
const QZ_CFG={
 adhesion:{envoi:"Valider le formulaire",carte:true,brouillon:true,Q:[
  {k:"champs",t:"Prénom et Nom de famille",ch:[["prenom","Prénom","given-name"],["nom","Nom de famille","family-name"]]},
  {k:"tel",t:"Numéro de Téléphone",opt:1},
  {k:"mail",t:"E-mail"},
  {k:"texte",t:"Adresse",n:"adresse",ph:"Adresse",ac:"street-address"},
  {k:"commune",t:"Commune"},
  {k:"zone",t:"Pourquoi voulez-vous intégrer le PGR ?",n:"motivations",ph:"Vos motivations"},
  {k:"choix",t:"Ambition au sein du Parti",n:"ambition",o:["Devenir un membre simple", "Devenir membre d'un Organe Partisan", "Devenir membre d'une Administration Partisane", "Devenir Candidat pour le Parti", "Devenir membre de l'Organisation Territoriale Partisane"]},
  {k:"photo",t:"Photo d'identité",aide:"Cette photo sera reprise pour votre carte de membre."},
  {k:"multi",t:"Expériences passées",n:"experiences",aide:"(Optionnel)",opt:1,o:["Études supérieures","Expérience Professionnelle","Expérience Politique","Expérience Supplémentaire"]},
  {k:"choix",sec:"Études supérieures",si:aExp("Études supérieures"),t:"Niveau d'Études",n:"etudes_niveau",o:["BAC","BAC + 3","BAC + 5","BAC + 6","BAC + 8","BAC + 10 ou plus"]},
  {k:"texte",sec:"Études supérieures",si:aExp("Études supérieures"),t:"Dénomination du dernier Diplôme",n:"etudes_diplome",ph:"Dénomination du dernier Diplôme"},
  {k:"texte",sec:"Études supérieures",si:aExp("Études supérieures"),t:"Autres Diplômes",n:"etudes_autres",ph:"Autres Diplômes",opt:1},
  {k:"date",sec:"Études supérieures",si:aExp("Études supérieures"),t:"Date d'Obtention du dernier Diplôme",p:"etudes_date_"},
  {k:"zone",sec:"Expérience Professionnelle",si:aExp("Expérience Professionnelle"),t:"Description des expériences Professionnelles Passées",n:"pro_description",ph:"Description des expériences Professionnelles Passées"},
  {k:"texte",sec:"Expérience Professionnelle",si:aExp("Expérience Professionnelle"),t:"Intitulé de la Dernière Expérience Professionnelle.",n:"pro_intitule",ph:"Intitulé de la Dernière Expérience Professionnelle."},
  {k:"fichiers",sec:"Expérience Professionnelle",si:aExp("Expérience Professionnelle"),t:"Curriculum Vitae",n:"cv",opt:1,aide:"Envoyer ici votre Curriculum Vitae pour présenter vos expériences professionnelles passées."},
  {k:"zone",sec:"Expérience Professionnelle",si:aExp("Expérience Professionnelle"),t:"Que peuvent apporter au Parti ces Expériences Professionnelles ?",n:"pro_apport"},
  {k:"zone",sec:"Expérience Politique",si:aExp("Expérience Politique"),t:"Description des expériences Politiques Passées",n:"pol_description",ph:"Description des expériences Politiques Passées"},
  {k:"fichiers",sec:"Expérience Politique",si:aExp("Expérience Politique"),t:"Curriculum Personalis rei Publicae",n:"cprp",opt:1,aide:"Envoyer ici votre Curriculum Personalis rei publicae pour présenter vos expériences politiques passées ainsi que l'évolution de votre idéologie politique."},
  {k:"zone",sec:"Expérience Politique",si:aExp("Expérience Politique"),t:"Qu'avez-vous appris, lors de ces expériences Politiques Passées, pouvant aider le Parti ?",n:"pol_appris"},
  {k:"zone",sec:"Expérience Supplémentaire",si:aExp("Expérience Supplémentaire"),t:"Décrivez vos autres expériences",n:"autres_experiences",ph:"Décrivez vos autres expériences"},
  /* Formules d'adhésion : masquées tant que l'adhésion est gratuite (QZ_GRATUIT=false pour les rouvrir) */
  {k:"choix",t:"Quel Type d'Adhésion choisissez-vous ?",n:"formule",cache:()=>QZ_GRATUIT,o:["DEVENIR PARTISAN","DEVENIR PARTISAN HONORABLE","DEVENIR PARTISAN DE PRESTIGE"],note:"Correspondant aux différentes formules d'adhésions au sein du Parti n'entraînant aucune différenciation ou avantage pour les membres autres que ceux énoncés au sein de la page décrivant les différentes formules d'adhésion."},
  {k:"serment"}]},
 morale:{envoi:"Envoyer",Q:[
  {k:"champs",t:"Prénom et Nom de famille",ch:[["nom","Prénom et Nom de famille","name"]]},
  {k:"tel",t:"Numéro de Téléphone",opt:1},
  {k:"mail",t:"E-mail"},
  {k:"date",t:"Date de naissance"},
  {k:"section",t:"Principes moraux"},
  {k:"choix",t:"Avez-vous un casier judiciaire vierge ?",n:"casier",o:["Oui","Non"]},
  {k:"zone",sec:"Principes moraux",si:R=>R.casier==="Non",t:"Précisez-en la raison.",n:"casier_raison",ph:"Précisez-en la raison."},
  {k:"choix",t:"Rapport au Tabac.",n:"tabac",o:["Je n'ai jamais fumé.", "Je n'ai fumé qu'une seule fois.", "J'ai déjà fumé plusieurs fois.", "J'ai arrêté.", "Je fume quotidiennement."]},
  {k:"choix",t:"Rapport à la Drogue.",n:"drogue",o:["Je n'ai jamais consommé de drogue.", "J'ai déjà essayé la drogue.", "J'ai déjà essayé plusieurs fois de la drogue."]},
  {k:"rang",n:["valeur1","valeur2","valeur3","valeur_moins"],t:["Quelle est, pour vous, la valeur la plus importante ?","Quelle est, pour vous, la seconde valeur la plus importante ?","Quelle est, pour vous, la troisième valeur la plus importante ?","Quelle est, pour vous, la valeur la moins importante ?"],et:["I","II","III","La moins importante"],m:["I","II","III","−"],moins:[3],autre:"Autre",o:["Honneur", "Liberté", "Égalité", "Discipline", "Dignité", "Famille", "Respect", "Patrie", "Parti", "Responsabilité", "Justice", "Équité", "Au mérite", "Prestige", "Argent", "Gentillesse", "Discrétion", "Pouvoir", "Douceur", "Autre"]},
  {k:"section",t:"Mœurs"},
  {k:"choix",t:"Quelle est votre situation Familiale ?",n:"famille",o:["Seule ou Seul","En relation","Mariée ou Marié","Veuve ou Veuf"]},
  {k:"choix",sec:"Mœurs",si:R=>!!R.famille&&R.famille!=="Seule ou Seul",t:"Votre partenaire est ... partenaire de votre vie.",n:"partenaire",o:["Le ou La première et l'unique.","Le ou La deuxième.","Le ou La Troisième ou plus."]},
  {k:"choix",sec:"Mœurs",si:R=>!!R.famille&&R.famille!=="Seule ou Seul",t:"Combien d'enfants avez-vous ?",n:"enfants",o:["Aucun.","Nous portons le premier.","Un seul.","Deux.","Trois ou plus."]},
  {k:"zone",t:"Quelle place accordez-vous au mariage ?",n:"mariage"},
  {k:"zone",t:"Quelle place accordez-vous aux ancêtres ?",n:"ancetres"},
  {k:"zone",t:"Quelle est votre vision de la Guerre ?",n:"guerre"},
  {k:"zone",t:"Quel est votre plus Grand But ?",n:"but"},
  {k:"rang",n:["systeme_plus","systeme_moins"],t:["Quel est, pour vous, le système politique le plus enviable ?","Quel est, pour vous, le système politique le moins enviable ?"],et:["Le plus enviable","Le moins enviable"],m:["+","−"],moins:[1],o:["Ochlocratie", "Méritocratie", "Théocratie", "Dikastocratie", "Anarchie", "Démocratie directe", "Démocratie libérale", "République", "Particratie", "Stratocratie", "Ploutocratie", "Oligarchie", "Démocratie représentative", "Démocratie indirecte", "Aristocratie", "Monarchie constitutionnelle", "Stochocratie", "Thymocratie", "Régime Directorial", "Régime Consulaire", "Diarchie", "Monarchie", "Empire", "Autocratie", "Monarchie absolue", "Tyrannie", "Dictature civile", "Dictature du Prolétariat", "Dictature militaire", "Totalitarisme"]},
  {k:"hommes",t:"Qui sont, pour vous, les quatre plus grands Hommes de l'Histoire ?",aide:"Par ordre, du plus grand au moins grand."},
  {k:"serment"}]},
 don:{envoi:"Donner",debut:true,Q:[
  {k:"champs",t:"Nom et Prénom",ch:[["nom","Nom et Prénom","name"]]},
  {k:"tel",t:"Numéro de Téléphone",opt:1},
  {k:"mail",t:"Adresse E-mail"},
  {k:"choix",t:"Membre du Parti",n:"membre",o:["Oui","Non"]},
  {k:"montant",t:"Montant du don",n:"montant",o:[20.25,202.5,2025]}]}
};
const QZ_EUR=n=>{const[e,c]=(+n).toFixed(2).split(".");return e.replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")+","+c+"\u00a0€"};
const QZ_MT=R=>{const v=R.montant_libre?parseFloat(String(R.montant_libre).replace(/\s/g,"").replace(",",".")):+R.montant;return v>0?Math.round(v*100)/100:0};
const QZ_DOCS=".pdf,.doc,.docx,.odt,.rtf,.txt,.pages,image/*";
const QZ_MOIS=["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],QZ_IND=["+33","+32","+41","+352","+377","+1","+44"],QZ_L="ABCDEFGHIJKLMNOPQRSTUVWXYZ",QZ_ROM=["I","II","III","IV"];
const nb=t=>esc(t).replace(/ ([?!:;])/g,"&nbsp;$1");
const terrTexte=o=>{if(!o)return"";const PV=["franc","gauloise","transalpine","corse","aquitaine","bretonne"],pid=o.p>=0?PV[o.p]:null,L=[];if(!pid)return"";
  const pv=PROV.find(v=>v.id===pid);L.push(pv.nom);
  if(pid==="gauloise"||pid==="franc"||pid==="transalpine"||pid==="bretonne"){const g=pid==="gauloise",f=pid==="franc",b=pid==="bretonne",C=(g?CI:f?CIF:b?CIBR:CITA).find(c=>c.i===o.c);if(C){const TT=(g?T:f?TF:b?TBR:TTA).find(t=>t.id===C.t);if(TT)L.push(TT.titre);L.push("Citée "+(g?C.n:avec(C.n)))}}
  else if(pid==="corse"){L.push("Terre Corse");if(o.c>0)L.push("Citée "+FRM.CO.N[o.c-1])}
  return L.join(" · ")};
const carteMembre=()=>`<div class="carte-m cm-img"><img src="img/carte-membre.webp" alt="La Carte de Membre du Parti Glorieux Rocherériste"></div>`;
function questionnaire(root,cfg){
  const Q=cfg.Q.filter(q=>!(q.cache&&q.cache())),REC=Q.length,FIN=Q.length+1;
  const R={ind:"+33"},sc=root.querySelector(".qz-scene"),bar=root.querySelector(".qz-barre i"),cpt=root.querySelector(".qz-cpt"),sec=root.querySelector(".qz-sec"),bP=root.querySelector(".qz-prec"),bS=root.querySelector(".qz-suiv"),ent=root.querySelector(".qz-ent"),msg=root.querySelector(".qz-msg");
  let i=-1,retour=false,occupe=false,sig=null,el=null,cur=0;
  const vis=q=>!q.si||q.si(R),nq=()=>Q.filter(q=>q.k!=="section"&&vis(q)).length;
  const apres=k=>{let j=k+1;while(j<REC&&!vis(Q[j]))j++;return j},avant=k=>{let j=k-1;while(j>=0&&!vis(Q[j]))j--;return j};
  const MO=v=>QZ_MOIS.includes(v),AN=v=>+v>=1900&&+v<=new Date().getFullYear();
  const complet=q=>{if(!vis(q))return true;const v=n=>String(R[n]||"").trim();switch(q.k){
      case"champs":return q.ch.every(c=>c[4]||v(c[0]));case"tel":return!v("tel")||v("tel").replace(/\D/g,"").length>=6;
      case"mail":return/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("mail"));case"texte":case"zone":return q.opt||!!v(q.n);
      case"choix":return!!R[q.n];case"multi":return q.opt||(R[q.n]||[]).length>0;case"commune":return!!R._c;case"photo":return!!R.photo;
      case"date":{const P=q.p||"";return+R[P+"jour"]>=1&&+R[P+"jour"]<=31&&MO(R[P+"mois"])&&AN(R[P+"annee"])}
      case"rang":return q.n.every(n=>R[n]&&(!q.autre||R[n]!==q.autre||String(R[n+"_preciser"]||"").trim()));case"hommes":return[1,2,3,4].every(m=>v("homme"+m));case"fichiers":return q.opt||(R[q.n]||[]).length>0;
      case"serment":return!!R.serment&&(R._sm==="s"?v("_st").length>1:!!R._sd);case"montant":{const m=QZ_MT(R);return m>0&&m<=7500}default:return true}};
  const num=k=>Q.slice(0,k+1).filter(q=>q.k!=="section"&&vis(q)).length;
  const section=k=>{if(Q[k]&&Q[k].sec)return Q[k].sec;for(let j=k;j>=0;j--)if(Q[j].k==="section")return Q[j].t;return""};
  const tete=(q,k)=>`<p class="q-n">${num(k)}</p><h2 class="q-t" tabindex="-1">${nb(q.t)}</h2>${q.aide?`<p class="q-aide">${esc(q.aide)}</p>`:""}`;
  const val=n=>esc(R[n]==null?"":R[n]);
  const rangCur=q=>{const j=q.n.findIndex(n=>!R[n]);return j<0?cur:j};
  function html(k){
    if(k===-1)return`<div class="q-intro">${typeof cfg.intro==="function"?cfg.intro():cfg.intro||""}<p class="q-nb">${nq()} questions</p><button type="button" class="btn p q-go">Commencer</button><p class="q-astuce si-souris">ou appuyez sur Entrée ↵</p></div>`;
    if(k===REC){let h=`<h2 class="q-t" tabindex="-1">Récapitulatif</h2><p class="q-aide">Vérifiez vos réponses avant de ${cfg.envoi==="Envoyer"?"les envoyer":"valider le formulaire"}.</p>`;
      if(cfg.carte)h+=`<div class="q-carte">${carteMembre()}</div>`;
      h+=`<dl class="q-recap">${lignes().map(([t,v,j])=>`<div><dt>${nb(t)}</dt><dd>${v}</dd>${j==null?"<span></span>":`<button type="button" class="q-mod" data-i="${j}">Modifier</button>`}</div>`).join("")}</dl>`;return h}
    if(k===FIN){if(cfg.merci)return cfg.merci();const tx=c=>{const e=document.querySelector(`[data-ed="${c}"]`);return e?esc(e.textContent.trim()):""};
      return`<div class="merci"><img src="img/logo.png" alt=""><h2 class="grave">Formulaire envoyé</h2><p>Votre formulaire a bien été envoyé au Parti Glorieux Rocherériste.</p>${cfg.carte&&tx("c27")?`<div class="merci-suite"><small>Prochaine étape</small><b>${tx("c27")}</b><span>${tx("c28")}</span></div><div class="merci-liens"><a class="btn" href="#histoire">Histoire du Parti</a><a class="btn" href="#institutions">Institutions et Organes</a></div>`:""}</div>`}
    const q=Q[k];
    switch(q.k){
      case"section":return`<div class="q-sect"><img src="img/logo.png" alt=""><h2 class="q-t grave" tabindex="-1">${esc(q.t)}</h2><div class="filet"><i></i></div></div>`;
      case"champs":return tete(q,k)+`<div class="q-champs">${q.ch.map(([n,ph,ac])=>`<input class="q-l" name="${n}" placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="${ac}" value="${val(n)}">`).join("")}</div>`;
      case"tel":return tete(q,k)+`<div class="q-tel"><select class="q-l" name="ind" aria-label="Indicatif du pays">${QZ_IND.map(x=>`<option${R.ind===x?" selected":""}>${x}</option>`).join("")}</select><input class="q-l" name="tel" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="Numéro de Téléphone" aria-label="Numéro de Téléphone" value="${val("tel")}"></div>`;
      case"mail":return tete(q,k)+`<div class="q-champs un"><input class="q-l" name="mail" type="email" inputmode="email" autocomplete="email" placeholder="E-mail" aria-label="E-mail" value="${val("mail")}"></div>`+(cfg.brouillon?`<p class="q-aide q-rappel">Si vous n'allez pas au bout, le Parti pourra vous écrire pour vous aider à terminer votre adhésion.</p>`:"");
      case"texte":return tete(q,k)+`<div class="q-champs un"><input class="q-l" name="${q.n}" autocomplete="${q.ac||"off"}" placeholder="${esc(q.ph||"")}" aria-label="${esc(q.t)}" value="${val(q.n)}"></div>`;
      case"zone":return tete(q,k)+`<textarea class="q-l" name="${q.n}" rows="4" placeholder="${esc(q.ph||"")}" aria-label="${esc(q.t)}">${val(q.n)}</textarea><p class="q-astuce si-souris">Maj + Entrée pour aller à la ligne</p>`;
      case"choix":return tete(q,k)+`<div class="q-ch" role="radiogroup" aria-label="${esc(q.t)}">${q.o.map((o,j)=>`<button type="button" class="q-o" role="radio" aria-checked="${R[q.n]===o}" data-j="${j}"><kbd>${QZ_L[j]}</kbd><span>${esc(o)}</span></button>`).join("")}</div>${q.note?`<p class="q-note">${esc(q.note)}</p>`:""}`;
      case"multi":return tete(q,k)+`<div class="q-ch" role="group" aria-label="${esc(q.t)}">${q.o.map((o,j)=>`<button type="button" class="q-o" role="checkbox" aria-checked="${(R[q.n]||[]).includes(o)}" data-j="${j}"><kbd>${QZ_L[j]}</kbd><span>${esc(o)}</span></button>`).join("")}</div>`;
      case"commune":return tete(q,k)+`<div class="q-commune"><input class="q-l" name="commune" autocomplete="off" placeholder="Nom ou code postal de votre commune" aria-label="Commune" role="combobox" aria-autocomplete="list" aria-expanded="false" value="${val("commune")}"><ul class="sug q-sug" role="listbox"></ul></div><div class="q-terr cm-res"></div>`;
      case"photo":return tete(q,k)+`<div class="q-photo"><label class="q-depot${R._ph?" plein":""}"><input type="file" accept="image/*" aria-label="Choisir une photo d'identité"><img alt=""${R._ph?` src="${R._ph}"`:" hidden"}><span class="q-depot-v"${R._ph?" hidden":""}><i>+</i>Choisir une photo<small class="si-souris">ou la déposer ici</small></span></label></div>`;
      case"date":{const P=q.p||"";return tete(q,k)+`<div class="q-date"><input class="q-l" name="${P}jour" data-d="j" inputmode="numeric" maxlength="2" placeholder="Jour" aria-label="Jour" value="${val(P+"jour")}"><select class="q-l" name="${P}mois" data-d="m" aria-label="Mois"><option value="">Mois</option>${QZ_MOIS.map(m=>`<option${R[P+"mois"]===m?" selected":""}>${m}</option>`).join("")}</select><input class="q-l" name="${P}annee" data-d="a" inputmode="numeric" maxlength="4" placeholder="Année" aria-label="Année" value="${val(P+"annee")}"></div>`}
      case"fichiers":return tete(q,k)+`<div class="q-fich"><label class="q-depot large"><input type="file" multiple accept="${QZ_DOCS}" aria-label="${esc(q.t)}"><span class="q-depot-v"><i>+</i>${esc(q.t)}<small class="si-souris">ou déposer les fichiers ici</small></span></label><ul class="q-fl"></ul></div>`;
      case"rang":{cur=rangCur(q);return`<p class="q-n">${num(k)}</p><h2 class="q-t" tabindex="-1" aria-live="polite">${nb(q.t[cur])}</h2><div class="q-slots" style="--n:${q.n.length}"></div><div class="q-prec"></div><div class="q-grille"></div>`}
      case"hommes":return tete(q,k)+`<div class="q-hommes">${[0,1,2,3].map(j=>`<div class="q-h"><b>${QZ_ROM[j]}</b><input class="q-l" name="homme${j+1}" aria-label="${["Le plus grand","Le deuxième","Le troisième","Le quatrième"][j]}" value="${val("homme"+(j+1))}"><span class="q-hb"><button type="button" data-m="-1" aria-label="Monter"${j===0?" disabled":""}>↑</button><button type="button" data-m="1" aria-label="Descendre"${j===3?" disabled":""}>↓</button></span></div>`).join("")}</div>`;
      case"montant":return tete(q,k)+`<div class="q-mt" role="radiogroup" aria-label="${esc(q.t)}">${q.o.map((o,j)=>`<button type="button" class="q-o q-mo" role="radio" aria-checked="${!R.montant_libre&&+R.montant===o}" data-v="${o}"><kbd>${QZ_L[j]}</kbd><span>${QZ_EUR(o)}</span></button>`).join("")}</div><div class="q-champs un q-mt-l"><input class="q-l" name="montant_libre" inputmode="decimal" placeholder="Saisissez un montant" aria-label="Autre montant, en euros" value="${val("montant_libre")}"><span class="q-eur" aria-hidden="true">€</span></div>`;
      case"serment":return`<p class="q-n">${num(k)}</p><label class="q-serment"><input type="checkbox"${R.serment?" checked":""}><span>Je jure sur l'Honneur la véracité de mes réponses.</span></label><div class="q-sign"><p class="q-lab">Signature</p><div class="sign"><div class="sign-m"><button type="button" data-m="d">Dessiner</button><button type="button" data-m="s">Saisir</button><button type="button" data-m="x">Effacer</button></div><canvas aria-label="Zone de signature"></canvas><input class="sign-t" placeholder="Saisissez votre nom" aria-label="Signature saisie" hidden></div></div>`;
    }}
  function lignes(){const L=[];Q.forEach((q,j)=>{if(!vis(q))return;switch(q.k){
      case"champs":L.push([q.t,esc(q.ch.map(c=>R[c[0]]).join(" ")),j]);break;
      case"tel":L.push([q.t,R.tel?esc(R.ind+" "+R.tel):"<i>—</i>",j]);break;
      case"mail":L.push([q.t,esc(R.mail),j]);break;
      case"texte":case"zone":L.push([q.t,esc(R[q.n]),j]);break;
      case"choix":L.push([q.t,esc(R[q.n]),j]);break;
      case"multi":L.push([q.t,(R[q.n]||[]).length?esc(R[q.n].join(", ")):"<i>—</i>",j]);break;
      case"commune":L.push([q.t,esc(R.commune)+(R._c&&terrTexte(R._c)?`<small>${esc(terrTexte(R._c))}</small>`:""),j]);break;
      case"photo":L.push([q.t,R._ph?`<img src="${R._ph}" alt="">`:"",j]);break;
      case"date":{const P=q.p||"";L.push([q.t,esc(`${R[P+"jour"]} ${R[P+"mois"]} ${R[P+"annee"]}`),j]);break}
      case"fichiers":L.push([q.t,(R[q.n]||[]).length?R[q.n].map(f=>esc(f.name)).join("<br>"):"<i>—</i>",j]);break;
      case"rang":q.n.forEach((n,m)=>L.push([q.t[m],esc(R[n])+(q.autre&&R[n]===q.autre&&R[n+"_preciser"]?` — ${esc(R[n+"_preciser"])}`:""),j]));break;
      case"hommes":L.push([q.t,[1,2,3,4].map(m=>`${QZ_ROM[m-1]}. ${esc(R["homme"+m])}`).join("<br>"),j]);break;
      case"montant":L.push([q.t,QZ_EUR(QZ_MT(R)),j]);break;
      case"serment":L.push(["Signature",R._sm==="s"?`<span class="sign-v">${esc(R._st)}</span>`:`<img src="${R._sd}" alt="Signature">`,j]);break}});if(cfg.extra)cfg.extra().forEach(x=>L.push([x[0],esc(x[1]),null]));return L}
  /* ----- validation ----- */
  const raison=q=>{const v=n=>String(R[n]||"").trim();switch(q.k){
      case"champs":return q.ch.length>1?"Merci de remplir chacun des champs.":"Merci de remplir ce champ.";
      case"tel":return"Ce numéro de téléphone semble incomplet.";
      case"mail":return v("mail")?"Cette adresse e-mail semble incomplète (par exemple : nom@domaine.fr).":"Merci d'indiquer votre adresse e-mail.";
      case"commune":return v("commune")?"Merci de choisir votre commune dans la liste proposée.":"Merci d'indiquer votre commune.";
      case"choix":return"Merci de choisir une réponse.";
      case"multi":return"Merci de choisir au moins une réponse.";
      case"photo":return"Merci d'ajouter une photo d'identité.";
      case"date":return"Cette date semble incomplète.";
      case"hommes":return"Merci de nommer les quatre.";
      case"serment":return!R.serment?"Merci de cocher le serment.":"Merci de signer.";
      case"montant":return QZ_MT(R)>7500?"Les dons d'une personne aux partis politiques sont plafonnés par la loi à 7\u00a0500\u00a0€ par an.":"Merci de choisir ou de saisir le montant du don.";
      default:return"Merci de répondre à cette question."}};
  function valide(){const q=Q[i];if(!q)return true;let ok=true;const bad=e=>{ok=false;if(e)e.classList.add("invalide")};
    el.querySelectorAll(".invalide").forEach(e=>e.classList.remove("invalide"));
    switch(q.k){
      case"champs":q.ch.forEach(c=>{if(!String(R[c[0]]||"").trim())bad(el.querySelector(`[name=${c[0]}]`))});break;
      case"tel":if(R.tel&&R.tel.replace(/\D/g,"").length<6)bad(el.querySelector("[name=tel]"));break;
      case"mail":if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((R.mail||"").trim()))bad(el.querySelector("[name=mail]"));break;
      case"texte":case"zone":if(!q.opt&&!String(R[q.n]||"").trim())bad(el.querySelector(`[name=${q.n}]`));break;
      case"fichiers":if(!q.opt&&!(R[q.n]||[]).length)bad(el.querySelector(".q-depot"));break;
      case"choix":if(!R[q.n])bad(el.querySelector(".q-ch"));break;
      case"commune":if(!R._c)bad(el.querySelector("[name=commune]"));break;
      case"photo":if(!R.photo)bad(el.querySelector(".q-depot"));break;
      case"date":{const P=q.p||"",j=+R[P+"jour"];if(!(j>=1&&j<=31))bad(el.querySelector("[data-d=j]"));if(!MO(R[P+"mois"]))bad(el.querySelector("[data-d=m]"));if(!AN(R[P+"annee"]))bad(el.querySelector("[data-d=a]"));break}
      case"rang":q.n.forEach((n,m)=>{if(!R[n])bad(el.querySelectorAll(".q-slot")[m]);else if(q.autre&&R[n]===q.autre&&!String(R[n+"_preciser"]||"").trim())bad(el.querySelector(`[data-p="${n}_preciser"]`))});break;
      case"hommes":[1,2,3,4].forEach(m=>{if(!String(R["homme"+m]||"").trim())bad(el.querySelector(`[name=homme${m}]`))});break;
      case"serment":if(!R.serment)bad(el.querySelector(".q-serment"));if(!sig||!sig.ok())bad(el.querySelector(sig&&sig.mode()==="s"?".sign-t":".sign canvas"));break;
      case"montant":{const m=QZ_MT(R);if(!(m>0&&m<=7500))bad(el.querySelector(R.montant_libre?"[name=montant_libre]":".q-mt"));break}}
    if(!ok){msg.textContent=(q.k==="photo"||q.k==="fichiers")&&R._err?R._err:raison(q);const z=el.querySelector(".invalide");(z||el).classList.remove("secoue");void (z||el).offsetWidth;(z||el).classList.add("secoue");const f=el.querySelector("input.invalide,textarea.invalide,select.invalide");if(f&&!TACTILE)f.focus()}
    return ok}
  /* ----- navigation ----- */
  function vers(k,dir){if(occupe||k===i)return;occupe=true;if(sig){sig.garde();sig=null}msg.textContent="";
    const old=sc.firstElementChild;const go=()=>{rend(k,dir);occupe=false};
    if(old&&!matchMedia("(prefers-reduced-motion: reduce)").matches){old.classList.add(dir>0?"s-h":"s-b");setTimeout(go,240)}else go()}
  function suivant(){if(i===FIN)return;if(i===REC){envoie();return}if(i>=0&&!valide())return;
    if(retour&&i>=0){let j=apres(i);while(j<REC&&complet(Q[j]))j=apres(j);if(j>=REC)retour=false;vers(j,1);return}vers(apres(i),1)}
  function precedent(){const j=i===REC?avant(REC):avant(i);if(j<0)return;retour=false;vers(j,-1)}
  /* brouillon : réponses gardées sur l'appareil (jamais envoyées), e-mail et prénom signalés au Parti pour l'aider à terminer */
  const BK="pgr-brouillon-"+(root.id||"q");let BID=null,bT=0;
  const garde=()=>{if(!cfg.brouillon||i<0||i>REC)return;try{const o={};for(const[x,y]of Object.entries(R)){if(x==="_sd"||x==="_ph"||x==="_err"||x==="photo")continue;if(y instanceof Blob||(Array.isArray(y)&&y.some(z=>z instanceof Blob)))continue;o[x]=y}
      if(!BID)BID=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);localStorage.setItem(BK,JSON.stringify({R:o,i:i,t:Date.now(),id:BID}))}catch(e){}
    const mailOk=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(R.mail||"").trim());
    if(mailOk&&window.PGR_BROUILLON){clearTimeout(bT);bT=setTimeout(()=>{try{PGR_BROUILLON({id:BID,mail:String(R.mail).trim(),prenom:R.prenom||"",etape:num(i),total:nq()})}catch(e){}},800)}};
  const oublie=()=>{try{localStorage.removeItem(BK)}catch(e){}};
  function rend(k,dir){i=k;sc.innerHTML=`<div class="ecran ${dir>0?"e-h":"e-b"}">${html(k)}</div>`;el=sc.firstElementChild;
    const q=Q[k],totq=k>=0&&k<REC&&q.k!=="section",N=nq();
    bar.style.width=(k<0?0:k>=REC?100:Math.round((num(k)-(q.k==="section"?0:1))/N*100))+"%";
    cpt.textContent=totq?`${num(k)} / ${N}`:k===REC?"Récapitulatif":"";sec.textContent=k>=0&&k<REC?section(k):"";
    bP.hidden=k<=0||k===FIN;bS.hidden=k===-1||k===FIN;ent.hidden=k===-1||k===FIN||TACTILE;
    bS.innerHTML=k===REC?esc(cfg.envoi):retour?"Revenir au récapitulatif":"Continuer";bS.classList.toggle("p",true);
    lie(k);if(k>=0&&k<FIN)garde();
    const top=root.getBoundingClientRect().top,hh=($("tete")||{}).offsetHeight||0;if(dir&&(top<hh-4||top>(innerWidth<760?hh+24:innerHeight*.55)))scrollTo({top:scrollY+top-hh-14,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    const f=el.querySelector(".q-l:not([name=ind])");if(f&&!TACTILE&&dir)f.focus({preventScroll:true});else{const t=el.querySelector(".q-t");if(t&&dir)t.focus({preventScroll:true})}}
  /* ----- comportements de chaque écran ----- */
  function lie(k){
    el.querySelectorAll(".q-l").forEach(e=>{const ev=e.tagName==="SELECT"?"change":"input";e.addEventListener(ev,()=>{R[e.name]=e.value;e.classList.remove("invalide");if(msg.textContent)msg.textContent=""})});
    const go=el.querySelector(".q-go");if(go)go.addEventListener("click",()=>vers(0,1));
    el.querySelectorAll(".q-mod").forEach(b=>b.addEventListener("click",()=>{retour=true;vers(+b.dataset.i,-1)}));
    if(k===REC&&cfg.carte){const c=el.querySelector(".carte-m");if(c&&!TACTILE){c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty("--ry",(x*14).toFixed(2)+"deg");c.style.setProperty("--rx",(-y*10).toFixed(2)+"deg")});c.addEventListener("pointerleave",()=>{c.style.setProperty("--ry","0deg");c.style.setProperty("--rx","0deg")})}}
    const q=Q[k];if(!q)return;
    if(q.k==="choix"||q.k==="multi"){el.querySelectorAll(".q-o").forEach(b=>b.addEventListener("click",()=>{const o=q.o[+b.dataset.j];msg.textContent="";el.querySelector(".q-ch").classList.remove("invalide");
      if(q.k==="choix"){R[q.n]=o;el.querySelectorAll(".q-o").forEach(x=>x.setAttribute("aria-checked",String(x===b)));b.classList.remove("flash");void b.offsetWidth;b.classList.add("flash");const at=i;setTimeout(()=>{if(i===at&&!occupe)suivant()},430)}
      else{const L=R[q.n]||(R[q.n]=[]);const p=L.indexOf(o);if(p<0)L.push(o);else L.splice(p,1);q.o.forEach((x,j)=>{const y=el.querySelector(`.q-o[data-j="${j}"]`);y.setAttribute("aria-checked",String(L.includes(x)))});R[q.n]=q.o.filter(x=>L.includes(x))}}))}
    if(q.k==="date"){const j=el.querySelector("[data-d=j]"),m=el.querySelector("[data-d=m]"),a=el.querySelector("[data-d=a]");
      [j,a].forEach(x=>x.addEventListener("input",()=>{x.value=x.value.replace(/\D/g,"");R[x.name]=x.value}));j.addEventListener("input",()=>{if(j.value.length===2&&!TACTILE)m.focus()});m.addEventListener("change",()=>{if(!TACTILE)a.focus()})}
    if(q.k==="montant"){const box=el.querySelector(".q-mt"),li=el.querySelector("[name=montant_libre]");
      el.querySelectorAll(".q-mo").forEach(b=>b.addEventListener("click",()=>{R.montant=+b.dataset.v;R.montant_libre="";li.value="";li.classList.remove("invalide");box.classList.remove("invalide");msg.textContent="";
        el.querySelectorAll(".q-mo").forEach(x=>x.setAttribute("aria-checked",String(x===b)))}));
      li.addEventListener("input",()=>{li.value=li.value.replace(/[^\d ,.]/g,"");R.montant_libre=li.value;if(li.value.trim()){R.montant=0;el.querySelectorAll(".q-mo").forEach(x=>x.setAttribute("aria-checked","false"))}})}
    if(q.k==="tel"){const t=el.querySelector("[name=tel]");t.addEventListener("input",()=>{t.value=t.value.replace(/[^\d +().-]/g,"");R.tel=t.value})}
    if(q.k==="photo"){const lab=el.querySelector(".q-depot"),inp=lab.querySelector("input"),im=lab.querySelector("img"),v=lab.querySelector(".q-depot-v");
      const prend=fi=>{R._err="";if(!fi)return;if(!/^image\//.test(fi.type)){R._err="Le fichier choisi n'est pas une image.";valide();return}if(fi.size>8e6){R._err="La photo doit faire moins de 8 Mo.";valide();return}
        R.photo=fi;if(R._ph)URL.revokeObjectURL(R._ph);R._ph=URL.createObjectURL(fi);im.src=R._ph;im.hidden=false;v.hidden=true;lab.classList.add("plein");lab.classList.remove("invalide");msg.textContent=""};
      inp.addEventListener("change",()=>prend(inp.files[0]));
      ["dragenter","dragover"].forEach(t=>lab.addEventListener(t,e=>{e.preventDefault();lab.classList.add("sur")}));["dragleave","drop"].forEach(t=>lab.addEventListener(t,()=>lab.classList.remove("sur")));
      lab.addEventListener("drop",e=>{e.preventDefault();prend(e.dataTransfer.files[0])})}
    if(q.k==="fichiers"){const lab=el.querySelector(".q-depot"),inp=lab.querySelector("input"),ul=el.querySelector(".q-fl"),L=R[q.n]||(R[q.n]=[]);
      const to=o=>o<1e6?Math.max(1,Math.round(o/1e3))+" Ko":(o/1e6).toFixed(1).replace(".",",")+" Mo";
      const des=()=>{ul.innerHTML=L.map((f,j)=>`<li><span>${esc(f.name)}</span><small>${to(f.size)}</small><button type="button" data-x="${j}" aria-label="Retirer ${esc(f.name)}">✕</button></li>`).join("")};
      const ajoute=fs=>{R._err="";for(const f of fs){if(L.length>=5){R._err="Cinq fichiers au maximum.";break}if(f.size>15e6){R._err=`« ${f.name} » dépasse 15 Mo.`;continue}if(!L.some(x=>x.name===f.name&&x.size===f.size))L.push(f)}des();lab.classList.remove("invalide");msg.textContent=R._err||""};
      inp.addEventListener("change",()=>{ajoute([...inp.files]);inp.value=""});
      ["dragenter","dragover"].forEach(t=>lab.addEventListener(t,e=>{e.preventDefault();lab.classList.add("sur")}));["dragleave","drop"].forEach(t=>lab.addEventListener(t,()=>lab.classList.remove("sur")));
      lab.addEventListener("drop",e=>{e.preventDefault();ajoute([...e.dataTransfer.files])});
      ul.addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(b){L.splice(+b.dataset.x,1);des()}});des()}
    if(q.k==="hommes"){el.querySelectorAll(".q-hb button").forEach(b=>b.addEventListener("click",()=>{const row=b.closest(".q-h"),rows=[...el.querySelectorAll(".q-h")],a=rows.indexOf(row),c=a+ +b.dataset.m;if(c<0||c>3)return;
      const A="homme"+(a+1),C="homme"+(c+1),x=R[A]||"";R[A]=R[C]||"";R[C]=x;rows[a].querySelector("input").value=R[A];rows[c].querySelector("input").value=R[C];
      [rows[a],rows[c]].forEach(r=>{r.classList.remove("bouge");void r.offsetWidth;r.classList.add("bouge")});b.focus()}))}
    if(q.k==="rang"){const sl=el.querySelector(".q-slots"),gr=el.querySelector(".q-grille"),t=el.querySelector(".q-t"),pr=el.querySelector(".q-prec");
      const manque=()=>q.autre?q.n.find(n=>R[n]===q.autre&&!String(R[n+"_preciser"]||"").trim()):null;
      const dess=(chg)=>{sl.innerHTML=q.n.map((n,m)=>`<button type="button" class="q-slot${m===cur?" on":""}${R[n]?" plein":""}${q.moins.includes(m)?" moins":""}" data-s="${m}"><b>${esc(q.et[m])}</b><span>${R[n]?esc(R[n]):""}</span></button>`).join("");
        gr.innerHTML=q.o.map((o,j)=>{const m=q.n.findIndex(n=>R[n]===o);return`<button type="button" class="q-j${m>=0?" pris"+(q.moins.includes(m)?" moins":""):""}" data-j="${j}"${m>=0?` aria-pressed="true"`:""}>${m>=0?`<em>${q.m[m]}</em>`:""}${esc(o)}</button>`}).join("");
        if(q.autre){pr.innerHTML=q.n.map((n,m)=>R[n]===q.autre?`<label class="q-pr"><b>${esc(q.et[m])}</b><input class="q-l" data-p="${n}_preciser" placeholder="Préciser" aria-label="Préciser (${esc(q.et[m])})" value="${val(n+"_preciser")}"></label>`:"").join("");
          pr.querySelectorAll("input").forEach(x=>x.addEventListener("input",()=>{R[x.dataset.p]=x.value;x.classList.remove("invalide");if(msg.textContent)msg.textContent=""}))}
        if(chg){t.innerHTML=nb(q.t[cur]);t.classList.remove("change");void t.offsetWidth;t.classList.add("change")}};
      dess(false);
      sl.addEventListener("click",e=>{const b=e.target.closest(".q-slot");if(!b)return;const m=+b.dataset.s;if(R[q.n[m]]&&cur===m)R[q.n[m]]="";cur=m;dess(true)});
      gr.addEventListener("click",e=>{const b=e.target.closest(".q-j");if(!b)return;msg.textContent="";const o=q.o[+b.dataset.j],m=q.n.findIndex(n=>R[n]===o);
        if(m>=0){R[q.n[m]]="";cur=m;dess(true);return}
        R[q.n[cur]]=o;const nx=q.n.findIndex(n=>!R[n]);const av=cur;if(nx>=0)cur=nx;dess(nx>=0&&nx!==av);
        if(nx<0){const mq=manque();if(mq){const x=pr.querySelector(`[data-p="${mq}_preciser"]`);if(x)setTimeout(()=>x.focus(),60);return}const at=i;setTimeout(()=>{if(i===at&&!occupe)suivant()},650)}
        else if(o===q.autre){const x=pr.querySelector(`[data-p="${q.n[q.n.indexOf(q.n.find(n=>R[n]===o))]}_preciser"]`);if(x&&!TACTILE)setTimeout(()=>x.focus(),60)}})}
    if(q.k==="commune"){const c=el.querySelector("[name=commune]"),sg=el.querySelector(".q-sug"),tr=el.querySelector(".q-terr");let L=[],s=-1;
      const montreT=o=>{tr.classList.remove("vu");let h="";try{h=PGRC.panneaux(o)}catch(e){h=""}tr.innerHTML=h?`<div class="cm-grille">${h}</div>`:`<p class="q-aide">Cette commune ne figure pas sur la Carte Partisane.</p>`;requestAnimationFrame(()=>requestAnimationFrame(()=>tr.classList.add("vu")));
        const g=tr.querySelector(".cm-grille");if(g){const pose=l=>{if(l)g.dataset.l=l;else delete g.dataset.l};g.addEventListener("pointerover",e=>{if(e.pointerType==="touch"||TACTILE)return;const p=e.target.closest(".cm-p[data-l]");pose(p?p.dataset.l:null)});g.addEventListener("pointerleave",()=>pose(null));g.addEventListener("click",e=>{const p=e.target.closest(".cm-p[data-l]");if(p&&TACTILE)pose(g.dataset.l===p.dataset.l?null:p.dataset.l)})}};
      const des=()=>{sg.innerHTML=L.map((o,j)=>`<li role="option" data-i="${j}"${j===s?' class="on" aria-selected="true"':""}>${esc(o.n)}<span>${esc(o.cp)} · ${esc(o.d)}</span></li>`).join("");c.setAttribute("aria-expanded",String(!!L.length))};
      const cherche=()=>{const D=PGRC.D;if(!D){if(PGRC.nrm(c.value)){sg.innerHTML='<li class="q-att" aria-disabled="true">Chargement des communes…</li>';c.setAttribute("aria-expanded","true")}if(!c._att){c._att=1;Promise.resolve(PGRC.prend()).then(()=>{c._att=0;if(PGRC.D)cherche();else if(PGRC.nrm(c.value))sg.innerHTML='<li class="q-att" aria-disabled="true">La liste des communes n\'a pas pu être chargée. Réessayez dans un instant.</li>'})}return}const v=PGRC.nrm(c.value);s=-1;if(v.length<2){L=[];des();return}
        const cp=v.replace(/ /g,"");if(/^[0-9]+$/.test(cp))L=PGRC.parCP(cp);else{const a=[],b=[];for(const o of D){if(o.k.startsWith(v))a.push(o);else if(o.k.includes(" "+v))b.push(o)}a.sort((x,y)=>x.k.length-y.k.length||x.k.localeCompare(y.k));L=a.concat(b)}L=L.slice(0,7);des()};
      const pick=o=>{L=[];des();R.commune=`${o.n} (${o.cp})`;c.value=R.commune;R._c=o;c.classList.remove("invalide");msg.textContent="";montreT(o)};
      c.addEventListener("focus",()=>PGRC.prend());c.addEventListener("input",()=>{R._c=null;R.commune=c.value;tr.innerHTML="";cherche()});
      c.addEventListener("keydown",e=>{if(!L.length)return;if(e.key==="ArrowDown"){s=(s+1)%L.length;des();e.preventDefault()}else if(e.key==="ArrowUp"){s=(s-1+L.length)%L.length;des();e.preventDefault()}else if(e.key==="Enter"){pick(L[s<0?0:s]);e.preventDefault();e.stopPropagation()}else if(e.key==="Escape"){L=[];des()}});
      sg.addEventListener("pointerdown",e=>{const li=e.target.closest("li[data-i]");if(li){e.preventDefault();pick(L[+li.dataset.i])}});
      el.addEventListener("click",e=>{if(!e.target.closest(".q-commune")){L=[];des()}});
      if(R._c)montreT(R._c)}
    if(q.k==="serment"){const cb=el.querySelector(".q-serment input");cb.addEventListener("change",()=>{R.serment=cb.checked;el.querySelector(".q-serment").classList.remove("invalide");msg.textContent=""});sig=signature(el.querySelector(".sign"))}
  }
  function signature(box){const c=box.querySelector("canvas"),t=box.querySelector(".sign-t"),bt=[...box.querySelectorAll(".sign-m button")];let x=null,trace=!!(R._sm!=="s"&&R._sd),mode=R._sm||"d",bas=false;
    const taille=()=>{const r=c.getBoundingClientRect();if(!r.width)return;const keep=trace?c.toDataURL():null;c.width=r.width*devicePixelRatio;c.height=r.height*devicePixelRatio;x=c.getContext("2d");x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);x.lineWidth=2.3;x.lineCap="round";x.lineJoin="round";x.strokeStyle="#1d1810";
      const src=keep||(R._sm!=="s"&&R._sd);if(src&&trace){const im=new Image();im.onload=()=>x.drawImage(im,0,0,r.width,r.height);im.src=src}};
    const pos=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    c.addEventListener("pointerdown",e=>{if(!x)taille();bas=true;c.setPointerCapture(e.pointerId);const[a,b]=pos(e);x.beginPath();x.moveTo(a,b);x.lineTo(a+.1,b+.1);x.stroke()});
    c.addEventListener("pointermove",e=>{if(!bas)return;const[a,b]=pos(e);x.lineTo(a,b);x.stroke();trace=true;c.classList.remove("invalide");msg.textContent=""});
    const fin=()=>{bas=false};c.addEventListener("pointerup",fin);c.addEventListener("pointercancel",fin);
    t.value=R._st||"";t.addEventListener("input",()=>{R._st=t.value;t.classList.remove("invalide")});
    const mode_=m=>{mode=m;bt.forEach(z=>z.classList.toggle("on",z.dataset.m===m));c.hidden=m!=="d";t.hidden=m!=="s";if(m==="d")setTimeout(taille,20);else if(!TACTILE)t.focus()};
    bt.forEach(b=>b.addEventListener("click",()=>{if(b.dataset.m==="x"){trace=false;R._sd="";if(x)x.clearRect(0,0,c.width,c.height);t.value="";R._st="";return}mode_(b.dataset.m)}));
    mode_(mode);setTimeout(taille,30);addEventListener("resize",()=>{if(c.isConnected&&mode==="d")taille()});
    return{ok:()=>mode==="d"?trace:t.value.trim().length>1,mode:()=>mode,garde:()=>{R._sm=mode;if(mode==="d"&&trace)R._sd=c.toDataURL("image/png");R._st=t.value}}}
  const noms=q=>{switch(q.k){case"champs":return q.ch.map(c=>c[0]);case"tel":return R.tel?["ind","tel"]:[];case"mail":return["mail"];case"commune":return["commune"];
      case"texte":case"zone":case"choix":case"multi":return[q.n];case"date":{const P=q.p||"";return[P+"jour",P+"mois",P+"annee"]}case"rang":return q.n.concat(q.autre?q.n.filter(n=>R[n]===q.autre).map(n=>n+"_preciser"):[]);case"hommes":return["homme1","homme2","homme3","homme4"];case"serment":return["serment"];default:return[]}};
  function envoie(){if(cfg.envoyer){cfg.envoyer(R,{fin:()=>vers(FIN,1),msg:t=>{msg.textContent=t||""},bouton:bS});return}const d={formulaire:root.dataset.envoi,date:new Date().toISOString()},F={};
    Q.forEach(q=>{if(!vis(q))return;noms(q).forEach(n=>{const v=R[n];if(v!=null&&v!==""&&!(Array.isArray(v)&&!v.length))d[n]=v});if(q.k==="photo"&&R.photo)F.photo=R.photo;if(q.k==="fichiers"&&(R[q.n]||[]).length)F[q.n]=R[q.n]});
    if(R._c)d.commune_info={nom:R._c.n,cp:R._c.cp,dep:R._c.d,territoire:terrTexte(R._c)};d.signature=R._sm==="s"?R._st:R._sd;
    if(window.PGR_ENVOI){msg.textContent="Envoi en cours…";bS.disabled=true;PGR_ENVOI(d,F).then(()=>{bS.disabled=false;oublie();if(window.PGR_BROUILLON&&BID)try{PGR_BROUILLON({id:BID,mail:String(R.mail||"").trim(),termine:true})}catch(e){}vers(FIN,1)}).catch(()=>{bS.disabled=false;msg.textContent="L'envoi n'a pas abouti. Merci de réessayer."});return}
    msg.textContent="Le formulaire est complet. L'envoi sera ouvert à la mise en ligne du site."}
  bS.addEventListener("click",suivant);bP.addEventListener("click",precedent);
  document.addEventListener("keydown",e=>{if(!root.offsetParent||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const tg=e.target,tn=tg.tagName;
    if(e.key==="Enter"){if(tn==="TEXTAREA"&&e.shiftKey)return;if(tg.matches&&tg.matches(".q-o[role=checkbox]")){e.preventDefault();suivant();return}if(tn==="BUTTON"||tn==="A"||tn==="SELECT")return;if(tg.closest&&tg.closest(".page")&&!root.contains(tg)&&tg!==document.body)return;e.preventDefault();i===-1?vers(0,1):suivant();return}
    if(/^[a-z]$/i.test(e.key)&&!/INPUT|TEXTAREA|SELECT/.test(tn)&&i>=0&&i<REC){const q=Q[i];if(q.k==="choix"||q.k==="multi"){const j=QZ_L.indexOf(e.key.toUpperCase());const b=el.querySelector(`.q-o[data-j="${j}"]`);if(b){b.click();b.focus({preventScroll:true})}}}});
  let dep=cfg.debut?-1:0,repris=false;
  if(cfg.brouillon){try{const b=JSON.parse(localStorage.getItem(BK)||"null");if(b&&b.R&&Date.now()-b.t<30*864e5){Object.assign(R,b.R);BID=b.id||null;dep=Math.max(0,Math.min(b.i,REC));repris=true}else if(b)oublie()}catch(e){}
    const rp=new URLSearchParams(location.search).get("reprendre");
    const lit=()=>{if(!repris&&rp&&/^[0-9a-f-]{36}$/i.test(rp)&&window.PGR_BROUILLON_LIRE)PGR_BROUILLON_LIRE(rp).then(x=>{if(!x)return;BID=rp;if(x.prenom&&!R.prenom)R.prenom=x.prenom;if(x.email&&!R.mail)R.mail=x.email;if(i===0||i===-1){const at=i;i=-2;rend(at,0)}}).catch(()=>{})};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",lit,{once:true});else setTimeout(lit,0)}
  rend(dep,0);
  if(repris){msg.innerHTML=`Vous reprenez votre formulaire là où vous l'aviez laissé. <button type="button" class="qz-recommence" style="all:unset;cursor:pointer;text-decoration:underline">Recommencer</button>`;
    const rb=msg.querySelector(".qz-recommence");if(rb)rb.addEventListener("click",()=>{oublie();Object.keys(R).forEach(x=>delete R[x]);R.ind="+33";BID=null;retour=false;msg.textContent="";i=-2;rend(cfg.debut?-1:0,0)})}
  return{remet:()=>{oublie();Object.keys(R).forEach(x=>delete R[x]);R.ind="+33";BID=null;retour=false;i=-2;rend(cfg.debut?-1:0,0)}}}
questionnaire($("qsel"),QZ_CFG.adhesion);questionnaire($("qmor"),QZ_CFG.morale);

/* ---------- formulaire de don : une question par écran ---------- */
(()=>{const z=$("qdon");if(!z)return;
  const MOIS=["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const dlg=$("certif-dlg");
  const certificat=d=>{$("cf-nom").textContent=d.nom;$("cf-mt").textContent=QZ_EUR(d.montant);$("cf-lieu").textContent=`Fait à Loudes, le ${d.date.getDate()===1?"1er":d.date.getDate()} ${MOIS[d.date.getMonth()].toLowerCase()} ${d.date.getFullYear()}`;
    const rf=$("cf-ref");rf.hidden=!d.ref;rf.textContent=d.ref?"Référence du don : "+d.ref:"";try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
  $("cf-fermer").addEventListener("click",()=>dlg.close());
  $("cf-pdf").addEventListener("click",()=>{const w=document.createElement("div");w.id="impression";w.appendChild($("certif").cloneNode(true));w.firstChild.removeAttribute("id");document.body.appendChild(w);document.body.classList.add("imprime-certif");dlg.close();
    const fin=()=>{document.body.classList.remove("imprime-certif");w.remove();try{dlg.showModal()}catch(e){}};addEventListener("afterprint",fin,{once:true});print();setTimeout(()=>{if(document.body.contains(w))fin()},60000)});
  const ouvert=()=>!!window.PGR_DON;
  const cfg=QZ_CFG.don;
  cfg.intro=()=>`<img class="q-don-em" src="img/logo.png" alt="">${ouvert()?"":`<p class="q-don-etat">Le don en ligne n'est pas encore ouvert sur cette version du site.</p>`}`;
  cfg.extra=()=>{const d=new Date();return[["Date",`${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`,null]]};
  cfg.merci=()=>`<div class="merci"><img src="img/logo.png" alt=""><h2 class="grave">Merci</h2><p>Votre don a bien été reçu par le Parti Glorieux Rocherériste.</p><button type="button" class="btn" id="don-cert">Revoir le certificat</button></div>`;
  let dernier=null;
  cfg.envoyer=(R,ui)=>{const d={nom:String(R.nom||"").trim(),mail:String(R.mail||"").trim(),tel:String(R.tel||"").trim()?R.ind+" "+String(R.tel).trim():"",membre:R.membre==="Oui"?"oui":R.membre==="Non"?"non":"",montant:QZ_MT(R),date:new Date()};
    /* le certificat n'apparaît qu'une fois le paiement réellement confirmé */
    if(!ouvert()){ui.msg("Le don en ligne n'est pas encore ouvert sur cette version du site.");return}
    ui.msg("Paiement en cours…");ui.bouton.disabled=true;
    PGR_DON(d).then(r=>{ui.bouton.disabled=false;ui.msg("");dernier=Object.assign(d,{ref:r&&r.ref});ui.fin();setTimeout(()=>{const b=$("don-cert");if(b)b.addEventListener("click",()=>certificat(dernier))},300);certificat(dernier)})
      .catch(()=>{ui.bouton.disabled=false;ui.msg("Le paiement n'a pas abouti. Aucun montant n'a été prélevé.")})};
  /* la date du jour, remplie automatiquement, figure au récapitulatif */
  questionnaire(z,cfg)})();

/* ---------- recherche d'une commune ---------- */
const FRM={"AFF":{"g":[0.064319,3.521,0.090334,0.0],"f":[0.066667,0.0,0.098912,0.0],"ta":[0.0913,-0.0341,0.110834,-0.0413],"br":[0.0998, 0.0, 0.107991, 0.0]},"TDF":{"br:osismes":[7, 198, 336, 437, 1.288, 1.756, 98.712, 98.244],"br:coriosolites":[298, 249, 531, 440, 1.29, 1.573, 98.71, 98.427],"br:redons":[416, 292, 628, 535, 1.314, 1.148, 98.686, 98.852],"br:venetes":[152, 353, 597, 591, 0.958, 1.76, 99.042, 98.24],"br:retz":[383, 571, 628, 695, 1.07, 2.05, 98.93, 97.95],"br:andes":[371, 425, 935, 920, 2.575, 2.909, 97.425, 97.091],"br:aulerques":[581, 123, 996, 451, 1.451, 1.813, 98.549, 98.187],"br:abricatuens":[520, 237, 637, 307, 1.408, 2.317, 98.592, 97.683],"br:unelle":[468, 7, 623, 266, 1.865, 1.141, 98.135, 98.859],"br:baiocasses":[586, 94, 750, 243, 1.285, 1.415, 98.715, 98.585],"br:lexoviens":[738, 94, 857, 209, 1.519, 1.564, 98.481, 98.436],"g:ambarres":[1057,350,1337,661,0.0,0.0,99.852,100.0],"g:arvernes":[542,327,912,936,0.0,0.0,100.0,100.0],"g:bituriges":[330,62,780,515,3.421,0.0,100.0,100.0],"g:eduens":[693,6,1185,511,0.0,0.0,100.0,100.0],"g:gabales":[715,861,934,1107,0.0,0.0,100.0,100.0],"g:lemovices":[349,437,649,881,0.0,0.0,100.0,100.0],"g:mandubiens":[954,6,1109,232,0.0,0.0,100.0,100.0],"g:segusiaves":[858,464,1194,741,0.0,0.0,100.0,100.0],"g:sequanes":[1149,0,1500,516,0.0,0.0,100.0,100.0],"g:turonnes":[129,95,420,365,0.146,0.0,100.0,99.525],"g:velaves":[783,714,1071,1025,0.0,0.0,100.0,100.0],"f:alsace":[1263,465,1500,915,0.0,0.0,100.0,100.0],"f:aulerques":[0,660,229,884,0.0,0.0,100.0,100.0],"f:carnutes":[175,578,561,994,0.0,0.0,100.0,100.0],"f:champagne":[714,233,1165,1011,0.0,0.0,100.0,100.0],"f:lorraine":[936,344,1335,716,0.263,0.0,100.0,100.0],"f:morins":[382,0,818,271,0.0,0.0,100.0,100.0],"f:normandie":[130,257,419,474,0.0,0.0,100.0,100.0],"f:paris":[322,347,706,670,0.0,12.142,100.0,100.0],"f:picardie":[352,104,776,383,1.711,0.0,100.0,100.0],"f:senons":[410,541,848,852,0.0,0.0,100.0,100.0],"f:valois":[603,253,815,590,0.0,0.0,100.0,100.0],"f:vosges":[1131,634,1324,814,0.0,0.0,100.0,100.0],"ta:allobroges":[624,7,960,321,3.009,3.266,96.991,98.492],"ta:alpes":[771,145,1090,600,4.082,2.935,95.918,97.065],"ta:helviens":[543,295,704,483,4.153,3.611,95.847,96.389],"ta:voconces":[653,268,909,514,3.287,3.417,96.713,96.583],"ta:cavares":[556,481,751,678,3.258,3.234,96.742,96.766],"ta:volques":[414,454,637,656,2.86,3.155,97.14,96.845],"ta:provence":[666,439,1008,691,3.125,4.14,96.875,95.86],"ta:phoceennes":[722,657,939,733,2.985,7.58,97.015,92.42],"ta:narbonnaise":[192,559,489,897,3.222,2.895,96.778,98.33],"ta:rutenes":[129,338,422,646,3.193,3.047,96.749,96.898],"ta:tectosages":[7,517,295,891,3.245,2.537,96.696,97.439]},"PB":{"franc":[296,12,893,414],"gauloise":[339,320,828,729],"transalpine":[375,480,884,898],"corse":[1018,805,1128,973],"aquitaine":[186,488,495,860],"bretonne":[16,139,443,534]},"TDS":{"br:osismes":[1100, 807],"br:coriosolites":[1097, 900],"br:redons":[787, 900],"br:venetes":[1100, 599],"br:retz":[1100, 575],"br:andes":[932, 825],"br:aulerques":[1100, 881],"br:abricatuens":[1100, 669],"br:unelle":[551, 900],"br:baiocasses":[991, 900],"br:lexoviens":[926, 900],"g:ambarres":[677,700],"g:arvernes":[467,760],"g:bituriges":[760,736],"g:eduens":[760,726],"g:gabales":[605,682],"g:lemovices":[514,760],"g:mandubiens":[524,760],"g:segusiaves":[679,567],"g:sequanes":[519,760],"g:turonnes":[684,632],"g:velaves":[708,760],"f:alsace":[401,760],"f:aulerques":[760,737],"f:carnutes":[718,760],"f:champagne":[444,760],"f:lorraine":[760,683],"f:morins":[760,478],"f:normandie":[760,566],"f:paris":[760,733],"f:picardie":[760,489],"f:senons":[760,536],"f:valois":[481,760],"f:vosges":[760,709],"ta:allobroges":[864,796],"ta:alpes":[637,886],"ta:helviens":[626,720],"ta:voconces":[791,761],"ta:cavares":[798,804],"ta:volques":[909,824],"ta:provence":[832,628],"ta:phoceennes":[871,343],"ta:narbonnaise":[807,898],"ta:rutenes":[689,722],"ta:tectosages":[678,867]},"CO":{"S":[444,887],"C":[[1,0.0,30.665,72.297,51.071],[2,54.73,0.0,41.892,67.418],[3,14.414,17.024,64.189,33.822],[4,30.405,50.733,56.982,49.267]],"N":["d'AJACCIO","de Bastia","de Calvi","de Sartène"]},"BX":{"br":[1.477, 14.621, 35.498, 40.06],"g":[20.768,32.369,47.434,41.793],"f":[24.333,2.201,49.124,39.752],"c":[83.782,81.735,9.243,17.027],"ta":[31.16,49.248,41.751,42.357]}};
(()=>{const q=$("cm-q"),sug=$("cm-sug"),etat=$("cm-etat"),res=$("cm-res"),gr=$("cm-grille");let D=null,charge=null,liste=[],sel=-1;
  const nrm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/[^a-z0-9]+/g," ").trim();
  const prend=()=>charge||(charge=fetch("data/communes.txt").then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{D=t.split("\n").map(l=>{const a=l.split("|");return{n:a[0],cp:a[1],d:a[2],p:+a[3],c:+a[4],x:+a[5],y:+a[6],X:+a[7],Y:+a[8],k:nrm(a[0])}});etat.textContent="";if(q.value.trim())cherche()}).catch(()=>{charge=null;etat.textContent="La liste des communes n'a pas pu être chargée."}));
  q.addEventListener("focus",prend);
  const sansArt=t=>t.replace(/^(de la |de l |des |du |de |d )/,"").replace(/^(le |la |les |l )/,"");
  const chefCite=o=>{const pid=o.p>=0?PV[o.p]:null,L=pid==="gauloise"?CI:pid==="franc"?CIF:pid==="transalpine"?CITA:pid==="bretonne"?CIBR:null,C=L&&L.find(c=>c.i===o.c);return C&&sansArt(nrm(C.n))===sansArt(o.k)?1:0};
  const parCP=c=>D.filter(o=>o.cp.startsWith(c)).sort((a,b)=>(a.cp===c?0:1)-(b.cp===c?0:1)||chefCite(b)-chefCite(a));
  window.PGRC={prend,nrm,parCP,get D(){return D},panneaux:o=>{let r=[];construit(o,P=>{r=P});return r.join("")}};
  const cherche=()=>{const v=nrm(q.value);sel=-1;if(!D){if(v)etat.textContent="Chargement des communes…";prend();return}
    if(v.length<2){liste=[];dessine();return}
    let r;if(/^[0-9]+$/.test(v.replace(/ /g,""))){const c=v.replace(/ /g,"");r=parCP(c)}
    else{const a=[],b=[];for(const o of D){if(o.k.startsWith(v))a.push(o);else if(o.k.includes(" "+v)||o.k.includes(v))b.push(o)}a.sort((m,n)=>m.k.length-n.k.length||m.k.localeCompare(n.k));r=a.concat(b)}
    liste=r.slice(0,9);etat.textContent=r.length?"":"Aucune commune ne correspond.";dessine()};
  const dessine=()=>{sug.innerHTML=liste.map((o,i)=>`<li role="option" id="cm-o${i}" data-i="${i}"${i===sel?' class="on" aria-selected="true"':""}>${esc(o.n)}<span>${esc(o.cp)} · ${esc(o.d)}</span></li>`).join("");q.setAttribute("aria-expanded",String(!!liste.length));q.setAttribute("aria-activedescendant",sel>=0?"cm-o"+sel:"")};
  q.addEventListener("input",cherche);
  q.addEventListener("keydown",ev=>{if(!liste.length)return;if(ev.key==="ArrowDown"){sel=(sel+1)%liste.length;dessine();ev.preventDefault()}else if(ev.key==="ArrowUp"){sel=(sel-1+liste.length)%liste.length;dessine();ev.preventDefault()}else if(ev.key==="Enter"){choisit(liste[sel<0?0:sel]);ev.preventDefault()}else if(ev.key==="Escape"){liste=[];dessine()}});
  sug.addEventListener("pointerdown",ev=>{const li=ev.target.closest("li");if(li){ev.preventDefault();choisit(liste[+li.dataset.i])}});
  document.addEventListener("click",ev=>{if(!ev.target.closest(".rech")){liste=[];dessine()}});
  const sil=(ratio,couches,pt)=>`<div class="cm-sil" style="--r:calc(${ratio})">${couches}${pt?`<span class="cm-pt" style="left:${pt[0]}%;top:${pt[1]}%"></span>`:""}</div>`;
  const FULL=[0,0,100,100],nest=(o,i)=>[o[0]+i[0]*o[2]/100,o[1]+i[1]*o[3]/100,i[2]*o[2]/100,i[3]*o[3]/100];
  const lay=(m,box,cls)=>`<i class="${cls||""}" style="--m:url(/${m});left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%"></i>`;
  const hl=(m,box,lv)=>lay(m,box,"h "+lv);
  const PV=["franc","gauloise","transalpine","corse","aquitaine","bretonne"];
  const panneau=(lv,t,boite,val)=>`<div class="cm-p cadre"${lv?` data-l="${lv}" tabindex="0"`:""}><h3>${t}</h3><div class="boite">${boite}</div>${val}</div>`;
  const vide=t=>panneau("",t,`<p class="cm-vide">À venir.</p>`,"");
  function choisit(o){if(!o)return;liste=[];dessine();q.value=o.n;res.hidden=false;res.classList.remove("vu");delete gr.dataset.l;
    $("cm-nom").textContent=o.n;$("cm-info").textContent=`${o.cp?o.cp+" · ":""}Département ${o.d}`;construit(o,fin)}
  function construit(o,fin){
    const P=[],pid=o.p>=0?PV[o.p]:null,ptN=o.x||o.y?[o.x/12.15,o.y/9.85]:null;
    const N=[lay("img/base-fr.png",FULL),hl("img/base-fr.png",FULL,"nation")];
    if(!pid){P.push(panneau("nation","Nation",sil("1215/985",N.join(""),ptN),`<p class="val">La France</p>`));P.push(panneau("","Province",`<p class="cm-vide">Cette commune ne figure pas sur la Carte Partisane.</p>`,""));fin(P);return}
    N.push(hl(`img/p-${pid}.png`,FULL,"province d"));
    const pv=PROV.find(v=>v.id===pid),lienP=`<button type="button" class="val" data-h="${pid}">${esc(pv.nom)}</button>`;
    const g=pid==="gauloise",f=pid==="franc",ta=pid==="transalpine",br=pid==="bretonne";let PR="",TE="",CT="";
    if(g||f||ta||br){const k=g?"g":f?"f":br?"br":"ta",A=FRM.AFF[k],GF=FRM.BX[k],pp=[o.X*A[0]+A[1],o.Y*A[2]+A[3]];
      const C=(g?CI:f?CIF:br?CIBR:CITA).find(c=>c.i===o.c),tid=C?C.t:null,TT=(g?T:f?TF:br?TBR:TTA).find(t=>t.id===tid);
      const pimg=g?"img/base-ga.png":f?"img/fr/base-t.png":br?"img/br/base-t.png":"img/ta/base-t.png",timgP=tid?(g?`img/t-${tid}.png`:f?`img/fr/t-${tid}.png`:br?`img/br/t-${tid}.png`:`img/ta/t-${tid}.png`):null;
      PR=[lay(pimg,FULL),hl(pimg,FULL,"nation province")];
      if(timgP){N.push(hl(timgP,GF,"terre"));PR.push(hl(timgP,FULL,"terre d"))}
      P.push(panneau("nation","Nation",sil("1215/985",N.join(""),ptN),`<p class="val">La France</p>`));
      if(C&&TT){const tk=k+":"+tid,F=FRM.TDF[tk],S=FRM.TDS[tk],L=TD[tk][2].find(c=>c[0]===o.c);
        const Xp=v=>F[0]+(v-F[4])*(F[2]-F[0])/(F[6]-F[4]),Yp=v=>F[1]+(v-F[5])*(F[3]-F[1])/(F[7]-F[5]);
        const TdP=[Xp(0)*A[0]+A[1],Yp(0)*A[2]+A[3],(Xp(100)-Xp(0))*A[0],(Yp(100)-Yp(0))*A[2]];
        const tp=[F[4]+(o.X-F[0])*(F[6]-F[4])/(F[2]-F[0]),F[5]+(o.Y-F[1])*(F[7]-F[5])/(F[3]-F[1])];
        const timg=`img/td/${k}-${tid}-base.png`,cimg=`img/td/${k}-${tid}-${L&&L[5]||o.c}.png`;
        TE=[lay(timg,FULL),hl(timg,FULL,"nation province terre")];
        if(L){const CiT=[L[1],L[2],L[3],L[4]];N.push(hl(cimg,nest(nest(GF,TdP),CiT),"cite"));PR.push(hl(cimg,nest(TdP,CiT),"cite"));TE.push(hl(cimg,CiT,"cite d"))}
        P[0]=panneau("nation","Nation",sil("1215/985",N.join(""),ptN),`<p class="val">La France</p>`);
        P.push(panneau("province","Province",sil(g?"1100/811":f?"1100/742":br?"1100/1017":"1100/906",PR.join(""),pp),lienP));
        P.push(panneau("terre","Terre",sil(`${S[0]}/${S[1]}`,TE.join(""),tp),`<button type="button" class="val" data-h="${pid}" data-f="f-${tid}">${esc(TT.titre)}</button>`));
        if(L){const cw=L[3]*S[0],ch=L[4]*S[1];P.push(panneau("cite","Citée",sil(`${cw.toFixed(1)}/${ch.toFixed(1)}`,lay(cimg,FULL)+hl(cimg,FULL,"nation province terre cite"),[(tp[0]-L[1])/L[3]*100,(tp[1]-L[2])/L[4]*100]),`<button type="button" class="val" data-h="${pid}" data-f="f-${tid}">Citée ${esc(g?C.n:avec(C.n))}</button>`))}
      }else{P.push(panneau("province","Province",sil(g?"1100/811":f?"1100/742":br?"1100/1017":"1100/906",PR.join(""),pp),lienP))}}
    else if(pid==="corse"){const C=FRM.CO,S=C.S,CF=FRM.BX.c,px=[o.X/S[0]*100,o.Y/S[1]*100],L=C.C.find(c=>c[0]===o.c),isl="img/co/ile.png";
      N.push(hl(isl,CF,"terre"));const I=[lay(isl,FULL),hl(isl,FULL,"nation province terre d")],J=[lay(isl,FULL),hl(isl,FULL,"nation province terre")];
      if(L){const CiI=[L[1],L[2],L[3],L[4]],cimg=`img/co/c-${o.c}.png`;N.push(hl(cimg,nest(CF,CiI),"cite"));I.push(hl(cimg,CiI,"cite"));J.push(hl(cimg,CiI,"cite d"))}
      P.push(panneau("nation","Nation",sil("1215/985",N.join(""),ptN),`<p class="val">La France</p>`));
      P.push(panneau("province","Province",sil(`${S[0]}/${S[1]}`,I.join(""),px),lienP));
      P.push(panneau("terre","Terre",sil(`${S[0]}/${S[1]}`,J.join(""),px),`<button type="button" class="val" data-h="corse">Terre Corse<small>La Corse fait figure d'exception, une Province, une Terre, une île.</small></button>`));
      if(L){const cw=L[3]*S[0],ch=L[4]*S[1],cimg=`img/co/c-${o.c}.png`;P.push(panneau("cite","Citée",sil(`${cw.toFixed(1)}/${ch.toFixed(1)}`,lay(cimg,FULL)+hl(cimg,FULL,"nation province terre cite"),[(px[0]-L[1])/L[3]*100,(px[1]-L[2])/L[4]*100]),`<button type="button" class="val" data-h="corse">Citée ${esc(C.N[o.c-1])}</button>`))}}
    else{const B=FRM.PB[pid],bw=B[2]-B[0],bh=B[3]-B[1],inner=[-B[0]/bw*100,-B[1]/bh*100,121500/bw,98500/bh];
      P.push(panneau("nation","Nation",sil("1215/985",N.join(""),ptN),`<p class="val">La France</p>`));
      P.push(panneau("province","Province",sil(`${bw}/${bh}`,lay(`img/p-${pid}.png`,inner)+hl(`img/p-${pid}.png`,inner,"nation province"),[(o.x-B[0])/bw*100,(o.y-B[1])/bh*100]),lienP));
      P.push(vide("Terre"));P.push(vide("Citée"))}
    fin(P)}
  /* Terres et Cités des Provinces Transalpine et Bretonne : leurs cartes ont des teintes translucides ; on en tire une silhouette pleine, comme pour la Nation et la Province */
  const MSQ={},solide=u=>MSQ[u]||(MSQ[u]=new Promise(ok=>{const im=new Image();im.onload=()=>{try{const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext("2d");x.drawImage(im,0,0);
      const d=x.getImageData(0,0,c.width,c.height),p=d.data;for(let i=0;i<p.length;i+=4){const a=p[i+3]>10?255:0;p[i]=p[i+1]=p[i+2]=0;p[i+3]=a}x.putImageData(d,0,0);c.toBlob(b=>ok(b?URL.createObjectURL(b):u))}catch(e){ok(u)}};im.onerror=()=>ok(u);im.src=u}));
  const solidifie=r=>r.querySelectorAll("i[style*='img/td/ta-'],i[style*='img/td/br-']").forEach(el=>{const m=/url\(([^)]+)\)/.exec(el.style.getPropertyValue("--m")||"");if(m)solide(m[1]).then(u=>el.style.setProperty("--m","url("+u+")"))});
  function fin(P){gr.innerHTML=P.join("");solidifie(gr);requestAnimationFrame(()=>requestAnimationFrame(()=>res.classList.add("vu")));setTimeout(()=>res.scrollIntoView({behavior:"smooth",block:"start"}),60)}
  const pose=l=>{if(l)gr.dataset.l=l;else delete gr.dataset.l};
  gr.addEventListener("pointerover",ev=>{if(ev.pointerType==="touch"||TACTILE)return;const pn=ev.target.closest(".cm-p[data-l]");pose(pn?pn.dataset.l:null)});
  gr.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")pose(null)});
  gr.addEventListener("focusin",ev=>{const pn=ev.target.closest(".cm-p[data-l]");if(pn)pose(pn.dataset.l)});
  gr.addEventListener("focusout",ev=>{if(!gr.contains(ev.relatedTarget))pose(null)});
  gr.addEventListener("click",ev=>{const b=ev.target.closest("button.val");if(b){aller(b.dataset.h,b.dataset.f||null);return}
    const pn=ev.target.closest(".cm-p[data-l]");if(pn&&TACTILE)pose(gr.dataset.l===pn.dataset.l?null:pn.dataset.l)});
})();

/* ---------- échelles imbriquées ---------- */
const ech=$("ech");let echDemo=false;
const echL=l=>{if(l)ech.dataset.l=l;else delete ech.dataset.l};
ech.addEventListener("pointerover",ev=>{const li=ev.target.closest("li[data-l]");if(li){echDemo=true;echL(li.dataset.l)}});
ech.addEventListener("pointerleave",()=>echL(null));
ech.addEventListener("focusin",ev=>{const li=ev.target.closest("li[data-l]");if(li)echL(li.dataset.l)});
ech.addEventListener("focusout",()=>echL(null));
const ECH_GO={nation:["territoire","carte-partisane"],province:["gauloise",null],terre:["gauloise","f-velaves"],cite:["gauloise","f-velaves"]};
ech.addEventListener("click",ev=>{const li=ev.target.closest("li[data-l]");if(!li)return;const[h,f]=ECH_GO[li.dataset.l];aller(h,f)});
ech.addEventListener("keydown",ev=>{if(ev.key==="Enter"){const li=ev.target.closest("li[data-l]");if(li)li.click()}});
new IntersectionObserver((es,ob)=>{es.forEach(e=>{if(e.isIntersecting){ob.disconnect();let k=0;const seq=["province","terre","cite",null];const pas=()=>{if(echDemo)return;echL(seq[k]);if(++k<seq.length)setTimeout(pas,1150)};setTimeout(pas,700)}})},{threshold:.6}).observe(ech);

let enAttente=null;
function aller(h,f){enAttente=f;if(routeCourante()===h){route()}else allerA(h)}
function flash(id){const f=$(id);if(!f)return;f.scrollIntoView({behavior:"smooth",block:"start"});f.classList.remove("flash");void f.offsetWidth;f.classList.add("flash");f.querySelectorAll(".apparait").forEach(a=>a.classList.add("vu"))}
document.addEventListener("click",ev=>{const b=ev.target.closest("button[data-t],button[data-f]");if(b&&!b.closest(".zone"))flash("f-"+(b.dataset.f||b.dataset.t))});

/* ---------- Banniérettes des Partisans : rendu et fiche de profil ---------- */
const BNV=(()=>{
  const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  async function rend(img,etat,larg){if(!window.BN||!etat||!img)return false;try{const u=await BN.vignette(etat,larg);img.src=u;return true}catch(e){return false}}
  function textes(etat,nom){const L=window.BN?BN.libelle(etat):null;if(!L)return"";
    return`<span class="pp-rg">Rang ${L.rang}</span>${nom?`<b class="pp-nom">${esc(nom)}</b>`:""}<span class="pp-grade">${esc(L.nom)}</span><i class="pp-app">« ${esc(L.appellation)} »</i><ul class="pp-f">${L.fonctions.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`}
  function incline(el){if(!el||el._incl)return;el._incl=1;const reduit=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduit)return;
    el.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty("--ry",(x*16).toFixed(2)+"deg");el.style.setProperty("--rx",(-y*10).toFixed(2)+"deg");el.style.setProperty("--sx",((x+.5)*100).toFixed(1)+"%")});
    el.addEventListener("pointerleave",()=>{el.style.setProperty("--ry","0deg");el.style.setProperty("--rx","0deg")})}
  let d=null;
  function fiche(){if(d)return d;d=document.createElement("dialog");d.className="profil-p";
    d.innerHTML=`<button type="button" class="fermer" aria-label="Fermer">×</button><div class="pp-c grand"><div class="pp-v"><img alt=""></div><div class="pp-t"></div></div>`;
    document.body.appendChild(d);d.querySelector(".fermer").addEventListener("click",()=>d.close());d.addEventListener("click",e=>{if(e.target===d)d.close()});incline(d.querySelector(".pp-v"));return d}
  async function ouvre(etat,nom,plus){const f=fiche(),i=f.querySelector(".pp-v img");i.removeAttribute("src");i.alt=nom?"Banniérette de "+nom:"Banniérette";
    f.querySelector(".pp-t").innerHTML=textes(etat,nom)+(plus?`<p class="pp-plus">${esc(plus)}</p>`:"");if(!f.open)f.showModal();await rend(i,etat,640)}
  return{rend,textes,incline,ouvre}})();

/* ---------- compte PGR : connexion et accès aux espaces ---------- */
const PGRA=window.PGRA=(()=>{ /* aussi pour les scripts suivants : sans cela, « Publier » échoue dans les espaces des institutions */
  const actif=true,domaine=/(^|\.)parti-glorieux-rochereriste\.fr$/.test(location.hostname);
  const B="https://drcctfzkludeezasoido.supabase.co",K="sb_publishable_8Hfagm6807YcFt_ZiXot_g_BK7bxu4h",CLE="pgr-session";
  let S=null;try{S=JSON.parse(localStorage.getItem(CLE)||"null")}catch(e){}
  const garde=v=>{S=v;try{v?localStorage.setItem(CLE,JSON.stringify(v)):localStorage.removeItem(CLE)}catch(e){}};
  async function api(ch,o,t){o=o||{};const h=Object.assign({apikey:K,"Content-Type":"application/json"},o.h||{});if(t)h.Authorization="Bearer "+t;
    const r=await fetch(B+ch,{method:o.m||"GET",headers:h,body:o.b?JSON.stringify(o.b):undefined});const x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}
    if(!r.ok){const er=new Error("pgr");er.code=(j&&(j.error_code||j.erreur||j.error))||String(r.status);er.msg=j&&j.code==="P0001"&&j.message?j.message:null;throw er}return j}
  const sess=(j,mail,nom)=>({at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,mail:mail,nom:nom||""});
  const charge=t=>{try{const p=t.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");const b=atob(p+"=".repeat((4-p.length%4)%4));return JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}catch(e){return{}}};
  const aal=t=>charge(t).aal;
  /* retour de Google : la session arrive dans l'adresse */
  let RETOUR=null;
  (()=>{const h=location.hash||"";if(!/access_token=|error_description=/.test(h))return;const q=new URLSearchParams(h.slice(1));
    if(q.get("access_token")){const t=q.get("access_token"),p=charge(t),md=p.user_metadata||{};
      garde({at:t,rt:q.get("refresh_token"),exp:Date.now()+((+q.get("expires_in")||3600)-60)*1000,mail:p.email||"",nom:[md.nom,md.prenom].filter(Boolean).join(" ")||md.full_name||md.name||""});RETOUR="ok"}
    else RETOUR="erreur";
    try{history.replaceState(null,"",location.pathname+location.search+"#membre")}catch(e){location.hash="membre"}})();
  /* les autres onglets et les applications des Colonnes partagent cette session : si l'un d'eux l'a renouvelée, la plus récente est la bonne */
  const relit=()=>{try{const v=JSON.parse(localStorage.getItem(CLE)||"null");if(v&&v.at&&v.rt&&v.exp>S.exp&&charge(v.at).sub===charge(S.at).sub){S=v;return Date.now()<S.exp}}catch(e){}return false};
  async function jeton(){if(!S)return null;if(Date.now()<S.exp||relit())return S.at;
    try{const j=await api("/auth/v1/token?grant_type=refresh_token",{m:"POST",b:{refresh_token:S.rt}});garde(sess(j,S.mail,S.nom));return S.at}
    catch(e){if(e.code&&!/^5/.test(e.code)){if(relit())return S.at;garde(null)}return null}}
  return{actif,connecte:()=>actif&&!!S,mail:()=>S?S.mail:"",nom:()=>{if(!S)return"";const md=charge(S.at).user_metadata||{};return[md.nom,md.prenom].filter(Boolean).join(" ")||S.nom||""},uid:()=>S?charge(S.at).sub:null,
    retour:()=>RETOUR,domaine,
    niveau(){return S?aal(S.at):null},
    async debut(mail,mdp){const j=await api("/auth/v1/token?grant_type=password",{m:"POST",b:{email:mail,password:mdp}});
      const md=(j.user&&j.user.user_metadata)||{};garde(sess(j,(j.user&&j.user.email)||mail,[md.nom||md.last_name,md.prenom||md.first_name].filter(Boolean).join(" ")||md.full_name||md.name||""));return true},
    async google(){if(!domaine||window.top!==window){const er=new Error("pgr");er.code="google_hors_site";throw er}
      location.assign(B+"/auth/v1/authorize?provider=google&redirect_to="+encodeURIComponent(location.origin+"/"))},
    async iprha(mail,mdp){const IU="https://yzophtcwavpbivgahccq.supabase.co",IK="sb_publishable_20MgQ4y8KVHty9wWfNZ9iw_6W-78SWL";
      const r=await fetch(IU+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:IK,"Content-Type":"application/json"},body:JSON.stringify({email:mail,password:mdp})});
      const j=await r.json().catch(()=>({}));if(!r.ok){const er=new Error("pgr");er.code=j.error_code||"invalid_credentials";throw er}
      const x=await api("/functions/v1/pgr-acces",{m:"POST",b:{action:"iprha",jeton:j.access_token}});
      fetch(IU+"/auth/v1/logout",{method:"POST",headers:{apikey:IK,Authorization:"Bearer "+j.access_token}}).catch(()=>{});
      const v=await api("/auth/v1/verify",{m:"POST",b:{type:"magiclink",token_hash:x.token_hash}});
      const md=(v.user&&v.user.user_metadata)||{};garde(sess(v,x.email,[md.nom,md.prenom].filter(Boolean).join(" ")));return true},
    async facteur(){const t=await jeton();if(!t)return null;const u=await api("/auth/v1/user",{},t);const f=(u.factors||[]).find(x=>x.factor_type==="totp"&&x.status==="verified");return f?f.id:null},
    async inscrit(e){const t=(e&&e.at)||await jeton();const r=await api("/auth/v1/factors",{m:"POST",b:{factor_type:"totp",friendly_name:"Code PGR "+Date.now()}},t);return{fid:r.id,qr:r.totp.qr_code,secret:r.totp.secret}},
    async sceau(fid,code){const t=await jeton();let v=null;for(let n=0;;n++){const c=await api("/auth/v1/factors/"+fid+"/challenge",{m:"POST",b:{}},t);
        try{v=await api("/auth/v1/factors/"+fid+"/verify",{m:"POST",b:{challenge_id:c.id,code:code}},t);break}catch(er){if(er.code!=="mfa_ip_address_mismatch"||n>=3)throw er}}
      garde(sess(v,S.mail,S.nom));return true},
    async verifie(e,fid,code){let v=null;for(let n=0;;n++){const c=await api("/auth/v1/factors/"+fid+"/challenge",{m:"POST",b:{}},e.at);
        try{v=await api("/auth/v1/factors/"+fid+"/verify",{m:"POST",b:{challenge_id:c.id,code:code}},e.at);break}catch(er){if(er.code!=="mfa_ip_address_mismatch"||n>=3)throw er}}
      garde(sess(v,e.mail,e.nom));return v.access_token},
    async espaces(){const t=await jeton();if(!t)return null;
      return(await api("/rest/v1/acces_espaces?select=espace&membre=eq."+charge(t).sub,{},t)).map(x=>x.espace)},
    async estAdmin(){const t=await jeton();if(!t)return false;try{return(await api("/rest/v1/admins?select=membre&membre=eq."+charge(t).sub,{},t)).length>0}catch(e){return false}},
    async rest(ch,o){const t=await jeton();if(!t){const er=new Error("pgr");er.code="connexion_requise";throw er}return api(ch,o,t)},
    async pub(ch,b){return api(ch,{m:"POST",b:b||{}})},
    async fn(nom,b){const t=await jeton();return api("/functions/v1/"+nom,{m:"POST",b:b},t)},
    async oubli(email){return api("/functions/v1/pgr-compte",{m:"POST",b:{action:"oubli",email:email}})},
    async televerse(seau,chemin,f){const t=await jeton();const r=await fetch(B+"/storage/v1/object/"+seau+"/"+chemin.split("/").map(encodeURIComponent).join("/"),{method:"POST",headers:{apikey:K,Authorization:"Bearer "+t,"Content-Type":f.type||"application/octet-stream","x-upsert":"false"},body:f});if(!r.ok){const er=new Error("pgr");er.code="televersement_"+r.status;throw er}},
    async signe(seau,chemins,sec){if(!chemins.length)return[];const t=await jeton();const j=await api("/storage/v1/object/sign/"+seau,{m:"POST",b:{expiresIn:sec||3600,paths:chemins}},t);return j.map(x=>x.signedURL?B+"/storage/v1"+x.signedURL:null)},
    async efface(seau,chemins){if(!chemins.length)return;const t=await jeton();return api("/storage/v1/object/"+seau,{m:"DELETE",b:{prefixes:chemins}},t)},
    async valide(type,th){return api("/auth/v1/verify",{m:"POST",b:{type:type,token_hash:th}})},
    async utilisateur(at){return api("/auth/v1/user",{},at)},
    async motDePasse(at,mdp){return api("/auth/v1/user",{m:"PUT",b:{password:mdp}},at)},
    nomDe:u=>{const md=(u&&u.user_metadata)||{};return[md.nom,md.prenom].filter(Boolean).join(" ")},
    async sortie(){const t=S&&S.at;garde(null);if(t)try{await api("/auth/v1/logout",{m:"POST"},t)}catch(e){}}}
})();
let PERMIS=null,ESTADMIN=false,GES=null,ACT=null;const NOMS_E={};
const qrSrc=q=>{if(!q)return"";let v=q;if(/^data:/.test(q)){const i=q.indexOf(",");v=q.slice(i+1);if(!/^\s*</.test(v))return q}return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(v)};
document.querySelectorAll(".salles button[data-e]").forEach(b=>{NOMS_E[b.dataset.e]=b.innerHTML.replace(/<br>/g," ").replace(/\s+/g," ").trim()});
document.addEventListener("click",ev=>{const b=ev.target.closest("#salles-bt");if(!b)return;const o=b.getAttribute("aria-expanded")!=="false";b.setAttribute("aria-expanded",String(!o));document.getElementById("salles").classList.toggle("replie",o)});
function marque(){document.documentElement.toggleAttribute("data-admin",!!(PERMIS&&ESTADMIN));window.PGR_ADMIN_VU=true;setTimeout(()=>dispatchEvent(new Event("pgr-admin")),0);document.querySelectorAll(".salles button[data-e]").forEach(b=>b.classList.toggle("permis",!!PERMIS&&PERMIS.includes(b.dataset.e)));
  $("co-etat").hidden=!PERMIS;$("co-entree").hidden=!!PERMIS;$("co-ini").hidden=true;$("salles-t").hidden=!PERMIS;if(!PERMIS){$("salles").classList.remove("replie");$("salles-bt").setAttribute("aria-expanded","true")}if(window.MOI)MOI.rend();$("co-gestion").hidden=!(PERMIS&&ESTADMIN);$("nl-membre").title=PERMIS?"Connecté au compte PGR":"";if(!PERMIS)return;
  const nom=PGRA.nom(),mail=PGRA.mail(),n=PERMIS.length;
  $("co-nom").textContent=nom||mail;$("co-qui").textContent=nom?mail:"";$("co-qui").hidden=!nom;
  const sansCode=!n&&PGRA.niveau()!=="aal2";$("co-sceau").hidden=!sansCode;
  $("co-nb").textContent=n?(n>1?"Vous avez accès à "+n+" espaces, marqués d'or ci-dessous.":"Vous avez accès à 1 espace, marqué d'or ci-dessous."):sansCode?"Entrez votre code d'accès personnel pour afficher et ouvrir vos espaces internes.":"Aucun espace ne vous est encore ouvert.";
  $("co-ini").textContent=(nom?nom.split(/\s+/).slice(0,2).map(x=>x[0]):[mail[0]||"P"]).join("").toUpperCase()}
async function chargeEspaces(){if(PGRA.connecte()){try{PERMIS=await PGRA.espaces()}catch(e){PERMIS=null}}else PERMIS=null;ESTADMIN=PERMIS?await PGRA.estAdmin():false;marque();return PERMIS}
/* ---------- routage ---------- */
const PAGES=["accueil","recrutement","adhesion","histoire","actualites","application","institutions","territoire","discours","discours-exemple","membre","contact","legales","marche-rangs","confidentialite","presse","politique-recrutement","formulaires","commune","don","morale","demande"];
const RANGS=[["I","Uelnamon","Votre Uelnamon, ou Sire"],["II","Haut Caltu-Vellauni","Votre Haut Caltu-Vellauni"],["III","Caltu-Vellauni","Votre Caltu-Vellauni"],["IV","Katurigios","Votre Katurigios"],["V","Katuribaktos","Votre Katuribaktos"],["VI","Mori-Kantos","Votre Mori-Kantos"],["VII","Haut Partisan Dignitaire","Votre Haut Honorable"],["VIII","Haut Partisan Primordial","Votre Honorable"],["IX","Vergo-Partisan Primordial","Votre Honorable"],["X","Vergo-Partisan Honorable","Votre Honorable"],["XI","Vergo-Partisan","Partisan"],["XII","Partisan Primordial","Partisan"],["XIII","Partisan Honorable","Partisan"],["XIV","Partisan","Partisan"],["XV","Ambakti","Partisan"]];
(function(){const os=[...document.querySelectorAll(".av2-o")].map(o=>o.querySelector("img"));document.querySelectorAll(".av-lien [data-av]").forEach(im=>{const o=os[+im.dataset.av];if(o&&o.getAttribute("src"))im.src=o.getAttribute("src")})})();
(function(){const z=$("rangs");if(!z)return;
 const G=[["g1","le Directeur Général des Conseils",0,4],["g2","la Directrice Suprême d'Administration",4,7],["g3","le Conseil de Recrutement",7,15]];
 let ligne=0;const L=[],AU=[];
 G.forEach(([c,au,a,b],gi)=>{const d=ligne+1;L.push(`<li class="asc-sep ${c}"><span class="k">Gradation par</span><b>${esc(au)}</b><span class="pl">Rangs ${RANGS[a][0]} à ${RANGS[b-1][0]}</span></li>`);
  RANGS.slice(a,b).forEach((r,ii)=>{const k=a+ii;if(r[0]==="VII"){ligne++;L.push(`<li class="asc-lim" style="grid-row:${ligne}"><span>Les Partisans Passifs ne peuvent dépasser le Rang VII.</span></li>`)}
   ligne++;L.push(`<li class="asc-m ${c}" style="grid-row:${ligne};--k:${k}"><span class="asc-p"><span class="asc-in"><span class="asc-n">${r[0]}</span><span class="asc-g">${esc(r[1])}</span><span class="asc-a">${esc(r[2])}</span></span></span></li>`)});
  AU.push(`<li class="asc-au ${c}" style="grid-row:${d} / ${ligne+1};--d:${gi*.18}s"><span class="k">Gradation par</span><b>${esc(au)}</b><span class="pl">Rangs ${RANGS[a][0]} à ${RANGS[b-1][0]}</span></li>`)});
 const plaque=(id,cls,t)=>`<button type="button" class="asc-pl ${cls}" id="${id}" aria-expanded="false" aria-controls="asc-corps"><span class="asc-p"><span class="asc-in"><span class="asc-t">${t}</span><i class="asc-chev" aria-hidden="true"></i></span></span></button>`;
 z.innerHTML=`<div class="asc apparait" id="asc"><div class="asc-cr" aria-hidden="true"><i></i><img class="l" src="img/laurier-vert.webp" alt="" loading="lazy" decoding="async"><img class="e" src="img/logo-beige.webp" alt="" loading="lazy" decoding="async"></div><div class="asc-tete">${plaque("asc-grades","asc-qui","Qui Accorde les Grades ?")}${plaque("asc-marche","asc-titre","La Marche des Rangs")}<span aria-hidden="true"></span></div><div class="asc-corps" id="asc-corps"><div class="asc-pli"><ol class="asc-e">${L.join("")}${AU.join("")}</ol></div></div></div>`;
 {const A=$("asc"),bM=$("asc-marche"),bG=$("asc-grades"),lent=!matchMedia("(prefers-reduced-motion: reduce)").matches;let tF=0;
  const maj=()=>{bM.setAttribute("aria-expanded",A.classList.contains("ouvert"));bG.setAttribute("aria-expanded",A.classList.contains("grades"))};
  const ouvrir=()=>{clearTimeout(tF);A.classList.remove("fermeture");A.classList.add("ouvert","deja");maj()};
  const fermer=()=>{A.classList.remove("grades");if(!lent){A.classList.remove("ouvert");maj();return}A.classList.add("fermeture");maj();tF=setTimeout(()=>{A.classList.remove("ouvert","fermeture");maj()},520)};
  bM.addEventListener("click",()=>{A.classList.contains("ouvert")&&!A.classList.contains("fermeture")?fermer():ouvrir()});
  bG.addEventListener("click",()=>{if(A.classList.contains("grades")){A.classList.remove("grades");maj();return}
   const deja=A.classList.contains("ouvert")&&!A.classList.contains("fermeture");if(!deja)ouvrir();
   setTimeout(()=>{A.classList.add("grades");maj()},deja||!lent?0:1250)});}
 /* une vraie section, sur toute la largeur de la page */
 {const band=z.closest(".band"),ts=z.previousElementSibling;if(band&&ts&&ts.classList.contains("tsec")){const sec=document.createElement("section");sec.className="asc-sec";const lg=document.createElement("div");lg.className="large";sec.appendChild(lg);band.parentNode.insertBefore(sec,band);lg.appendChild(ts);lg.appendChild(z);band.classList.add("apres-asc")}}
 /* la Plaque Thoracique de chaque Rang, au survol ou au toucher */
 {const A=$("asc"),E=A.querySelector(".asc-e"),PQ=["I","II","III","IV","V-VI","V-VI","VII","VIII-X","VIII-X","VIII-X","XI-XV","XI-XV","XI-XV","XI-XV","XI-XV"];let P=null,ch=null;
  const vue=document.createElement("li");vue.className="asc-vue";vue.setAttribute("aria-hidden","true");vue.innerHTML=`<span class="asc-vue-k">Plaque Thoracique</span><span class="asc-vue-c"><img alt=""><i></i></span><span class="asc-vue-r"></span>`;E.appendChild(vue);
  const charge=()=>ch||(ch=fetch("img/bn/atelier.json").then(r=>r.json()).then(j=>{P={};for(const k of new Set(PQ))P[k]=j.L["plaque_"+k]&&j.L["plaque_"+k][0];return P}).catch(()=>{ch=null;return null}));
  $("asc-marche").addEventListener("click",charge,{once:true});$("asc-grades").addEventListener("click",charge,{once:true});
  const petit=()=>matchMedia("(max-width:760px)").matches;let cur=null;
  const montre=async m=>{const k=+getComputedStyle(m).getPropertyValue("--k");const p=await charge();if(!p)return;const u=p[PQ[k]];if(!u)return;
   const im=vue.querySelector("img");if(im.getAttribute("src")!==u){im.src=u;vue.querySelector(".asc-vue-c i").style.setProperty("--pm",`url("${u}")`);vue.classList.remove("eclat");void vue.offsetWidth;vue.classList.add("eclat")}
   vue.querySelector(".asc-vue-r").textContent="Rang "+RANGS[k][0];E.querySelectorAll(".asc-m.choisi").forEach(x=>x.classList.remove("choisi"));m.classList.add("choisi");cur=m;
   if(petit()){m.after(vue);vue.classList.add("on")}else{if(vue.parentNode!==E)E.appendChild(vue);vue.style.top=(m.offsetTop+m.offsetHeight/2)+"px";const er=E.getBoundingClientRect(),mr=m.getBoundingClientRect();vue.style.setProperty("--l",Math.max(8,er.right-168-mr.right-6)+"px");vue.classList.add("on")}};
  E.querySelectorAll(".asc-m").forEach(m=>{m.tabIndex=0;m.addEventListener("mouseenter",()=>{if(!petit())montre(m)});m.addEventListener("focus",()=>{if(!petit())montre(m)});
   m.addEventListener("click",()=>{if(petit()&&cur===m&&vue.classList.contains("on")){vue.classList.remove("on");m.classList.remove("choisi");cur=null;return}montre(m)})});
  E.addEventListener("mouseleave",()=>{if(!petit()){vue.classList.remove("on");E.querySelectorAll(".asc-m.choisi").forEach(x=>x.classList.remove("choisi"))}});
  $("asc-marche").addEventListener("click",()=>{vue.classList.remove("on")});}
 document.querySelectorAll(".mr-carte").forEach(c=>c.addEventListener("click",()=>{const v=c.getAttribute("aria-pressed")!=="true";c.setAttribute("aria-pressed",v);const t=c.parentElement.querySelector(".mr-tourne");if(t)t.textContent=v?"Cliquez pour revoir le recto":"Cliquez pour voir le verso"}));
})();
(function(){const vit=document.querySelector("#dist .dist-vit"),det=$("dist-det");if(!vit)return;
 const I={"fondateur": "<i class=\"dimg\" role=\"img\" aria-label=\"Grand Ordre du Fondateur\" style=\"background-position:0.0% 0.0%\"></i>", "legion": "<i class=\"dimg\" role=\"img\" aria-label=\"Légion Partisane\" style=\"background-position:33.3333% 0.0%\"></i>", "braves": "<i class=\"dimg\" role=\"img\" aria-label=\"Croix des Braves\" style=\"background-position:66.6667% 0.0%\"></i>", "dynastique": "<i class=\"dimg\" role=\"img\" aria-label=\"Ordre Dynastique\" style=\"background-position:100.0% 0.0%\"></i>", "palme": "<i class=\"dimg\" role=\"img\" aria-label=\"Palme Guerrière de la Glorieuse\" style=\"background-position:0.0% 50.0%\"></i>", "penseur": "<i class=\"dimg\" role=\"img\" aria-label=\"Tablette d&#39;Honneur du Penseur\" style=\"background-position:33.3333% 50.0%\"></i>", "province": "<i class=\"dimg\" role=\"img\" aria-label=\"Croix de Province\" style=\"background-position:66.6667% 50.0%\"></i>", "artisan": "<i class=\"dimg\" role=\"img\" aria-label=\"Croix de l&#39;Artisan\" style=\"background-position:100.0% 50.0%\"></i>", "gc_legion": "<i class=\"dimg\" role=\"img\" aria-label=\"Grand-Croix de la Légion Partisane\" style=\"background-position:0.0% 100.0%\"></i>", "gc_penseur": "<i class=\"dimg\" role=\"img\" aria-label=\"Grand-Croix de l&#39;Honneur du Penseur\" style=\"background-position:33.3333% 100.0%\"></i>", "gc_dynastique": "<i class=\"dimg\" role=\"img\" aria-label=\"Grand-Croix de l&#39;Ordre Dynastique\" style=\"background-position:66.6667% 100.0%\"></i>"};
 const D=[
  {id:"fondateur",num:"I",nom:"Grand Ordre du Fondateur",l:["Octogone d'or rempli de bleu foncé, portant « ROCHER » et « FONDATEUR DU PGR ».","Au centre, le logo de la Dynastie, le R, entouré de laurier.","Couronne de laurier en or aux feuilles recouvertes de blanc.","Couronne de chêne vert foncé avec, au centre, le logo de l'Union Impériale, le « A ».","Deux défenses de mastodonte en ivoire.","Pas de Grand-Croix."]},
  {id:"legion",num:"II",nom:"Légion Partisane",pour:"Honneur et Service pour le Parti.",l:["Étoile à huit branches en argent, dans une couronne de laurier vert foncé.","Au centre, sur fond bleu foncé, l'effigie en or entourée de « ROCHER » et « P G R ».","Une ou deux agrafes."],gc:{id:"gc_legion",nom:"Grand-Croix de la Légion Partisane",l:["Grande étoile à huit branches.","Au verso, sur velours rouge : la tête du Directeur Général des Conseils, « Grand-Croix » et la date."]}},
  {id:"braves",num:"III",nom:"Croix des Braves",pour:"Donnée spontanément par le Directeur Général des Conseils pour acte de Bravoure pour le Parti ou la France.",l:["Couronne de laurier vert foncé et trois étoiles à huit branches du Directeur Général des Conseils.","Décernée une deuxième ou une troisième fois : une ou deux agrafes ; puis une étoile.","Pas de Grand-Croix."]},
  {id:"dynastique",num:"IV",nom:"Ordre Dynastique",pour:"Deux enfants au sein du Parti avec la même personne, et Mariage.",l:["Une agrafe à quatre enfants, une seconde à six enfants."],gc:{id:"gc_dynastique",nom:"Grand-Croix de l'Ordre Dynastique",l:["Huit enfants au sein du Parti, et Mariage.","Au verso, sur velours rouge : le nom de famille, une étoile à huit branches par enfant."]}},
  {id:"palme",num:"V",nom:"Palme Guerrière de la Glorieuse",pour:"Combattant et Armée.",l:["Égale à l'Ordre Dynastique.","Palmes d'or croisées et épée.","Une ou deux agrafes, puis une étoile ; au verso, l'année d'obtention.","Pas de Grand-Croix."]},
  {id:"penseur",num:"",nom:"Tablette d'Honneur du Penseur",pour:"Les ouvrages.",l:["Parchemin de métal couleur beige ; une étoile pour une œuvre personnelle ou pour des œuvres collectives.","Une plume par ouvrage, de 1 à 20 ; un laurier de 21 à 50 ; un laurier d'or au-delà de 50.","Au verso : auteur du PGR, le nom de l'auteur."],gc:{id:"gc_penseur",nom:"Grand-Croix de l'Honneur du Penseur",l:["Croix de plumes à l'Améthyste de Haute-Loire.","Plus petite que les deux autres Grand-Croix, elle se porte sur le bras dominant.","Au verso : l'année du premier ouvrage en tant que Partisan, le nom, le prénom, PGR."]}},
  {id:"province",num:"",nom:"Croix de Province",pour:"La Croix de Terre et la Croix de Citée.",l:["Étoile à huit branches et deux branches de laurier ; un animal différent par Province.","Bronze, argent ou or : le grade de la médaille, en fonction des actes faits pour le Parti.","Au verso : la date d'intégration au Parti, la Province, la Terre et la Citée du Partisan.","Pas de Grand-Croix."]},
  {id:"artisan",num:"",nom:"Croix de l'Artisan",pour:"Une réalisation pour le Parti.",l:["Marteau entouré de laurier avec deux défenses de mastodonte, symbole du Directeur Général des Conseils qui donne la médaille.","Une étoile par réalisation pour le Parti.","Au verso : le nom de l'artisan, son métier, la date de la première réalisation."]}];
 vit.innerHTML=D.map((d,k)=>`<button type="button" class="dist-b" role="tab" aria-selected="${k===0}" data-k="${k}">${I[d.id]}<span>${d.num?d.num+" · ":""}${esc(d.nom)}</span></button>`).join("");
 let k=0,gc=false;
 function rend(){const d=D[k],x=gc&&d.gc?d.gc:d;
  det.innerHTML=`<div class="dist-fig">${I[x.id]}</div><div class="dist-tx"><span class="k">${d.num?"Distinction "+d.num:"Distinction du Parti"}</span><h3>${esc(x.nom)}</h3>${!gc&&d.pour?`<p class="pour">${esc(d.pour)}</p>`:""}<ul>${x.l.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>${d.gc?`<div class="dist-gc"><button type="button" data-gc="0" aria-pressed="${!gc}">L'insigne</button><button type="button" data-gc="1" aria-pressed="${gc}">La Grand-Croix</button></div>`:""}</div>`}
 vit.addEventListener("click",e=>{const b=e.target.closest(".dist-b");if(!b)return;k=+b.dataset.k;gc=false;vit.querySelectorAll(".dist-b").forEach(x=>x.setAttribute("aria-selected",x===b));rend()});
 det.addEventListener("click",e=>{const b=e.target.closest("[data-gc]");if(!b)return;gc=b.dataset.gc==="1";rend()});
 rend()})();
/* adresses propres (/recrutement/…) sur le domaine du Parti ; ancres # ailleurs (aperçu) */
const CHEMINS_ON=!!document.querySelector('base[href="/"]');
const CHEMINS=new Set(PAGES.concat(["franc","gauloise","transalpine","bretonne","aquitaine","corse"]));
function routeCourante(){const h=location.hash.slice(1);if(h)return h;if(!CHEMINS_ON)return "accueil";const p=location.pathname.replace(/^\/+|\/+$/g,"");return CHEMINS.has(p)?p:"accueil"}
function cleLien(v){v=v||"";return v.startsWith("#")?v.slice(1):(v.replace(/^\/+|\/+$/g,"")||"accueil")}
function allerA(h){if(CHEMINS_ON&&CHEMINS.has(h)){const u=h==="accueil"?"/":"/"+h+"/";if(location.pathname!==u||location.hash)history.pushState(null,"",u);dispatchEvent(new HashChangeEvent("hashchange"))}else location.hash=h}
function normalise(){if(!CHEMINS_ON)return;const h=location.hash.slice(1);if(h&&CHEMINS.has(h))history.replaceState(null,"",h==="accueil"?"/":"/"+h+"/")}
window.routeCourante=routeCourante;window.allerA=allerA;
const PARTI=["histoire","institutions","territoire","marche-rangs","contact"];
const menu=$("menu"),burger=$("burger"),der=$("deroul"),nlp=$("nl-parti"),tete=$("tete");
function route(){let h=routeCourante();const anc=$(h);if(anc&&!anc.classList.contains("page")&&anc.closest(".page.vue")){anc.scrollIntoView({behavior:"smooth"});return}
  /* une ancre d'une page cachée (lien partagé, rechargement) : ouvrir sa page puis y descendre */
  if(anc&&!anc.classList.contains("page")){const pg=anc.closest(".page");if(pg&&/^p-/.test(pg.id)&&pg.id!=="p-province"){history.replaceState(null,"","#"+pg.id.slice(2));route();setTimeout(()=>anc.scrollIntoView({behavior:"smooth",block:"start"}),450);return}}
  const pv=PROV.find(p=>p.id===h);
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("vue"));
  let cle=h;
  if(pv){const s=$("p-province");s.innerHTML=(h==="gauloise"?GAULE:h==="franc"?FRANC:h==="transalpine"?TRANSALPINE:h==="bretonne"?BRETONNE:h==="corse"?CORSE:ATTENTE(pv))+`<div class="band"><div class="large" id="prov-actu"></div></div>`;{const go=()=>window.PUB?PUB.actuProvince(h,$("prov-actu")):setTimeout(go,80);go()}s.classList.add("vue");cle="territoire";
    if(h==="gauloise"){const GA=carte("z-ga",1100,811,T.map(t=>({id:t.id,src:`img/t-${t.id}.png`})),c=>flash("f-"+c.id));lierListe("liste-terres",GA,T);carteCites("z-gc","liste-cites",CI,"img/c/carte-indice.png");cartesTerres(s)}
    if(h==="franc"){const FA=carte("z-fa",1100,742,TF.map(t=>({id:t.id,src:`img/fr/t-${t.id}.png`})),c=>flash("f-"+c.id));lierListe("liste-terres-f",FA,TF);carteCites("z-fc","liste-cites-f",CIF,"img/fr/c/carte-indice.png");cartesTerres(s)} if(h==="transalpine"){const TA=carte("z-ta",1100,906,TTA.map(t=>({id:t.id,src:`img/ta/t-${t.id}.png`})),c=>flash("f-"+c.id));lierListe("liste-terres-ta",TA,TTA);carteCites("z-tc","liste-cites-ta",CITA,"img/ta/c/carte-indice.png");cartesTerres(s)} if(h==="bretonne"){const BA=carte("z-br",1100,1017,TBR.map(t=>({id:t.id,src:`img/br/t-${t.id}.png`})),c=>flash("f-"+c.id));lierListe("liste-terres-br",BA,TBR);carteCites("z-bc","liste-cites-br",CIBR,"img/br/c/carte-indice.png");cartesTerres(s)}}
  else if(/^(bienvenue|mdp)\//.test(h)){cle="membre";$("p-activation").classList.add("vue");if(ACT)ACT.ouvre(h)}
  else if(h==="gestion"){cle="membre";if(ESTADMIN&&PGRA.niveau()==="aal2"){$("p-gestion").classList.add("vue");if(GES)GES.ouvre()}else{$("p-membre").classList.add("vue");if(ESTADMIN&&window.PGR_SCEAU)PGR_SCEAU("gestion")}}
  else if(h.startsWith("institution-")){cle="membre";$("p-institution").classList.add("vue");if(window.MOI)MOI.institution(h.slice(12));else setTimeout(route,80)} else if(h==="demande"||h.startsWith("demande/")){cle="recrutement";$("p-demande").classList.add("vue");const q=h.split("/");if(window.MOI)MOI.demande(q[1],q[2]);else setTimeout(route,80)} else if(h.startsWith("espace-")){const e=h.slice(7);cle="membre";if(PERMIS&&PERMIS.includes(e)&&PGRA.niveau()==="aal2"){$("esp-t").textContent=NOMS_E[e]||"Espace";$("p-espace").classList.add("vue");if(window.MOI)$("esp-pub").href="#"+MOI.publique(e);if(ESP)ESP.ouvre(e)}else{$("p-membre").classList.add("vue");if(PERMIS&&PERMIS.includes(e)&&window.PGR_SCEAU)PGR_SCEAU(e)}}
  else{if(!PAGES.includes(h))h=cle="accueil";$("p-"+h).classList.add("vue");if(h==="discours-exemple")cle="discours"}
  document.querySelectorAll("nav a.nl,.sous a").forEach(a=>a.classList.toggle("ici",cleLien(a.getAttribute("href"))===cle));
  nlp.classList.toggle("ici",PARTI.includes(cle));
  {const t=h==="accueil"?"":(document.querySelector(".page.vue h1")||{}).textContent||"";document.title=t&&t!=="Parti Glorieux Rocherériste"?t.trim()+" · Parti Glorieux Rocherériste":"Parti Glorieux Rocherériste"}
  fermeMenus();window.scrollTo(0,0);observe(document.querySelector(".page.vue"));drapeauVisible(h==="accueil");
  if(enAttente){const f=enAttente;enAttente=null;setTimeout(()=>flash(f),450)}}
const fermeMenus=()=>{menu.classList.remove("ouvert");burger.setAttribute("aria-expanded","false");der.classList.remove("ouvert");nlp.setAttribute("aria-expanded","false")};
burger.addEventListener("click",()=>{const o=menu.classList.toggle("ouvert");burger.setAttribute("aria-expanded",String(o));document.documentElement.style.setProperty("--ht",tete.offsetHeight+"px")});
nlp.addEventListener("click",ev=>{ev.stopPropagation();const o=der.classList.toggle("ouvert");nlp.setAttribute("aria-expanded",String(o))});
if(matchMedia("(hover:hover) and (min-width:1121px)").matches){let tm;der.addEventListener("pointerenter",()=>{clearTimeout(tm);der.classList.add("ouvert");nlp.setAttribute("aria-expanded","true")});der.addEventListener("pointerleave",()=>{tm=setTimeout(()=>{der.classList.remove("ouvert");nlp.setAttribute("aria-expanded","false")},180)})}
document.addEventListener("click",ev=>{if(!ev.target.closest("#deroul"))der.classList.remove("ouvert")});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")fermeMenus()});
let plein=false;const mesure=()=>{if(!plein)document.documentElement.style.setProperty("--hh",tete.offsetHeight+"px")};
addEventListener("scroll",()=>{const y=scrollY;if(!plein&&y>80){plein=true;tete.classList.add("plein")}else if(plein&&y<16){plein=false;tete.classList.remove("plein")}},{passive:true});
mesure();addEventListener("resize",mesure);addEventListener("load",mesure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mesure);



/* ---------- le drapeau qui flotte ---------- */
let drapeauVisible=()=>{};
(()=>{const cv=$("drapeau");if(!cv)return;const ctx=cv.getContext("2d");
  const SW=512,SH=949,PL=0,PB=0,PM=-0.5010,PC=426.12,NR=Math.hypot(1,PM),D=470,calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const Ti=new Image(),Mi=new Image();let n=0,pret=false,s,W,H,CW,CH,OX,ext,src,out,od,dd,x0,y0,bw,bh,tX,tY,tS,actif=false,surPage=true,enVue=true,raf=0,der=0;const t0=performance.now();
  Ti.onload=Mi.onload=()=>{if(++n===2)prepare()};Ti.src="img/drapeau-tissu.png";Mi.src="img/drapeau-mat.png";
  function prepare(){const r=cv.getBoundingClientRect();const hh=r.height||cv.parentNode.offsetHeight||700;s=Math.min(1,Math.max(.4,hh*Math.min(devicePixelRatio||1,2)/(SH+PB)));
    W=Math.round(SW*s);H=Math.round(SH*s);CW=Math.round((SW+PL)*s);CH=Math.round((SH+PB)*s);OX=Math.round(PL*s);cv.width=CW;cv.height=CH;
    const o=document.createElement("canvas");o.width=W;o.height=H;const c=o.getContext("2d");c.drawImage(Ti,0,0,W,H);src=c.getImageData(0,0,W,H).data;
    const m=Math.ceil(18*s);x0=Math.max(0,Math.floor(100*s)-m);y0=Math.max(0,Math.floor(172*s)-m);bw=W-x0;bh=H-y0;
    out=ctx.createImageData(bw,bh);od=out.data;dd=new Int16Array(bw*bh);
    for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const X=(x+x0)/s,Y=(y+y0)/s;dd[y*bw+x]=Math.min(D,Math.max(0,Math.round((X-(PM*Y+PC))/NR)))}
    tX=new Float32Array(D+1);tY=new Float32Array(D+1);tS=new Float32Array(D+1);pret=true;dessine(performance.now());boucle()}
  function dessine(now){const t=calme?0:(now-t0)/1000;
    for(let d=0;d<=D;d++){const f=Math.pow(Math.min(1,d/250),1.3),ph=d/165*6.2832-t*2.7;const a=7.5*f*Math.sin(ph),b=9*f*Math.sin(d/240*6.2832-t*1.9+1.3);
      tX[d]=(a+b*PM)/NR*s;tY[d]=(-a*PM+b)/NR*s;tS[d]=1+.12*f*Math.cos(ph)}
    const W4=W*4;let i=0;for(let y=0;y<bh;y++){const Y=y+y0;for(let x=0;x<bw;x++,i++){const d=dd[i],o=i<<2,fx=x+x0-tX[d],fy=Y-tY[d];
      if(fx<0||fy<0||fx>=W-1||fy>=H-1){od[o+3]=0;continue}
      const ix=fx|0,iy=fy|0,ax=fx-ix,ay=fy-iy,p=(iy*W+ix)<<2,q=p+W4;
      const a00=src[p+3]*(1-ax)*(1-ay),a10=src[p+7]*ax*(1-ay),a01=src[q+3]*(1-ax)*ay,a11=src[q+7]*ax*ay,al=a00+a10+a01+a11;
      if(al<2){od[o+3]=0;continue}const k=tS[d]/al;
      od[o]=(src[p]*a00+src[p+4]*a10+src[q]*a01+src[q+4]*a11)*k;od[o+1]=(src[p+1]*a00+src[p+5]*a10+src[q+1]*a01+src[q+5]*a11)*k;od[o+2]=(src[p+2]*a00+src[p+6]*a10+src[q+2]*a01+src[q+6]*a11)*k;od[o+3]=al}}
    ctx.clearRect(0,0,CW,CH);ctx.putImageData(out,x0+OX,y0);ctx.drawImage(Mi,OX,0,W,H)}
  function boucle(){cancelAnimationFrame(raf);if(!pret||calme||!(surPage&&enVue&&!document.hidden))return;const f=t=>{if(t-der>32){der=t;dessine(t)}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
  new IntersectionObserver(es=>{enVue=es[0].isIntersecting;boucle()}).observe(cv);
  document.addEventListener("visibilitychange",boucle);
  drapeauVisible=v=>{surPage=v;if(v&&pret&&Math.abs(cv.getBoundingClientRect().height*Math.min(devicePixelRatio||1,2)/(SH+PB)-s)>.15)prepare();else boucle()};
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(pret&&surPage)prepare()},250)});
})();

normalise();addEventListener("hashchange",()=>{normalise();route()});addEventListener("popstate",()=>{if(!location.hash)dispatchEvent(new HashChangeEvent("hashchange"))});
document.addEventListener("click",ev=>{if(ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;const a=ev.target.closest("a[href]");if(!a||a.target==="_blank")return;const v=a.getAttribute("href");let h=null;if(v.startsWith("#"))h=v.slice(1);else if(CHEMINS_ON&&/^\/[a-z-]*\/?$/.test(v))h=v.replace(/^\/+|\/+$/g,"")||"accueil";if(!h)return;if(CHEMINS_ON&&CHEMINS.has(h)){ev.preventDefault();allerA(h)}else if(CHEMINS_ON&&v.startsWith("#")&&location.pathname!=="/"){ev.preventDefault();location.hash=h}});route();
{const dlg=$("acces"),msg=$("co-msg"),ok=$("co-ok"),C=champCode($("code"));let cible=null,MODE="co",INS=null,FID=null;
  const TXT={co:"Se connecter",iprha:"Se connecter avec l'IPRHA",oubli:"Recevoir un lien",sceau:"Entrer dans l'espace",ins:"Valider le code"};
  const SOUS={co:"Un seul compte pour tout le Parti.",iprha:"Connectez-vous avec l'adresse et le mot de passe de votre compte IPRHA.",oubli:"Indiquez l'adresse de votre Compte PGR : un lien pour choisir un nouveau mot de passe vous sera envoyé.",sceau:"Pour entrer dans un espace interne, saisissez votre code d'accès personnel.",ins:"Première entrée dans un espace interne : mettez en place votre code d'accès personnel.",refus:"Votre Compte PGR n'a pas accès à cet espace."};
  const vis=(id,v)=>{$(id).hidden=!v};
  const mode=m=>{MODE=m;msg.textContent="";const id=m==="co"||m==="iprha"||m==="oubli";
    vis("co-voies",m==="co");vis("co-id",id);vis("co-mdp",m!=="oubli");vis("co-mdp-l",m!=="oubli");vis("co-ins",m==="ins");vis("co-code",m==="sceau"||m==="ins");
    ok.hidden=m==="refus";ok.textContent=TXT[m]||"Continuer";vis("co-oubli",m==="co");vis("co-retour",m==="iprha"||m==="oubli");
    $("co-mail-l").textContent=m==="iprha"?"Adresse e-mail du compte IPRHA":"Adresse e-mail";$("co-mdp-l").textContent=m==="iprha"?"Mot de passe IPRHA":"Mot de passe";
    $("acces-s").textContent=SOUS[m]||"";if(id)$("acces-t").textContent="Compte PGR"};
  const ouvre=m=>{mode(m);if(!dlg.open)try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
  const apres=async()=>{await chargeEspaces();$("co-mdp").value="";C.vide();dlg.close();
    if(cible&&cible!=="gestion"&&PERMIS&&PERMIS.includes(cible))aller("espace-"+cible);else if(/^#(espace-|gestion)/.test(location.hash))route()};
  window.PGR_CONNEXION=e=>{cible=e||null;ouvre("co");setTimeout(()=>$("co-mail").focus(),30)};
  window.PGR_SCEAU=async e=>{cible=e;if(!PGRA.connecte())return PGR_CONNEXION(e);$("acces-t").textContent=e==="gestion"?"Gestion":(NOMS_E[e]||"Espace interne");
    try{FID=await PGRA.facteur();if(!FID){INS=await PGRA.inscrit();$("co-qr").src=qrSrc(INS.qr);$("co-secret").textContent=INS.secret;C.vide();ouvre("ins")}else{C.vide();ouvre("sceau")}setTimeout(()=>C.focus(),30)}
    catch(er){ouvre("sceau");msg.textContent="Le code d'accès n'a pas pu être préparé. Merci de réessayer."}};
  $("co-ouvrir").addEventListener("click",()=>PGR_CONNEXION(null));
  $("fermer").addEventListener("click",()=>dlg.close());
  $("co-iprha").addEventListener("click",()=>{ouvre("iprha");$("co-mail").focus()});
  $("co-oubli").addEventListener("click",()=>{ouvre("oubli");$("co-mail").focus()});
  $("co-retour").addEventListener("click",()=>{ouvre("co");$("co-mail").focus()});
  $("co-google").addEventListener("click",async()=>{msg.textContent="";try{await PGRA.google()}catch(er){msg.textContent=er.code==="google_hors_site"?"La connexion avec Google s'ouvrira sur le site du Parti, parti-glorieux-rochereriste.fr. Ici, utilisez votre adresse e-mail.":"La connexion avec Google n'a pas abouti. Merci de réessayer."}});
  document.querySelector(".salles").addEventListener("click",ev=>{const b=ev.target.closest("button[data-e]");if(!b)return;const e=b.dataset.e;
    if(PERMIS&&PERMIS.includes(e)){aller("espace-"+e);return}
    aller(MOI.publique(e))});
  $("co-sceau").addEventListener("click",()=>window.PGR_SCEAU&&PGR_SCEAU(null));
  $("co-sortir").addEventListener("click",async()=>{await PGRA.sortie();PERMIS=null;ESTADMIN=false;marque();if(/^#(espace-|gestion)/.test(location.hash))aller("membre")});
  $("form-co").addEventListener("submit",async ev=>{ev.preventDefault();const m=$("co-mail").value.trim(),p=$("co-mdp").value,c=C.lit();
    if(MODE==="oubli"){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){msg.textContent="Merci d'indiquer l'adresse e-mail de votre Compte PGR.";return}
      ok.disabled=true;msg.textContent="Envoi…";try{await PGRA.oubli(m);msg.textContent="Si un Compte PGR existe à cette adresse, un e-mail vient d'y être envoyé avec un lien pour choisir un nouveau mot de passe."}catch(e){msg.textContent="L'envoi n'a pas abouti. Merci de réessayer."}finally{ok.disabled=false}return}
    if((MODE==="co"||MODE==="iprha")&&(!m||!p)){msg.textContent="Merci d'indiquer votre adresse e-mail et votre mot de passe.";return}
    if((MODE==="sceau"||MODE==="ins")&&c.length!==6){msg.textContent="Merci d'indiquer les six chiffres de votre code d'accès personnel.";C.focus();return}
    ok.disabled=true;msg.textContent=MODE==="sceau"||MODE==="ins"?"Vérification…":"Connexion…";
    try{
      if(MODE==="co")await PGRA.debut(m,p);
      else if(MODE==="iprha")await PGRA.iprha(m,p);
      else await PGRA.sceau(MODE==="ins"?INS.fid:FID,c);
      INS=null;await apres()
    }catch(e){const k=e.code;
      if(k==="invalid_credentials"||k==="invalid_grant")msg.textContent=MODE==="iprha"?"Adresse e-mail ou mot de passe IPRHA incorrect.":"Adresse e-mail ou mot de passe incorrect.";
      else if(/^mfa_(verification|challenge)/.test(k)){C.vide();C.focus();msg.textContent="Ce code n'est pas le bon. Saisissez le code affiché en ce moment."}
      else if(k==="email_not_confirmed")msg.textContent="Votre adresse e-mail n'est pas encore confirmée.";
      else if(k==="iprha_adresse_non_confirmee")msg.textContent="L'adresse de votre compte IPRHA n'est pas encore confirmée.";
      else msg.textContent="La connexion n'a pas abouti. Merci de réessayer."}
    finally{ok.disabled=false}});
  chargeEspaces().then(()=>{if(PGRA.retour()==="erreur"){ouvre("co");msg.textContent="La connexion avec Google n'a pas abouti. Merci de réessayer."}if(/^#(espace-|gestion)/.test(location.hash))route()})}
/* ---------- champ de code à six chiffres ---------- */
function champCode(box){const I=[...box.querySelectorAll("input")];
  box.addEventListener("input",ev=>{const i=ev.target;i.value=i.value.replace(/\D/g,"").slice(0,1);if(i.value&&i.nextElementSibling)i.nextElementSibling.focus()});
  box.addEventListener("keydown",ev=>{if(ev.key==="Backspace"&&!ev.target.value&&ev.target.previousElementSibling)ev.target.previousElementSibling.focus()});
  box.addEventListener("paste",ev=>{const t=((ev.clipboardData||{}).getData?ev.clipboardData.getData("text"):"").replace(/\D/g,"").slice(0,6);if(t.length>1){ev.preventDefault();I.forEach((x,n)=>x.value=t[n]||"");I[Math.min(t.length,6)-1].focus()}});
  return{lit:()=>I.map(x=>x.value).join(""),vide:()=>I.forEach(x=>x.value=""),focus:()=>I[0].focus()}}

/* ---------- activation du compte et nouveau mot de passe (liens reçus par e-mail) ---------- */
ACT=(()=>{const f=$("form-act"),msg=$("act-msg"),ok=$("act-ok"),C=champCode($("act-c"));let A=null;
  const montre=(etape)=>{$("act-mdp").hidden=etape!=="mdp";$("act-ins").hidden=etape!=="ins";$("act-code").hidden=!(etape==="ins"||etape==="code"||(etape==="mdp"&&A&&A.f));ok.textContent=etape==="ins"?"Valider le code":"Continuer"};
  function ouvre(h){const[type,th]=h.split("/");if(A&&A.th===th)return;
    A={type:type==="mdp"?"recovery":"invite",th:th,at:null,u:null,f:null,ins:null,fini:false};
    $("act-t").textContent=type==="mdp"?"Nouveau mot de passe":"Activer votre compte PGR";
    $("act-intro").textContent=type==="mdp"?"Choisissez un nouveau mot de passe pour votre compte PGR.":"Choisissez votre mot de passe, puis mettez en place votre code d'accès personnel.";
    document.title=$("act-t").textContent+" · Parti Glorieux Rocherériste";
    $("act-p1").value=$("act-p2").value="";C.vide();msg.textContent="";montre("mdp")}
  const fin=async()=>{A.fini=true;msg.textContent="Votre compte PGR est prêt.";await chargeEspaces();setTimeout(()=>aller("membre"),900)};
  f.addEventListener("submit",async ev=>{ev.preventDefault();if(!A||A.fini)return;
    if(!PGRA.actif){msg.textContent="L'Espace membre sera ouvert à la mise en ligne du site.";return}
    ok.disabled=true;
    try{
      if(A.ins){const c=C.lit();if(c.length!==6){msg.textContent="Merci d'indiquer le code à six chiffres affiché par l'application.";return}
        msg.textContent="Vérification…";await PGRA.verifie({at:A.at,mail:A.u.email,nom:PGRA.nomDe(A.u)},A.ins.fid,c);return fin()}
      const p1=$("act-p1").value,p2=$("act-p2").value;
      if(p1.length<10){msg.textContent="Le mot de passe doit compter au moins dix caractères.";return}
      if(p1!==p2){msg.textContent="Les deux mots de passe ne sont pas identiques.";return}
      msg.textContent="Enregistrement…";
      if(!A.at){const j=await PGRA.valide(A.type,A.th);A.at=j.access_token;A.u=j.user||await PGRA.utilisateur(A.at);
        const fv=(A.u.factors||[]).find(x=>x.factor_type==="totp"&&x.status==="verified");A.f=fv?fv.id:null}
      if(A.f&&!A.aal2){const c=C.lit();if(c.length!==6){montre("mdp");msg.textContent="Saisissez aussi votre code d'accès personnel.";C.focus();return}
        A.at=await PGRA.verifie({at:A.at,mail:A.u.email,nom:PGRA.nomDe(A.u)},A.f,c);A.aal2=true}
      await PGRA.motDePasse(A.at,p1);
      if(A.f)return fin();
      A.ins=await PGRA.inscrit({at:A.at});$("act-qr").src=qrSrc(A.ins.qr);$("act-secret").textContent=A.ins.secret;C.vide();montre("ins");msg.textContent="";C.focus()
    }catch(e){const k=e.code||"";
      if(/otp_expired|invalid|expired|not_found|403|401/.test(k)&&!A.at)msg.textContent="Ce lien n'est plus valable. Demandez-en un nouveau avec « Mot de passe oublié ? » dans l'Espace membre.";
      else if(/^mfa_(verification|challenge)/.test(k)){C.vide();C.focus();msg.textContent="Ce code n'est pas le bon. Saisissez le code affiché en ce moment."}
      else if(k==="same_password")msg.textContent="Choisissez un mot de passe différent du précédent.";
      else if(k==="weak_password")msg.textContent="Ce mot de passe est trop faible. Choisissez-en un plus long ou plus varié.";
      else msg.textContent="L'opération n'a pas abouti. Merci de réessayer."}
    finally{ok.disabled=false}});
  return{ouvre}})();
if(/^#(bienvenue|mdp)\//.test(location.hash))route();

/* ---------- Gestion du site : textes et visuels modifiables, thèmes des fêtes (partagés avec l'application) ---------- */
var SITE=(()=>{
  const BASE="https://drcctfzkludeezasoido.supabase.co",PUB=BASE+"/storage/v1/object/public/site/";
  const ORIG=new WeakMap(),ATT=new Map();let R={contenus:{},themes:[],parametres:{}},EDIT=false;
  try{const x=JSON.parse(localStorage.getItem("pgr_site")||"null");if(x&&x.contenus)R=x}catch(e){}
  const garde=()=>{try{localStorage.setItem("pgr_site",JSON.stringify(R))}catch(e){}};
  const LIEN_OK=/^(https?:|mailto:|tel:|#|\/)/i,IMG_OK=new RegExp("^("+PUB.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")+"|img/)");
  const BALISES=new Set(["B","STRONG","I","EM","BR","A","SPAN","SMALL","SUP","SUB","U"]);
  /* nettoyage : on ne garde que la mise en forme simple (gras, italique, liens, retours à la ligne) */
  const propre=html=>{const t=document.createElement("template");t.innerHTML=String(html||"");
    const net=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return}
      if(/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|TEMPLATE)$/.test(c.tagName)){c.remove();return}net(c);
      if(!BALISES.has(c.tagName)){c.replaceWith(...c.childNodes);return}
      [...c.attributes].forEach(a=>{const k=a.name.toLowerCase();if(k==="class")return;if(c.tagName==="A"&&((k==="href"&&LIEN_OK.test(a.value.trim()))||k==="target"||k==="rel"))return;c.removeAttribute(a.name)})});
    net(t.content);return t.innerHTML.replace(/(<br>\s*)+$/,"")};
  const memo=el=>{if(!ORIG.has(el))ORIG.set(el,{h:el.innerHTML,src:el.getAttribute("src"),srcset:el.getAttribute("srcset"),alt:el.getAttribute("alt"),href:el.getAttribute("href")});return ORIG.get(el)};
  const pose=(el,c)=>{memo(el);const v=c.v||{};
    if(c.t==="image"){if(v.src&&IMG_OK.test(v.src)&&el.getAttribute("src")!==v.src){el.removeAttribute("srcset");el.setAttribute("src",v.src)}if(typeof v.alt==="string")el.setAttribute("alt",v.alt)}
    else{if(v.h!=null){const h=propre(v.h);if(el.innerHTML!==h)el.innerHTML=h}if(el.tagName==="A"&&v.href&&LIEN_OK.test(v.href))el.setAttribute("href",v.href)}};
  const remet=el=>{const o=ORIG.get(el);if(!o)return;if(el.tagName==="IMG"){if(o.src!=null)el.setAttribute("src",o.src);if(o.srcset!=null)el.setAttribute("srcset",o.srcset);el.setAttribute("alt",o.alt||"")}else{el.innerHTML=o.h;if(o.href!=null)el.setAttribute("href",o.href)}};
  function applique(rac){const C=R.contenus||{};const L=rac&&rac.matches&&rac.matches("[data-ed]")?[rac]:[];(rac||document).querySelectorAll("[data-ed]").forEach(e=>L.push(e));
    L.forEach(el=>{const k=el.dataset.ed;if(ATT.has(k))return;if(C[k])pose(el,C[k]);else if(ORIG.has(el))remet(el)})}
  /* contenus fabriqués après coup (cartes des institutions…) */
  new MutationObserver(ms=>{if(!Object.keys(R.contenus||{}).length)return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches("[data-ed]")||n.querySelector("[data-ed]")))applique(n)}).observe(document.body,{childList:true,subtree:true});

  /* ----- thèmes des fêtes ----- */
  const duJour=()=>window.PGR_FETE?PGR_FETE(R):null;
  let anim=null,stopEffet=null;
  /* ----- moteur des thèmes : les couleurs d'accent du site (bleu nuit, or, rouge) prennent celles du thème ;
     fonds et textes neutres ne bougent pas, le thème sombre reste valable. Réglages modifiables dans Gestion. ----- */
  const VER=window.PGR_V||"0",LOGO_OR="data:image/webp;base64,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";
  const REF={bleu:[229.7,.245,.696],or:[42.8,.625,.602],rouge:[356.7,.355,.8]};
  const hexRgb=h=>{h=h.replace("#","");if(h.length===3)h=[...h].map(c=>c+c).join("");return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
  const rgbHls=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,l,s]};
  const hlsRgb=(h,l,s)=>{h=(((h%360)+360)%360)/360;l=Math.max(0,Math.min(1,l));s=Math.max(0,Math.min(1,s));if(!s)return[l*255,l*255,l*255];const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t%1+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return[f(h+1/3)*255,f(h)*255,f(h-1/3)*255]};
  const famille=(h,l,s)=>h>=200&&h<=252&&s>=.3&&l<=.5?"bleu":h>=26&&h<=60&&s>=.26&&l>=.1&&l<=.93?"or":(h>=338||h<=14)&&s>=.33&&l<=.8?"rouge":null;
  const cibles=c=>{const o={};[["p","bleu"],["a","or"],["s","rouge"]].forEach(([k,f])=>{const v=c&&c[k];if(v&&/^#[0-9a-f]{6}$/i.test(v))o[f]=rgbHls(...hexRgb(v))});return o};
  const convertit=(rgb,C)=>{const[h,l,s]=rgbHls(...rgb),f=famille(h,l,s);if(!f||!C[f])return null;const[hc,lc,sc]=C[f],R=REF[f];return hlsRgb(hc,l<=R[1]?l*lc/R[1]:lc+(l-R[1])*(1-lc)/(1-R[1]),s*sc/R[2])};
  const COUL=/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(?:,\s*[\d.]+\s*)?\)/gi;
  const lit=t=>{if(t[0]==="#")return[hexRgb(t),null];const n=t.match(/[\d.]+/g).map(Number);return[n.slice(0,3),n.length>3?n[3]:null]};
  const ecrit=(c,a)=>{const r=c.map(v=>Math.round(Math.max(0,Math.min(255,v))));return a==null?"rgb("+r.join(",")+")":"rgba("+r.join(",")+","+a+")"};
  const PARTI={"--bleu":"#000931","--bord":"#690000","--pourpre":"#592225"};
  const drapeau=v=>{if(!/gradient/.test(v))return false;let b=/var\(--bleu\)/.test(v),r=/var\(--(bord|pourpre)\)/.test(v);(v.match(COUL)||[]).forEach(t=>{const[h,l,s]=rgbHls(...lit(t)[0]),f=famille(h,l,s);if(f==="bleu")b=true;if(f==="rouge"&&l<.45)r=true});return b&&r};
  /* un texte se lit quelle que soit la couleur choisie pour la fête : un texte clair s'éclaircit juste assez pour se lire sur la couleur principale (contraste de 4,5 ; de 3 pour les grands chiffres dorés),
     un texte foncé reste assez foncé. Les fonds, les traits et la teinte choisie ne changent pas */
  const clarte=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return f(c[0])*.2126+f(c[1])*.7152+f(c[2])*.0722};
  const lisible=(av,ap,C,k,seuil,nuit)=>{if(!C.bleu)return ap;const L0=clarte(av);let r=ap||av,[h,l,s]=rgbHls(...r);
    if(L0>=seuil){const but=Math.min(.95,k*(clarte(hlsRgb(...C.bleu))+.05)-.05);if(clarte(r)>=but)return ap;while(clarte(r)<but&&l<1)r=hlsRgb(h,l+=.01,s);return r}
    if(ap&&!nuit&&L0<=.2){const haut=Math.max(.14,L0);while(clarte(r)>haut&&l>0)r=hlsRgb(h,l-=.01,s);return r}
    return ap};
  const trans=(v,C,k,nuit)=>{if(drapeau(v)){let w=v;for(const k in PARTI)w=w.split("var("+k+")").join(PARTI[k]);return w!==v?w:null}
    const seuil=nuit?.27:k===3&&(v.match(COUL)||[]).some(t=>clarte(lit(t)[0])>=.45)?.1:.45;
    let ch=false;const w=v.replace(COUL,t=>{const[c,a]=lit(t);let n=convertit(c,C);if(k)n=lisible(c,n,C,k,seuil,nuit);if(!n)return t;ch=true;return ecrit(n,a)});return ch?w:null};
  const coupe=(txt,sep,ouv,fer)=>{const o=[];let c="",d=0,q=null;for(const ch of txt){if(q){c+=ch;if(ch===q)q=null;continue}if(ch==='"'||ch==="'"){q=ch;c+=ch;continue}if(ouv.includes(ch))d++;else if(fer.includes(ch))d--;if(ch===sep&&!d){o.push(c);c=""}else c+=ch}if(c.trim())o.push(c);return o};
  const decls=css=>coupe(css,";","(",")").map(d=>{const i=d.indexOf(":");if(i<0)return null;let v=d.slice(i+1).trim(),imp="";if(/!important$/i.test(v)){imp="!important";v=v.replace(/\s*!important$/i,"")}return[d.slice(0,i).trim(),v,imp]}).filter(Boolean);
  const TETE=/^(header|#tete|\.marque|\.nl\b|#burger|\.deroul|#nl-membre|#co-ini)/;
  const SOMBRE_P='html[data-theme="sombre"]';
  /* chaque règle qui peint (texte, fond, bord, ombre) est recopiée à sa place, convertie ou non, avec le même poids en plus : l'ordre des règles
     reste celui d'un jour ordinaire. Sans cela, un jour de fête, la réponse choisie d'un formulaire, un bouton de Mon Espace ou un menu touché deviennent illisibles */
  const PEINT=/^(-webkit-)?(color|fill|stroke|filter|box-shadow|text-shadow|text-fill-color|text-decoration|background|border|outline|--)/,
    DEVANT=p=>p.startsWith(":root")?"html[data-fete]"+p:/^html\b/.test(p)?"html[data-fete]:is(html)"+p.slice(4):"html[data-fete] "+p,BANDEAU='html[data-bandeau]:not([data-theme="sombre"]):is(html) ',TEXTE=/^(color|fill|-webkit-text-fill-color|--or-t|--doux|--ink)$/;
  function genere(R){const C=cibles(R.c||{}),out=[];
    const marche=(rules,enveloppe)=>{for(const r of rules){
      if(r.type===1){const parts=coupe(r.selectorText,",","([","])").map(p=>p.trim()),nuit=parts.every(p=>p.startsWith(SOMBRE_P)),css=r.style.cssText,grave=/background-clip:\s*text|background:[^;]*\btext\b/.test(css);
        const D=decls(css).map(([n,v,imp])=>{const w=trans(v,C,TEXTE.test(n)?4.5:grave&&/^background(-image)?$/.test(n)?3:0,nuit);return[n,w!=null?w:v,imp,w!=null||PEINT.test(n)]}),L=D.filter(d=>d[3]),ecris=l=>"{"+l.map(d=>d[0]+":"+d[1]+d[2]).join(";")+"}";
        if(L.length)out.push(enveloppe(parts.map(DEVANT).join(",")+ecris(L)));
        /* bandeau : l'en-tête de jour prend les règles de l'en-tête de nuit */
        if(R.bandeau){const tp=parts.filter(p=>p.startsWith(SOMBRE_P)).map(p=>p.slice(SOMBRE_P.length).trim()).filter(p=>TETE.test(p));if(tp.length)out.push(enveloppe(tp.map(p=>BANDEAU+p).join(",")+ecris(D)))}}
      else if(r.type===4&&r.cssRules)marche(r.cssRules,x=>enveloppe("@media "+r.media.mediaText+"{"+x+"}"));
      else if(r.type===12&&r.cssRules)marche(r.cssRules,x=>enveloppe("@supports "+r.conditionText+"{"+x+"}"))}};
    for(const sh of document.styleSheets){const n=sh.ownerNode;if(!n||n.id==="fete-gen")continue;let rules;try{rules=sh.cssRules}catch(e){continue}if(rules)marche(rules,x=>x)}
    const g=v=>{const n=convertit(hexRgb(v),C);return n?ecrit(n,null):v},gt=v=>{const c=hexRgb(v),n=lisible(c,convertit(c,C),C,4.5,.27,true);return n?ecrit(n,null):v};
    if(R.bandeau)out.push(`html[data-bandeau]:not([data-theme="sombre"]) header{color:#efe6d0;color-scheme:dark;--ink:#efe6d0;--doux:${gt("#c3b693")};--carte:#161e4a;--fond:#0b1030;--gris:#bdbdbd;--or:${g("#d4b25e")};--or-t:${gt("#e2c475")};--or2:${g("#6e5a2a")}}html[data-bandeau]:not([data-theme="sombre"]) header .btn{--ink:#1d1810;--doux:#5e533f;--or-t:#80621e;color-scheme:light}`);
    /* le jour, le menu qui s'ouvre garde son fond clair : ce sont ses lettres qui prennent la couleur de la fête ; la nuit, il reste sombre */
    if(R.bandeau){const enc=(c,d)=>{if(!c)return d;let r=hlsRgb(...c),[h,l,s]=rgbHls(...r);while(clarte(r)>.14&&l>0)r=hlsRgb(h,l-=.01,s);return ecrit(r,null)},X=enc(C.bleu,"#1d1810"),
      V=`{color:${X};color-scheme:light;--ink:${X};--doux:#5e533f;--or:${g("#a88533")};--or-t:${trans("#80621e",C,4.5)||"#80621e"};--or2:${g("#d9c48c")};--carte:#fffcf5;--fond:#f7f2e7;--gris:#505050}`;
      out.push(`${BANDEAU}.sous${V}@media(max-width:1120px){${BANDEAU}nav${V}${BANDEAU}nav .nl.ici{color:${enc(C.rouge,"#690000")}}${BANDEAU}nav .btn{--ink:${X}}}`)}
    if(R.logo==="ivoire"||R.logo==="or")out.push(`html[data-fete] img[src$="img/logo.png"]:not(#lancement img){content:url("${R.logo==="or"?LOGO_OR:"img/logo-beige.webp"}")}`);
    if(R.titres==="or")out.push("html[data-fete][data-theme=\"sombre\"]:is(html) .grave{background:linear-gradient(100deg,#9a6f1a 0%,#d9b04e 30%,#fff3c8 45%,#d9b04e 60%,#9a6f1a 100%);background-size:260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none;filter:drop-shadow(0 2px 1px rgba(90,60,15,.28));animation:pgrBrille 7s linear infinite}@keyframes pgrBrille{from{background-position:130% 0}to{background-position:-130% 0}}@media (prefers-reduced-motion:reduce){html[data-fete][data-theme=\"sombre\"] .grave{animation:none}}");
    return out.join("")}
  function feuille(R){let st=document.getElementById("fete-gen");if(!R){if(st)st.remove();return}const k=VER+":"+JSON.stringify(R);if(st&&st.dataset.k===k)return;
    let css=null;try{const c=JSON.parse(localStorage.getItem("pgr_fete_css")||"null");if(c&&c.k===k)css=c.css}catch(e){}
    if(css==null){if(st)st.remove();st=null;css=genere(R);try{localStorage.setItem("pgr_fete_css",JSON.stringify({k,css}))}catch(e){}}
    if(!st){st=document.createElement("style");st.id="fete-gen";document.head.appendChild(st)}st.dataset.k=k;st.textContent=css}
  /* modèles de départ (les fêtes enregistrées gardent leurs propres réglages) */
  const MODELES={noel:{c:{p:"#185f3e",a:null,s:"#14a14f"},logo:"ivoire",titres:"normal",bandeau:true,effets:{neige:3}},
    armistice:{c:{p:"#415d7c",a:"#ccbfa6",s:"#7f363a"},logo:"ivoire",titres:"normal",bandeau:true,effets:{cendre:3,bleuets:1}},
    prestige:{c:{p:"#0f1a61",a:"#f1cb5b",s:"#aa0b25"},logo:"or",titres:"or",bandeau:true,effets:{rayons:2,paillettes:3,abeilles:2,feu:2,poussiere:1}},
    souvenir:{c:{p:"#3a5578",a:"#728dce",s:"#823337"},logo:"normal",titres:"normal",bandeau:true,effets:{bleuets:2}},
    tricolore:{c:{p:"#102775",a:null,s:"#aa0e1b"},logo:"normal",titres:"normal",bandeau:true,effets:{feu:1}},
    "nouvel-an":{c:{p:"#1c115f",a:"#e7c362",s:null},logo:"normal",titres:"normal",bandeau:true,effets:{etoiles:3,feu:3,confettis:2}},
    or:{c:{p:"#111c62",a:"#eac055",s:null},logo:"or",titres:"or",bandeau:true,effets:{poussiere:2,paillettes:1}},
    aucun:{c:{},logo:"normal",titres:"normal",bandeau:false,effets:{}}};
  const NOM_MODELES=[["noel","Noël"],["armistice","11 Novembre"],["prestige","2 Décembre (grandeur, or, prestige)"],["souvenir","Souvenir (8 Mai)"],["tricolore","Tricolore léger (14 Juillet)"],["nouvel-an","Nouvel An"],["or","Événement du Parti"],["aucun","Vierge (rien ne change)"]];
  const reglagesDe=t=>t.reglages&&typeof t.reglages==="object"?t.reglages:(MODELES[t.decor]||MODELES.aucun);
  /* logo du Parti : habituel, ivoire ou or */
  let logoAct="normal",logoFete="normal";
  /* le logo de fête l'emporte ; sinon, ivoire en thème sombre ; l'animation d'ouverture garde toujours le logo habituel */
  const logoVoulu=()=>logoFete!=="normal"?logoFete:(document.documentElement.dataset.theme==="sombre"?"ivoire":"normal");
  function poseLogo(k,rac){
    if(!rac&&k!==logoAct){document.querySelectorAll("img[data-logo-orig]").forEach(im=>{im.setAttribute("src",im.dataset.logoOrig);im.removeAttribute("data-logo-orig")});logoAct=k}
    if(k==="normal")return;(rac||document).querySelectorAll('img[src$="img/logo.png"]').forEach(im=>{if(im.closest("#lancement"))return;im.dataset.logoOrig=im.getAttribute("src");im.setAttribute("src",k==="or"?LOGO_OR:im.getAttribute("src").replace(/logo\.png$/,"logo-beige.webp"))})}
  function logos(k,rac){if(!rac)logoFete=k==="ivoire"||k==="or"?k:"normal";poseLogo(rac?logoAct:logoVoulu(),rac)}
  new MutationObserver(ms=>{if(logoAct==="normal")return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)poseLogo(logoAct,n.parentNode||n)}).observe(document.body,{childList:true,subtree:true});
  new MutationObserver(()=>poseLogo(logoVoulu())).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  poseLogo(logoVoulu());
  function fete(apercu){const t=apercu!==undefined?apercu:duJour(),h=document.documentElement;
    document.querySelectorAll(".fete").forEach(e=>e.remove());if(stopEffet){stopEffet();stopEffet=null}
    if(!t){h.removeAttribute("data-fete");h.removeAttribute("data-bandeau");feuille(null);logos("normal");return null}
    const R=reglagesDe(t);h.setAttribute("data-fete",t.id||"apercu");if(R.bandeau)h.setAttribute("data-bandeau","");else h.removeAttribute("data-bandeau");
    feuille(R);logos(R.logo);
    let vu=null;try{vu=sessionStorage.getItem("pgr_fete_vu")}catch(e){}
    const tete=document.getElementById("tete");
    if(tete&&t.message&&(apercu!==undefined||vu!==t.id+":"+t.message)){const f=document.createElement("div");f.className="fete";
      f.innerHTML=`<div class="fete-msg" role="status"><p>${esc(t.message)}</p><button type="button" aria-label="Fermer le message">×</button></div>`;
      f.querySelector("button").addEventListener("click",()=>{f.remove();try{sessionStorage.setItem("pgr_fete_vu",t.id+":"+t.message)}catch(e){}});tete.appendChild(f)}
    stopEffet=effet(R,t.id||"apercu",apercu!==undefined);return t}
  /* ----- effets ----- */
  const EFFETS=[["neige","Neige"],["cendre","Cendre"],["bleuets","Pétales de bleuet"],["petales","Pétales (couleur secondaire)"],["paillettes","Paillettes d'or"],["poussiere","Poussière d'or"],["etoiles","Ciel étoilé"],["rayons","Rayons de lumière"],["abeilles","Abeilles impériales"],["lys","Fleurs de lys"],["chene","Feuilles de chêne"],["laurier","Feuilles de laurier"],["hermines","Hermines"],["feu","Feu d'artifice (à l'arrivée)"],["confettis","Confettis (à l'arrivée)"]];
  function effet(R,id,force){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return null;const E=R.effets||{},q=k=>Math.max(0,Math.min(3,Math.round(+E[k]||0)));
    const CONT=EFFETS.map(e=>e[0]).filter(k=>k!=="feu"&&k!=="confettis"&&q(k));let feu=q("feu"),conf=q("confettis");
    if((feu||conf)&&!force){const cle="pgr_feu_"+id;try{if(sessionStorage.getItem(cle)){feu=0;conf=0}else sessionStorage.setItem(cle,"1")}catch(e){}}
    if(!CONT.length&&!feu&&!conf)return null;
    const c=document.createElement("canvas");c.id="fete-ciel";c.setAttribute("aria-hidden","true");document.body.appendChild(c);const x=c.getContext("2d");let W=0,H=0,id_=0,fini=false;
    const taille=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};taille();addEventListener("resize",taille);
    const sombre=()=>document.documentElement.getAttribute("data-theme")==="sombre",A=Math.random,t0=performance.now(),MULT=[0,.5,1,1.7];
    const nb=(k,div,max,min)=>Math.round(Math.max(min||0,Math.min(max,W/div))*MULT[q(k)]);
    const col=(v,d)=>v&&/^#[0-9a-f]{6}$/i.test(v)?v:d,CA=col(R.c&&R.c.a,"#e2bb5c"),CS=col(R.c&&R.c.s,"#c1121f"),CP=col(R.c&&R.c.p,"#2747c9");
    const clair=h=>{const[a,b,l]=rgbHls(...hexRgb(h));return ecrit(hlsRgb(a,Math.max(l,.62),Math.max(b,.6)),null)};
    const L={};
    const nouv=(o,k)=>{L[k]=o};
    const etoile=(px,py,r,rot)=>{x.beginPath();for(let k=0;k<8;k++){const a=rot+k*Math.PI/4,rr=k%2?r*.32:r;x.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr)}x.closePath();x.fill()};
    const tombe=(p,vx)=>{p.o+=.012;p.y+=p.v;p.x+=Math.sin(p.o)*(vx||.5);if(p.a!=null)p.a+=p.va;if(p.y>H+16){p.y=-16;p.x=A()*W}};
    const forme={
      lys:(s)=>{x.beginPath();x.moveTo(0,-s);x.bezierCurveTo(s*.34,-s*.55,s*.3,-s*.12,s*.09,s*.16);x.lineTo(-s*.09,s*.16);x.bezierCurveTo(-s*.3,-s*.12,-s*.34,-s*.55,0,-s);x.fill();
        [1,-1].forEach(k=>{x.beginPath();x.moveTo(k*s*.1,s*.1);x.bezierCurveTo(k*s*.35,-s*.5,k*s*1.02,-s*.25,k*s*.72,s*.2);x.bezierCurveTo(k*s*.62,s*.02,k*s*.42,s*.04,k*s*.3,s*.2);x.closePath();x.fill();
          x.beginPath();x.moveTo(k*s*.08,s*.34);x.quadraticCurveTo(k*s*.42,s*.42,k*s*.36,s*.78);x.quadraticCurveTo(k*s*.22,s*.55,k*s*.03,s*.52);x.fill()});
        x.fillRect(-s*.44,s*.17,s*.88,s*.17);x.beginPath();x.moveTo(-s*.07,s*.34);x.lineTo(s*.07,s*.34);x.lineTo(0,s*.92);x.closePath();x.fill()},
      abeille:(s,cg,cf)=>{x.fillStyle=cf;[1,-1].forEach(k=>{x.save();x.rotate(k*.55);x.beginPath();x.ellipse(k*s*.42,-s*.2,s*.42,s*.24,0,0,7);x.fill();x.restore()});
        x.fillStyle=cg;x.beginPath();x.ellipse(0,s*.18,s*.26,s*.58,0,0,7);x.fill();x.beginPath();x.arc(0,-s*.5,s*.2,0,7);x.fill();
        x.strokeStyle="rgba(60,35,5,.75)";x.lineWidth=Math.max(.8,s*.09);[0,.28,.56].forEach(yy=>{x.beginPath();x.moveTo(-s*.24,yy*s);x.lineTo(s*.24,yy*s);x.stroke()})},
      chene:(s)=>{x.save();x.scale(1.7,1);const P=[[0,-1],[.26,-.78],[.12,-.64],[.4,-.46],[.17,-.31],[.44,-.1],[.2,.05],[.38,.28],[.14,.4],[.16,.6],[.05,.68]];x.beginPath();x.moveTo(0,-s);
        for(let i=1;i<P.length;i+=2){const a=P[i],b=P[i+1]||P[i];x.quadraticCurveTo(a[0]*s*1.25,a[1]*s,b[0]*s,b[1]*s)}x.lineTo(s*.03,s);x.lineTo(-s*.03,s);
        for(let i=P.length-1;i>0;i-=2){const a=P[i-1],b=P[i-2]||[0,-1];x.quadraticCurveTo(-a[0]*s*1.25,a[1]*s,-b[0]*s,b[1]*s)}x.closePath();x.fill();x.restore()},
      laurier:(s)=>{x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.42,0,0,s);x.quadraticCurveTo(-s*.42,0,0,-s);x.fill()},
      hermine:(s)=>{[[-.34,-.62],[.34,-.62],[0,-.9]].forEach(([u,v])=>{x.beginPath();x.arc(u*s,v*s,s*.17,0,7);x.fill()});
        x.beginPath();x.moveTo(0,-s*.5);x.lineTo(s*.2,s*.35);x.lineTo(s*.55,s*.95);x.lineTo(s*.14,s*.72);x.lineTo(0,s);x.lineTo(-s*.14,s*.72);x.lineTo(-s*.55,s*.95);x.lineTo(-s*.2,s*.35);x.closePath();x.fill()},
      petale:(s)=>{x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.55,-s*.2,0,s*.55);x.quadraticCurveTo(-s*.55,-s*.2,0,-s);x.fill()}};
    const objets=(k,div,max,min,fab)=>{const T=[];for(let i=0,n=nb(k,div,max,min);i<n;i++)T.push(Object.assign({x:A()*W,y:A()*H,o:A()*6.3,a:A()*6.3,va:(A()-.5)*.025},fab()));return T};
    if(q("neige"))L.neige=objets("neige",7,190,60,()=>{const z=A();return{z,r:z<.6?.8+A()*1.4:z<.92?1.8+A()*1.8:3.4+A()*2.6,v:z<.6?.3+A()*.4:z<.92?.6+A()*.6:1.1+A()*.8}});
    if(q("cendre"))L.cendre=objets("cendre",7,190,55,()=>{const k=3+Math.floor(A()*3),pts=[];for(let j=0;j<k;j++){const a=j/k*6.283+A()*.6;pts.push([Math.cos(a)*(.5+A()*.5),Math.sin(a)*(.5+A()*.5)])}return{s:1.4+A()*3.4,v:.28+A()*.6,g:150+Math.floor(A()*80),pts}});
    if(q("bleuets"))L.bleuets=objets("bleuets",90,16,6,()=>({s:5+A()*4,v:.22+A()*.35,c:A()<.5?"#3f63c9":"#5d7fdc"}));
    if(q("petales"))L.petales=objets("petales",70,22,8,()=>({s:5+A()*5,v:.3+A()*.45,c:A()<.6?CS:clair(CS)}));
    if(q("paillettes"))L.paillettes=objets("paillettes",16,90,30,()=>({r:2+A()*4.5,v:.12+A()*.3,rot:A()*.8}));
    if(q("poussiere"))L.poussiere=objets("poussiere",30,50,16,()=>({r:.7+A()*1.6,v:.15+A()*.3}));
    if(q("etoiles"))L.etoiles=objets("etoiles",7,200,70,()=>({r:.6+A()*1.8,vt:.02+A()*.05,b:A()<.12}));
    if(q("abeilles"))L.abeilles=objets("abeilles",80,22,8,()=>({s:6+A()*6,v:.35+A()*.45,va:(A()-.5)*.015}));
    if(q("lys"))L.lys=objets("lys",80,22,8,()=>({s:9+A()*8,v:.3+A()*.4,va:(A()-.5)*.01}));
    if(q("chene"))L.chene=objets("chene",70,24,9,()=>({s:9+A()*7,v:.35+A()*.5,c:["#4f7f3f","#6b8e2f","#9a7a2c","#b8862b"][Math.floor(A()*4)]}));
    if(q("laurier"))L.laurier=objets("laurier",60,28,10,()=>({s:7+A()*6,v:.32+A()*.45,c:A()<.55?"#5b7f3a":"#d4ad4f"}));
    if(q("hermines"))L.hermines=objets("hermines",80,22,8,()=>({s:6+A()*5,v:.3+A()*.4,va:(A()-.5)*.01}));
    if(q("rayons"))L.rayons={n:Math.round(7*MULT[q("rayons")]+3),o:A()*6.3};
    const PAL=[clair(CA),CA,clair(CS),"#ffffff",clair(CP)],GERBES=[],CONF=[];
    if(feu){const n=[0,5,11,18][feu];let t=150;for(let i=0;i<n;i++){GERBES.push({t,x:.12+A()*.76,y:.1+A()*.38,c:PAL[i%PAL.length],c2:PAL[(i+2)%PAL.length],p:null,taille:feu>2?1.15:feu>1?1:.78,nbp:feu>2?72:feu>1?56:40});t+=feu>2?260+A()*420:420+A()*520}}
    if(conf)for(let i=0,n=nb("confettis",14,90,30);i<n;i++)CONF.push({x:A()*W,y:-20-A()*H*.8,w:5+A()*5,h:8+A()*7,v:1.6+A()*2.2,a:A()*6.3,va:(A()-.5)*.22,c:PAL[i%PAL.length],o:A()*6.3});
    const or=(px,py,r,al)=>{x.beginPath();x.arc(px,py,r*2.6,0,7);x.fillStyle=`rgba(226,187,92,${(al*.25).toFixed(3)})`;x.fill();x.beginPath();x.arc(px,py,r,0,7);x.fillStyle=`rgba(243,220,149,${al.toFixed(3)})`;x.fill()};
    const pas=now=>{if(fini)return;const e=now-t0;if(document.hidden){id_=requestAnimationFrame(pas);return}x.clearRect(0,0,W,H);const sb=sombre();
      if(L.rayons){const r=L.rayons;r.o+=.004;const ox=W/2,oy=-H*.28,len=Math.hypot(W,H)*1.15;x.save();if(sb)x.globalCompositeOperation="lighter";
        for(let i=0;i<r.n;i++){const a=Math.PI/2+(i/(r.n-1)-.5)*1.7+Math.sin(r.o+i)*.05,w=.045+.02*Math.sin(r.o*1.7+i*2),al=(sb?.09:.07)*(.65+.35*Math.sin(r.o*2+i));
          const g=x.createLinearGradient(ox,oy,ox+Math.cos(a)*len,oy+Math.sin(a)*len);g.addColorStop(0,`rgba(255,236,170,${al*1.6})`);g.addColorStop(.6,`rgba(255,226,140,${al*.5})`);g.addColorStop(1,"rgba(255,226,140,0)");
          x.fillStyle=g;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(a-w)*len,oy+Math.sin(a-w)*len);x.lineTo(ox+Math.cos(a+w)*len,oy+Math.sin(a+w)*len);x.closePath();x.fill()}x.restore()}
      if(L.etoiles)for(const p of L.etoiles){p.o+=p.vt;x.save();x.globalAlpha=.2+.7*Math.max(0,Math.sin(p.o));x.fillStyle=sb?"#fff8e6":"#c9a04a";if(p.b)etoile(p.x,p.y,p.r*2.6,0);else{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}x.restore()}
      if(L.neige)for(const p of L.neige){p.o+=.015;p.y+=p.v;p.x+=Math.sin(p.o)*(.25+p.z*.5);if(p.y>H+6){p.y=-6;p.x=A()*W}const al=sb?(p.z<.6?.55:p.z<.92?.8:.9):(p.z<.6?.45:p.z<.92?.62:.72);x.fillStyle=sb?`rgba(255,255,255,${al})`:`rgba(136,158,198,${al})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
      if(L.cendre)for(const p of L.cendre){tombe(p,.6);const g=sb?p.g+30:p.g-50;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=`rgba(${g},${g},${g},${sb?.72:.55})`;x.beginPath();p.pts.forEach(([u,v],k)=>k?x.lineTo(u*p.s,v*p.s):x.moveTo(u*p.s,v*p.s));x.closePath();x.fill();x.restore()}
      const pose=(T,dess,al,vx)=>{for(const p of T){tombe(p,vx);x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=al;dess(p);x.restore()}};
      if(L.bleuets)pose(L.bleuets,p=>{x.fillStyle=p.c;forme.petale(p.s)},sb?.75:.6);
      if(L.petales)pose(L.petales,p=>{x.fillStyle=p.c;forme.petale(p.s)},sb?.8:.7);
      if(L.chene)pose(L.chene,p=>{x.fillStyle=p.c;forme.chene(p.s)},sb?.8:.72,.8);
      if(L.laurier)pose(L.laurier,p=>{x.fillStyle=p.c;forme.laurier(p.s);x.strokeStyle="rgba(40,50,20,.45)";x.lineWidth=.8;x.beginPath();x.moveTo(0,-p.s*.9);x.lineTo(0,p.s*.9);x.stroke()},sb?.85:.75,.7);
      if(L.lys)pose(L.lys,p=>{x.fillStyle=sb?"#f0cf72":"#c99a2e";forme.lys(p.s)},sb?.8:.7,.35);
      if(L.hermines)pose(L.hermines,p=>{x.fillStyle=sb?"#efe9dc":"#141414";forme.hermine(p.s)},sb?.75:.65,.35);
      if(L.abeilles)pose(L.abeilles,p=>{forme.abeille(p.s,sb?"#f0c95a":"#c99a2e",sb?"rgba(255,240,190,.85)":"rgba(226,190,90,.75)")},.9,.7);
      if(L.paillettes)for(const p of L.paillettes){p.o+=.025;p.y+=p.v;p.x+=Math.sin(p.o*.4)*.25;if(p.y>H+8){p.y=-8;p.x=A()*W}x.save();x.globalAlpha=.25+.6*Math.max(0,Math.sin(p.o));x.fillStyle=sb?"#f3dc95":"#d4a73f";etoile(p.x,p.y,p.r,p.rot);x.restore()}
      if(L.poussiere)for(const p of L.poussiere){p.o+=.03;p.y-=p.v;p.x+=Math.sin(p.o*.5)*.2;if(p.y<-4){p.y=H+4;p.x=A()*W}or(p.x,p.y,p.r,.35+.35*Math.sin(p.o))}
      let vivant=false;
      for(const g of GERBES){if(e<g.t){vivant=true;continue}const k=(e-g.t)/1000;if(k>1.9)continue;vivant=true;
        if(!g.p){g.p=[];for(let i=0;i<g.nbp;i++){const an=i/g.nbp*6.283+A()*.1,sp=1.6+A()*1.9;g.p.push({vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,c:A()<.5?g.c:g.c2})}}
        const cx=g.x*W,cy=g.y*H,al=Math.max(0,1-k/1.9),RR=62*g.taille;
        if(k<.18){x.beginPath();x.arc(cx,cy,26*g.taille*(1-k/.18)+4,0,7);x.fillStyle=`rgba(255,250,235,${(.5*(1-k/.18)).toFixed(3)})`;x.fill()}
        for(const p of g.p){let cc=p.c;if(cc==="#ffffff"&&!sb)cc="#b9c4e0";x.globalAlpha=al;x.fillStyle=cc;x.beginPath();x.arc(cx+p.vx*k*RR,cy+p.vy*k*RR+38*k*k,2.1*g.taille*(1-k/2.6),0,7);x.fill();x.globalAlpha=al*.35;x.beginPath();x.arc(cx+p.vx*k*RR*.77,cy+p.vy*k*RR*.77+30*k*k,1.2,0,7);x.fill()}x.globalAlpha=1}
      for(const p of CONF){if(p.mort)continue;vivant=true;p.o+=.02;p.y+=p.v;p.x+=Math.sin(p.o)*.9;p.a+=p.va;if(p.y>H+20){if(e<4500){p.y=-20;p.x=A()*W}else{p.mort=1;continue}}
        x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,Math.cos(p.o*2.2));x.fillStyle=p.c==="#ffffff"&&!sb?"#e8e4dc":p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
      if(!vivant&&!CONT.length){arrete();return}
      id_=requestAnimationFrame(pas)};
    const arrete=()=>{fini=true;cancelAnimationFrame(id_);removeEventListener("resize",taille);c.remove()};
    id_=requestAnimationFrame(pas);return arrete}

  /* ----- compte à rebours de la prochaine allocution (date réglée dans Gestion) ----- */
  const MOISL=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
  let tAlloc=null,ALC=null;
  const parisUTC=(d,h)=>{const[y,m,j]=d.split("-").map(Number),[hh,mm]=(h||"00:00").split(":").map(Number),t=Date.UTC(y,m-1,j,hh,mm);
    try{const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Paris",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(t)),g=k=>+p.find(x=>x.type===k).value;
      return t-(Date.UTC(g("year"),g("month")-1,g("day"),g("hour"),g("minute"))-t)}catch(e){return t-3600e3}};
  /* « vendredi 1er janvier 2027 à 18h00 » : « à » et l'heure ne sont jamais séparés */
  const dateLongue=(d,h)=>{const[y,m,j]=d.split("-").map(Number);return`${JOURS[new Date(y,m-1,j).getDay()]} ${j===1?"1er":j} ${MOISL[m-1]} ${y}`+(h?` à\u00a0${h.replace(":","h")}`:"")};
  const fmtIcs=t=>new Date(t).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  function rendAlloc(){const A=(R.parametres||{}).allocution,els=[...document.querySelectorAll("[data-alloc]")];if(tAlloc){clearInterval(tAlloc);tAlloc=null}
    if(!A||!/^\d{4}-\d{2}-\d{2}$/.test(A.date||"")||A.actif===false){els.forEach(e=>e.hidden=true);ALC=null;return}
    const heure=/^\d{2}:\d{2}$/.test(A.heure||"")?A.heure:null,debut=parisUTC(A.date,heure),finJour=parisUTC(A.date,"23:59")+60e3;
    const[y,m,j]=A.date.split("-").map(Number),jour=new Date(y,m-1,j),dateTxt=dateLongue(A.date,heure);
    /* loin de Paris : dire que c'est l'heure de Paris, et donner celle du visiteur */
    const z2=v=>String(v).padStart(2,"0"),la=new Date(debut),laJ=la.getFullYear()+"-"+z2(la.getMonth()+1)+"-"+z2(la.getDate()),laH=z2(la.getHours())+":"+z2(la.getMinutes()),loin=!!heure&&(laJ!==A.date||laH!==heure);
    const titre="Allocution du Directeur Général des Conseils",lendemain=new Date(Date.UTC(y,m-1,j+1)).toISOString().slice(0,10).replace(/-/g,"");
    const page=/(^|\.)parti-glorieux-rochereriste\.fr$/.test(location.hostname)?location.origin+"/discours/":location.href.split("#")[0]+"#discours";
    const g=new URL("https://calendar.google.com/calendar/render");g.searchParams.set("action","TEMPLATE");g.searchParams.set("text",titre+" · Parti Glorieux Rocherériste");
    g.searchParams.set("dates",heure?fmtIcs(debut)+"/"+fmtIcs(debut+3600e3):A.date.replace(/-/g,"")+"/"+lendemain);g.searchParams.set("details",page);if(A.lieu)g.searchParams.set("location",A.lieu);
    ALC={A,heure,debut,dateTxt,titre,page,lendemain};
    els.forEach(e=>{e.innerHTML=e.dataset.alloc==="mini"
      ?`<a href="#discours" class="cr-l"><span class="cr-k">Prochaine allocution</span><b class="cr-t">${esc(dateTxt)}${loin?" (heure de Paris)":""}</b><span class="cr-n" data-n></span></a>`
      :`<i class="crg-lz a"></i><i class="crg-lz b"></i><i class="crg-lz c"></i><i class="crg-lz d"></i><div class="crg-tx"><span class="cr-k">Prochaine allocution</span><p class="crg-date">${esc(dateTxt)}</p>${loin?`<p class="crg-ici">Heure de Paris. Chez vous : ${esc(laJ!==A.date?dateLongue(laJ,laH):laH.replace(":","h"))}.</p>`:""}<p class="crg-titre">${titre}${A.lieu?" · "+esc(A.lieu):""}</p><div class="crg-b"><div class="crg-ag"><button type="button" data-alloc-ag aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span>Ajouter à mon agenda</span></button><div class="cr-menu" hidden><a href="${esc(g.toString())}" target="_blank" rel="noopener">Google Agenda</a><button type="button" data-alloc-ics>Apple, Outlook et autres</button></div></div><button type="button" data-alloc-pa><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="18.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1" stroke="currentColor" stroke-width="1.7"/></svg><span>Partager</span></button></div><p class="cr-msg" aria-live="polite"></p></div><div class="crg-med${heure?" tuiles":""}"><img class="crg-lau g" src="img/laurier-vert-g.webp" alt=""><div class="crg-n" data-n></div><img class="crg-lau d" src="img/laurier-vert-d.webp" alt=""></div>`});
    const maj=()=>{const now=Date.now();
      if(now>=finJour||(heure&&now>debut+2*3600e3)){els.forEach(e=>e.hidden=true);if(tAlloc){clearInterval(tAlloc);tAlloc=null}return}
      const auj=new Date();auj.setHours(0,0,0,0);const dj=Math.round((jour-auj)/864e5),r=debut-now,z=v=>String(v).padStart(2,"0");
      const J=Math.floor(r/864e5),Hh=Math.floor(r/36e5)%24,M=Math.floor(r/6e4)%60,S=Math.floor(r/1e3)%60;
      els.forEach(e=>{e.hidden=false;const n=e.querySelector("[data-n]"),mini=e.dataset.alloc==="mini";if(!n)return;
        if(!heure){const t=dj<=0?"C'est aujourd'hui":dj===1?"C'est demain":null;n.innerHTML=mini?esc(t||`dans ${dj} jours`):t?`<span class="cr-auj">${dj<=0?"Aujourd'hui":"Demain"}</span>`:`<b>${dj}</b><span>${dj>1?"jours":"jour"}</span>`}
        else if(r<=0)n.innerHTML=mini?"En ce moment":`<span class="cr-auj">En direct</span>`;
        else n.innerHTML=mini?esc(J?`dans ${J} j ${Hh} h`:`dans ${Hh} h ${z(M)} min`):`${J?`<div class="crg-t"><b>${J}</b><span>${J>1?"jours":"jour"}</span></div>`:""}<div class="crg-t"><b>${z(Hh)}</b><span>heures</span></div><div class="crg-t"><b>${z(M)}</b><span>minutes</span></div><div class="crg-t"><b>${z(S)}</b><span>secondes</span></div>`})};
    maj();tAlloc=setInterval(maj,heure?1000:60e3)}
  document.addEventListener("click",ev=>{if(ev.target.closest(".crg-ag"))return;document.querySelectorAll(".crg-ag .cr-menu:not([hidden])").forEach(m=>{m.hidden=true;const b=m.parentElement.querySelector("[data-alloc-ag]");if(b)b.setAttribute("aria-expanded","false")})});
  document.addEventListener("click",async ev=>{const b=ev.target.closest("[data-alloc-ag],[data-alloc-pa],[data-alloc-ics]");if(!b||!ALC)return;const box=b.closest("[data-alloc]"),msg=t=>{const p=box.querySelector(".cr-msg");if(p)p.textContent=t};
    if(b.hasAttribute("data-alloc-ag")){const mn=box.querySelector(".cr-menu");mn.hidden=!mn.hidden;b.setAttribute("aria-expanded",String(!mn.hidden));return}
    if(b.hasAttribute("data-alloc-ics")){const{A,heure,debut,titre,page,lendemain}=ALC,L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Parti Glorieux Rochereriste//Site//FR","CALSCALE:GREGORIAN","BEGIN:VEVENT",
        "UID:allocution-"+A.date+"@parti-glorieux-rochereriste.fr","DTSTAMP:"+fmtIcs(Date.now()),...(heure?["DTSTART:"+fmtIcs(debut),"DTEND:"+fmtIcs(debut+3600e3)]:["DTSTART;VALUE=DATE:"+A.date.replace(/-/g,""),"DTEND;VALUE=DATE:"+lendemain]),
        "SUMMARY:"+titre+" (Parti Glorieux Rocherériste)",...(A.lieu?["LOCATION:"+String(A.lieu).replace(/[,;]/g,m=>"\\"+m)]:[]),"URL:"+page,"DESCRIPTION:"+page,"END:VEVENT","END:VCALENDAR"];
      const u=URL.createObjectURL(new Blob([L.join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="Allocution du Directeur General des Conseils.ics";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg("Le fichier d'agenda a été téléchargé : ouvrez-le pour ajouter l'allocution.");return}
    if(b.hasAttribute("data-alloc-pa")){const{titre,dateTxt,page,heure}=ALC,txt=titre+", le "+dateTxt+(heure?" (heure de Paris)":"")+".";
      if(navigator.share){try{await navigator.share({title:"Parti Glorieux Rocherériste",text:txt,url:page})}catch(e){}return}
      try{await navigator.clipboard.writeText(txt+" "+page);msg("Lien copié : vous pouvez le coller où vous voulez.")}catch(e){msg(page)}}});

  /* ----- chargement des réglages (une seule demande, gardée sur l'appareil) ----- */
  async function charge(){try{const x=await PGRA.pub("/rest/v1/rpc/site_reglages",{});if(x&&x.contenus){R=x;garde();applique();fete();rendAlloc()}}catch(e){}}

  /* ----- mode modification (administration) ----- */
  const PAGES=[["accueil","Accueil"],["histoire","Histoire du Parti"],["institutions","Institutions et Organes"],["territoire","Organisation Territoriale"],["marche-rangs","Marche des Rangs"],["contact","Contact"],["actualites","Actualités"],["discours","Discours"],["recrutement","Recrutement"],["politique-recrutement","Politique de Recrutement"],["formulaires","Formulaires"],["presse","Revue de Presse"],["don","Faire un Don"],["legales","Mentions Légales"],["confidentialite","Politique de Confidentialité"]];
  const NOMP=Object.fromEntries(PAGES);
  const pageDe=el=>{const s=el&&el.closest("section.page");if(s)return NOMP[s.id.replace(/^p-/,"")]||"";if(el&&el.closest("#tete"))return"En-tête du site";if(el&&el.closest("footer"))return"Pied de page";return""};
  let barre=null,cour=null,avant="";
  const compte=()=>{if(!barre)return;const n=ATT.size;barre.querySelector("#ed-n").textContent=n?n+(n>1?" modifications en attente":" modification en attente"):"Aucune modification en attente";barre.querySelector("#ed-enr").disabled=!n;barre.querySelector("#ed-ann").disabled=!n};
  const msg=(t,ok)=>{if(!barre)return;const m=barre.querySelector("#ed-msg");m.textContent=t||"";m.classList.toggle("ok",!!ok)};
  function note(el){const k=el.dataset.ed;if(el.tagName==="IMG")return;const h=propre(el.innerHTML),C=R.contenus[k],o=memo(el);
    const base=C&&C.v&&C.v.h!=null?propre(C.v.h):propre(o.h),href=el.tagName==="A"?el.getAttribute("href"):null,bh=C&&C.v&&C.v.href?C.v.href:o.href;
    if(h===base&&href===bh){ATT.delete(k);el.classList.remove("ed-mod")}else{ATT.set(k,{t:el.tagName==="A"?"lien":"texte",v:href!=null?{h,href}:{h}});el.classList.add("ed-mod")}compte()}
  function fin(){if(!cour)return;const el=cour;cour=null;el.removeAttribute("contenteditable");el.blur&&el.blur();note(el);document.querySelectorAll(".ed-pop").forEach(p=>p.remove())}
  function edite(el,ev){if(cour===el)return;fin();
    if(el.tagName==="IMG"){choisitImage(el);return}
    memo(el);cour=el;avant=el.innerHTML;el.setAttribute("contenteditable","true");el.focus();
    try{const r=document.caretRangeFromPoint&&ev?document.caretRangeFromPoint(ev.clientX,ev.clientY):null;if(r&&el.contains(r.startContainer)){const s=getSelection();s.removeAllRanges();s.addRange(r)}}catch(e){}
    if(el.tagName==="A"){const p=document.createElement("div");p.className="ed-pop";p.innerHTML=`<label>Adresse du lien<input type="text" value="${esc(el.getAttribute("href")||"")}" spellcheck="false"></label><small>Exemples : https://…, mailto:adresse@…, #contact</small>`;
      document.body.appendChild(p);const q=el.getBoundingClientRect();p.style.left=Math.max(8,Math.min(innerWidth-330,q.left))+"px";p.style.top=(q.bottom+8)+"px";
      const i=p.querySelector("input");i.addEventListener("input",()=>{const v=i.value.trim();if(!v||LIEN_OK.test(v)){el.setAttribute("href",v||"#");i.classList.remove("faux");note(el)}else i.classList.add("faux")});
      p.addEventListener("mousedown",e=>e.stopPropagation())}}
  function choisitImage(el){const i=document.createElement("input");i.type="file";i.accept="image/png,image/jpeg,image/webp,image/gif";
    i.addEventListener("change",async()=>{const f=i.files&&i.files[0];if(!f)return;if(f.size>8e6){msg("Image trop lourde (8 Mo au plus).");return}
      memo(el);msg("Envoi de l'image…");const ext=(f.name.match(/\.(png|jpe?g|webp|gif)$/i)||[,"png"])[1].toLowerCase(),ch=`visuels/${el.dataset.ed}-${Date.now()}.${ext}`;
      try{await PGRA.televerse("site",ch,f);const src=PUB+ch;el.removeAttribute("srcset");el.setAttribute("src",src);ATT.set(el.dataset.ed,{t:"image",v:{src,alt:el.getAttribute("alt")||""}});el.classList.add("ed-mod");compte();msg("Image prête : cliquez sur « Enregistrer » pour la publier.")}
      catch(e){msg("L'image n'a pas pu être envoyée. Vérifiez votre connexion avec le code de sécurité.")}});i.click()}
  async function enregistre(){fin();if(!ATT.size)return;const lots=[...ATT].map(([cle,c])=>({cle,t:c.t,v:c.v}));msg("Enregistrement…");
    try{await PGRA.rest("/rest/v1/rpc/site_contenus_ecrit",{m:"POST",b:{p_lots:lots}});lots.forEach(l=>{R.contenus[l.cle]={t:l.t,v:l.v}});garde();ATT.clear();
      document.querySelectorAll(".ed-mod").forEach(e=>e.classList.remove("ed-mod"));compte();msg("Enregistré : les visiteurs voient déjà les changements.",true)}
    catch(e){msg(e&&e.msg?e.msg:"L'enregistrement n'a pas abouti. Reconnectez-vous avec votre code de sécurité, puis réessayez.")}}
  function annule(){fin();const k=new Set(ATT.keys());ATT.clear();document.querySelectorAll("[data-ed]").forEach(el=>{if(k.has(el.dataset.ed)){el.classList.remove("ed-mod");if(R.contenus[el.dataset.ed])pose(el,R.contenus[el.dataset.ed]);else remet(el)}});compte();msg("Modifications annulées.")}
  function edition(on){EDIT=!!on;try{on?sessionStorage.setItem("pgr_edition","1"):sessionStorage.removeItem("pgr_edition")}catch(e){}
    document.documentElement.classList.toggle("edition",EDIT);
    if(!EDIT){fin();if(barre){barre.remove();barre=null}return}
    if(barre)return;barre=document.createElement("div");barre.id="ed-barre";barre.setAttribute("role","region");barre.setAttribute("aria-label","Modification du site");
    barre.innerHTML=`<div class="ed-l"><b>Modification du site</b><span id="ed-n"></span></div><label class="ed-p">Aller à<select id="ed-page">${PAGES.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join("")}</select></label><div class="ed-b"><button type="button" id="ed-ann">Annuler</button><button type="button" id="ed-enr" class="p">Enregistrer</button><button type="button" id="ed-q">Quitter</button></div><p id="ed-msg" aria-live="polite"></p><p class="ed-aide">Cliquez sur un texte pour l'écrire, ou sur une image pour la remplacer. Entrée valide, Échap annule.</p>`;
    document.body.appendChild(barre);compte();
    const pg=(location.hash.replace("#","")||location.pathname.replace(/\//g,"")||"accueil");const sel=barre.querySelector("#ed-page");if(NOMP[pg])sel.value=pg;
    sel.addEventListener("change",()=>{fin();(typeof allerA==="function"?allerA:(h=>location.hash=h))(sel.value)});
    barre.querySelector("#ed-enr").addEventListener("click",enregistre);barre.querySelector("#ed-ann").addEventListener("click",annule);
    barre.querySelector("#ed-q").addEventListener("click",()=>{if(ATT.size){msg("Enregistrez ou annulez d'abord vos modifications.");return}edition(false);(typeof allerA==="function"?allerA:(h=>location.hash=h))("gestion")})}
  document.addEventListener("click",ev=>{if(!EDIT)return;if(ev.target.closest("#ed-barre,.ed-pop"))return;const el=ev.target.closest("[data-ed]");
    if(!el){if(cour&&!cour.contains(ev.target))fin();return}
    if(el.closest("#ed-barre"))return;ev.preventDefault();ev.stopPropagation();edite(el,ev)},true);
  document.addEventListener("keydown",ev=>{if(!EDIT||!cour)return;
    if(ev.key==="Escape"){ev.preventDefault();cour.innerHTML=avant;fin()}
    else if(ev.key==="Enter"&&!ev.shiftKey){ev.preventDefault();fin()}
    else if(ev.key==="Enter"&&ev.shiftKey){ev.preventDefault();document.execCommand("insertLineBreak")}},true);
  document.addEventListener("paste",ev=>{if(!EDIT||!cour||!cour.contains(ev.target))return;ev.preventDefault();const t=(ev.clipboardData||window.clipboardData).getData("text/plain");document.execCommand("insertText",false,t)},true);
  document.addEventListener("input",ev=>{if(EDIT&&cour&&cour.contains(ev.target))note(cour)},true);

  /* ----- onglet « Site » de la page Gestion ----- */
  
  const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  const jm=md=>{if(!md)return"";const[m,d]=md.split("-");return(+d===1?"1er":+d)+" "+MOIS[+m-1]};
  const dl=iso=>iso?new Date(iso+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"";
  const periode=t=>t.annuel?(t.debut===t.fin?"Chaque année, le "+jm(t.debut):"Chaque année, du "+jm(t.debut)+" au "+jm(t.fin)):(t.date_debut===t.date_fin?"Le "+dl(t.date_debut):"Du "+dl(t.date_debut)+" au "+dl(t.date_fin));
  let G=null,zone=null;
  const rpc=(f,b)=>PGRA.rest("/rest/v1/rpc/"+f,{m:"POST",b:b||{}});
  async function gestion(el){zone=el;el.innerHTML=`<p class="ges-vide">Chargement…</p>`;
    try{G=await rpc("site_gestion")}catch(e){el.innerHTML=`<p class="ges-vide">${e&&e.msg?esc(e.msg):"Connectez-vous avec votre code de sécurité pour gérer le site."}</p>`;return}dessine()}
  function dessine(){const el=zone,P=G.parametres||{},T=G.themes||[],now=duJourDe(T,P),AL=P.allocution||{};
    let ap=null;try{ap=sessionStorage.getItem("pgr_theme_apercu")}catch(e){}
    el.innerHTML=`<div class="sg">
      <section class="sg-b sg-ed"><div><h3>Textes et visuels du site</h3><p>Ouvrez le mode modification, puis cliquez directement sur un texte pour l'écrire ou sur une image pour la remplacer, sur n'importe quelle page. Rien ne change pour les visiteurs tant que vous n'avez pas cliqué sur « Enregistrer ».</p></div><div class="sg-edb"><button type="button" class="btn p" data-sg="edition">Ouvrir le mode modification</button><button type="button" class="btn" data-sg="perso">Personnaliser les thèmes</button></div></section>
      <section class="sg-b"><h3 id="sg-themes">Thèmes des fêtes et des événements</h3><p>Chaque fête est personnalisable : couleurs, logo, titres, bandeau et effets. Cliquez sur « Personnaliser ».</p>
        <p class="sg-now">Thème du moment : <b>${now?esc(now.nom):"aucun"}</b></p>
        <div class="sg-reg"><label class="sg-sw"><input type="checkbox" data-sg="auto"${P.themes_actifs===false?"":" checked"}><span></span>Changer le thème automatiquement selon les fêtes et les événements ci-dessous</label>
          <label class="sg-f">Imposer un thème dès maintenant<select data-sg="force"><option value="">Non, suivre le calendrier</option><option value="aucun"${P.theme_force==="aucun"?" selected":""}>Aucun thème</option>${T.filter(t=>t.actif).map(t=>`<option value="${t.id}"${P.theme_force===t.id?" selected":""}>${esc(t.nom)}</option>`).join("")}</select></label></div>
        <ul class="sg-th">${T.map(t=>`<li class="${t.actif?"":"off"}" data-id="${t.id}"><div class="sg-rub" aria-hidden="true">${nuances(t).map(c=>`<i style="background:${c}"></i>`).join("")}</div><div class="sg-ti"><b>${esc(t.nom)}</b><span>${esc(periode(t))} · ${esc(resume(t))}</span>${t.message?`<em>« ${esc(t.message)} »</em>`:""}</div>
          <div class="sg-ac"><label class="sg-sw" title="Actif"><input type="checkbox" data-sg="actif"${t.actif?" checked":""}><span></span></label><button type="button" data-sg="voir">Aperçu</button><button type="button" data-sg="modif">Personnaliser</button><button type="button" data-sg="suppr">Supprimer</button></div></li>`).join("")||`<li class="vide">Aucune fête enregistrée.</li>`}</ul>
        <button type="button" class="btn" data-sg="ajout">Ajouter une fête ou un événement</button><div class="sg-form" hidden></div><p class="sg-msg" aria-live="polite"></p></section>
      <section class="sg-b"><h3>Prochaine allocution</h3><p>Le compte à rebours s'affiche sur la page Discours et en haut de l'accueil. Il disparaît tout seul après le jour de l'allocution. Sans heure, il compte les jours ; avec une heure, il compte jusqu'à la seconde.</p>
        <form class="sg-al"><label>Date<input type="date" name="date" required value="${esc(AL.date||"")}"></label><label>Heure (facultatif)<input type="time" name="heure" value="${esc(AL.heure||"")}"></label><label>Lieu (facultatif)<input name="lieu" maxlength="80" value="${esc(AL.lieu||"")}"></label><label class="sg-ck"><input type="checkbox" name="actif"${AL.actif===false?"":" checked"}>Afficher le compte à rebours</label><button type="submit" class="btn p">Enregistrer</button></form><p class="sg-msg sg-msg2" aria-live="polite"></p></section>
      <section class="sg-b"><h3>Thème clair et thème sombre</h3><p>Le site passe tout seul en thème sombre au coucher du soleil et revient au thème clair à son lever, selon l'heure de l'appareil de chaque visiteur. Pour vérifier l'un ou l'autre sur votre appareil seulement :</p>
        <div class="sg-pills"><button type="button" data-sg="ap" data-v="clair"${ap==="clair"?' class="on"':""}>Voir en clair</button><button type="button" data-sg="ap" data-v="sombre"${ap==="sombre"?' class="on"':""}>Voir en sombre</button><button type="button" data-sg="ap" data-v=""${ap?"":' class="on"'}>Automatique</button></div></section>
      <section class="sg-b"><h3>Modifications enregistrées</h3>${(G.contenus||[]).length?`<ul class="sg-mods">${G.contenus.map(c=>{const e=document.querySelector(`[data-ed="${c.cle}"]`),pg=pageDe(e);const apercu=c.t==="image"?`<img src="${esc(c.v.src||"")}" alt="">`:`<span>${esc((()=>{const d=document.createElement("div");d.innerHTML=propre(c.v.h||"");return d.textContent})().slice(0,140))}</span>`;
          return`<li data-cle="${esc(c.cle)}">${apercu}<div><small>${esc(pg||"Élément du site")} · ${esc(new Date(c.maj).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))}</small></div><div class="sg-ac">${e?`<button type="button" data-sg="aller">Voir</button>`:""}<button type="button" data-sg="orig">Rétablir l'original</button></div></li>`}).join("")}</ul>`:`<p class="ges-vide">Aucun texte ni visuel modifié pour l'instant.</p>`}</section></div>`;
    }
  const duJourDe=(T,P)=>{const o=R;R={contenus:R.contenus,themes:T.filter(t=>t.actif),parametres:P};const t=duJour();R=o;return t};
  async function rafraichit(){try{G=await rpc("site_gestion");dessine();charge()}catch(e){}}
  const smsg=(t,ok)=>{const m=zone&&zone.querySelector(".sg-msg");if(m){m.textContent=t;m.classList.toggle("ok",!!ok)}};
  const NIV=["Aucun","Léger","Moyen","Fort"],DEF={p:"#13226a",a:"#d9b866",s:"#a3121a"};
  const nuances=t=>{const c=(reglagesDe(t).c)||{};return["p","a","s"].map(k=>c[k]||DEF[k])};
  const resume=t=>{const R=reglagesDe(t),E=R.effets||{},L=EFFETS.filter(([k])=>+E[k]>0).map(([k,n])=>n.replace(/ \(.*\)$/,""));
    const plus=[R.logo==="or"?"logo en or":R.logo==="ivoire"?"logo ivoire":"",R.titres==="or"?"titres dorés":""].filter(Boolean);return[...plus,...L].join(", ")||"couleurs seules"};
  function formulaire(t){const f=zone.querySelector(".sg-form");const nouveau=!t;t=t||{nom:"",decor:"or",annuel:true,debut:"",fin:"",date_debut:"",date_fin:"",message:"",actif:true};
    const R=JSON.parse(JSON.stringify(reglagesDe(t)));R.c=R.c||{};R.effets=R.effets||{};
    const md=v=>v?`2026-${v}`:"";f.hidden=false;
    const coul=(k,lib,aide)=>`<div class="sg-cou"><label class="sg-ck"><input type="checkbox" data-cc="${k}"${R.c[k]?" checked":""}>${lib}</label><input type="color" data-ccv="${k}" value="${R.c[k]||DEF[k]}"${R.c[k]?"":" disabled"}><small>${aide}</small></div>`;
    f.innerHTML=`<form><h4>${nouveau?"Ajouter":"Personnaliser"} une fête ou un événement</h4>
      <div class="sg-g2"><label>Nom<input name="nom" required maxlength="80" value="${esc(t.nom)}"></label>
      <label>Partir d'un modèle<select name="modele"><option value="">Garder les réglages ci-dessous</option>${NOM_MODELES.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join("")}</select></label></div>
      <div class="sg-seg"><label><input type="radio" name="annuel" value="1"${t.annuel?" checked":""}>Chaque année</label><label><input type="radio" name="annuel" value="0"${t.annuel?"":" checked"}>Dates précises</label></div>
      <div class="sg-dates"><label>Du<input type="date" name="du" required value="${t.annuel?md(t.debut):(t.date_debut||"")}"></label><label>Au<input type="date" name="au" required value="${t.annuel?md(t.fin):(t.date_fin||"")}"></label></div>
      <p class="sg-note" data-n>${t.annuel?"Pour une fête annuelle, seuls le jour et le mois comptent.":""}</p>
      <fieldset><legend>Couleurs du site</legend><div class="sg-cous">
        ${coul("p","Couleur principale","remplace le bleu nuit (blocs, bandeau)")}${coul("a","Couleur d'accent","remplace l'or (bordures, détails)")}${coul("s","Couleur secondaire","remplace le rouge (boutons, liens)")}</div></fieldset>
      <fieldset><legend>Style</legend><div class="sg-style">
        <label>Logo du Parti<select name="logo"><option value="normal"${R.logo!=="ivoire"&&R.logo!=="or"?" selected":""}>Habituel</option><option value="ivoire"${R.logo==="ivoire"?" selected":""}>Ivoire</option><option value="or"${R.logo==="or"?" selected":""}>Or</option></select></label>
        <label class="sg-ck"><input type="checkbox" name="titres"${R.titres==="or"?" checked":""}>Titres en or le soir, avec reflet</label>
        <label class="sg-ck"><input type="checkbox" name="bandeau"${R.bandeau?" checked":""}>Bandeau du haut aux couleurs du thème, le jour</label></div></fieldset>
      <fieldset><legend>Effets</legend><div class="sg-eff">${EFFETS.map(([k,n])=>`<label><span>${esc(n)}</span><select data-e="${k}">${NIV.map((x,i)=>`<option value="${i}"${(+R.effets[k]||0)===i?" selected":""}>${x}</option>`).join("")}</select></label>`).join("")}</div></fieldset>
      <label>Message affiché sous l'en-tête (facultatif)<textarea name="message" maxlength="240" rows="2">${esc(t.message||"")}</textarea></label>
      <label class="sg-ck"><input type="checkbox" name="actif"${t.actif?" checked":""}>Actif</label>
      <div class="sg-fa"><button type="button" class="btn" data-sg="fvoir">Aperçu sur le site</button><button type="submit" class="btn p">Enregistrer</button><button type="button" class="btn" data-sg="fannule">Annuler</button></div></form>`;
    const fo=f.querySelector("form");
    const remplit=M=>{["p","a","s"].forEach(k=>{const cb=fo.querySelector(`[data-cc="${k}"]`),ci=fo.querySelector(`[data-ccv="${k}"]`);cb.checked=!!(M.c&&M.c[k]);ci.disabled=!cb.checked;ci.value=(M.c&&M.c[k])||DEF[k]});
      fo.logo.value=M.logo==="ivoire"||M.logo==="or"?M.logo:"normal";fo.titres.checked=M.titres==="or";fo.bandeau.checked=!!M.bandeau;
      fo.querySelectorAll("[data-e]").forEach(s=>s.value=String(Math.max(0,Math.min(3,+((M.effets||{})[s.dataset.e])||0))))};
    fo.addEventListener("change",ev=>{const e=ev.target;if(e.name==="modele"&&e.value){remplit(MODELES[e.value]);fo.dataset.decor=e.value;e.value=""}
      if(e.dataset.cc){fo.querySelector(`[data-ccv="${e.dataset.cc}"]`).disabled=!e.checked}
      f.querySelector("[data-n]").textContent=fo.querySelector('[name=annuel]:checked').value==="1"?"Pour une fête annuelle, seuls le jour et le mois comptent.":""});
    const lit=()=>{const a=fo.querySelector('[name=annuel]:checked').value==="1",du=fo.du.value,au=fo.au.value,c={},effets={};
      ["p","a","s"].forEach(k=>{c[k]=fo.querySelector(`[data-cc="${k}"]`).checked?fo.querySelector(`[data-ccv="${k}"]`).value:null});
      fo.querySelectorAll("[data-e]").forEach(s=>{if(+s.value)effets[s.dataset.e]=+s.value});
      return{id:t.id||"",nom:fo.nom.value.trim(),decor:fo.dataset.decor||t.decor||"perso",annuel:a,debut:a&&du?du.slice(5):"",fin:a&&au?au.slice(5):"",date_debut:a?"":du,date_fin:a?"":au,message:fo.message.value.trim(),actif:fo.actif.checked,
        ordre:t.ordre||0,reglages:{c,logo:fo.logo.value,titres:fo.titres.checked?"or":"normal",bandeau:fo.bandeau.checked,effets}}};
    fo.addEventListener("submit",async ev=>{ev.preventDefault();const v=lit();if(!v.nom||!fo.du.value||!fo.au.value){smsg("Indiquez un nom et les deux dates.");return}
      if(!v.annuel&&v.date_fin<v.date_debut){smsg("La date de fin doit suivre la date de début.");return}
      try{await rpc("site_theme_ecrit",{p:v});f.hidden=true;smsg("Enregistré.",true);fete();rafraichit()}catch(e){smsg(e&&e.msg?e.msg:"L'enregistrement n'a pas abouti.")}});
    f.querySelector("[data-sg=fvoir]").addEventListener("click",()=>{const v=lit();fete(Object.assign({},v,{id:"apercu"}));smsg("Aperçu affiché sur votre écran uniquement. Faites défiler ou changez de page pour le voir partout.",true)});
    f.querySelector("[data-sg=fannule]").addEventListener("click",()=>{f.hidden=true;fete()});
    f.scrollIntoView({behavior:"smooth",block:"start"})}
  document.addEventListener("click",async ev=>{const b=ev.target.closest("#ges-site [data-sg]");if(!b||!G)return;const a=b.dataset.sg,li=b.closest("li"),T=G.themes||[],t=li&&T.find(x=>x.id===li.dataset.id);
    if(a==="edition"){edition(true);(typeof allerA==="function"?allerA:(h=>location.hash=h))("accueil");return}
    if(a==="ajout"){formulaire();return}
    if(a==="perso"){const th=zone.querySelector(".sg-th");if(th)th.scrollIntoView({behavior:"smooth",block:"start"});return}
    if(a==="modif"&&t){formulaire(t);return}
    if(a==="voir"&&t){fete(t);smsg("Aperçu de « "+t.nom+" » affiché sur votre écran uniquement. Il disparaîtra au prochain chargement.",true);return}
    if(a==="suppr"&&t){if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer la suppression";setTimeout(()=>{if(b.isConnected){b.dataset.ok="";b.textContent="Supprimer"}},4000);return}
      try{await rpc("site_theme_retire",{p_id:t.id});smsg("Supprimé.",true);rafraichit()}catch(e){smsg(e&&e.msg?e.msg:"La suppression n'a pas abouti.")}return}
    if(a==="ap"){try{b.dataset.v?sessionStorage.setItem("pgr_theme_apercu",b.dataset.v):sessionStorage.removeItem("pgr_theme_apercu")}catch(e){}try{PGR_THEME_POSE()}catch(e){}b.parentElement.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));return}
    if(a==="aller"){const k=li.dataset.cle,e=document.querySelector(`[data-ed="${k}"]`),s=e&&e.closest("section.page");if(!e)return;if(s)(typeof allerA==="function"?allerA:(h=>location.hash=h))(s.id.replace(/^p-/,""));setTimeout(()=>{e.scrollIntoView({behavior:"smooth",block:"center"});e.classList.add("ed-flash");setTimeout(()=>e.classList.remove("ed-flash"),2400)},s?450:0);return}
    if(a==="orig"){const k=li.dataset.cle;if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer";setTimeout(()=>{if(b.isConnected){b.dataset.ok="";b.textContent="Rétablir l'original"}},4000);return}
      try{await rpc("site_contenus_ecrit",{p_lots:[{cle:k,retire:"oui"}]});delete R.contenus[k];garde();applique();rafraichit()}catch(e){}return}});
  document.addEventListener("submit",async ev=>{const f=ev.target.closest("#ges-site form.sg-al");if(!f)return;ev.preventDefault();const m=f.parentElement.querySelector(".sg-msg2");
    const v={date:f.date.value,heure:f.heure.value||null,lieu:f.lieu.value.trim()||null,actif:f.actif.checked};if(!v.date){m.textContent="Indiquez la date.";return}
    try{await rpc("site_parametre_ecrit",{p_cle:"allocution",p_valeur:v});await rafraichit();const m2=zone.querySelector(".sg-msg2");if(m2){const passee=parisUTC(v.date,"23:59")+60e3<=Date.now(),d=dateLongue(v.date,v.heure);
        m2.textContent=!v.actif?"Enregistré : le compte à rebours n'est plus affiché.":passee?`Enregistré, mais le ${d} est déjà passé : rien ne s'affiche sur le site. Vérifiez l'année.`:`Enregistré. Les visiteurs voient : ${d}.`;m2.classList.toggle("ok",!v.actif||!passee)}}catch(e){m.textContent=e&&e.msg?e.msg:"L'enregistrement n'a pas abouti.";m.classList.remove("ok")}});
  document.addEventListener("change",async ev=>{const i=ev.target.closest("#ges-site [data-sg]");if(!i||!G)return;const a=i.dataset.sg;
    try{if(a==="auto"){await rpc("site_parametre_ecrit",{p_cle:"themes_actifs",p_valeur:i.checked?null:false});smsg("Enregistré.",true)}
      else if(a==="force"){await rpc("site_parametre_ecrit",{p_cle:"theme_force",p_valeur:i.value?i.value:null});smsg("Enregistré.",true)}
      else if(a==="actif"){const li=i.closest("li"),t=(G.themes||[]).find(x=>x.id===li.dataset.id);await rpc("site_theme_ecrit",{p:Object.assign({},t,{actif:i.checked})});smsg("Enregistré.",true)}
      else return;rafraichit()}catch(e){smsg(e&&e.msg?e.msg:"L'enregistrement n'a pas abouti.")}});

  /* démarrage : contenus et thème gardés sur l'appareil tout de suite, puis réglages à jour */
  applique();fete();rendAlloc();charge();
  try{if(sessionStorage.getItem("pgr_edition")==="1"&&PGRA.connecte())edition(true)}catch(e){}
  return{gestion,applique,fete,edition}})();

/* ---------- page de gestion (administration du Parti) ---------- */
GES=(()=>{
  const dt=x=>x?new Date(x).toLocaleString("fr-FR",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"—";
  const to=o=>o<1e6?Math.max(1,Math.round(o/1e3))+" Ko":(o/1e6).toFixed(1).replace(".",",")+" Mo";
  const ST={recu:"Reçu",en_examen:"En examen",valide:"Validé",refuse:"Refusé",preparee:"Préparée",envoyee:"Envoyée à l'IPRHA",certifiee:"Certifiée",refusee:"Non certifiée"};
  const NAT={discours:"Discours",texte:"Texte",visuel:"Visuel",document:"Document",video:"Vidéo",autre:"Autre"};
  const FORM={adhesion:"Adhésion",morale:"Morale",fonction:"Fonction",documents:"Documents"};const LIBX={fonction:{organe:"Institution, organe ou échelon",poste:"Poste souhaité"},documents:{document:"Document",exemplaires:"Nombre d'exemplaires",raison:"Raison"}};
  const ERR={deja_inscrit:"Un compte PGR existe déjà avec cette adresse.",email_invalide:"L'adresse e-mail n'est pas valide.",pas_soi_meme:"Cette action ne peut pas viser votre propre compte.",connexion_requise:"Votre connexion a expiré : reconnectez-vous depuis l'Espace membre.",code_requis:"Votre connexion a expiré : reconnectez-vous depuis l'Espace membre.",reserve_administration:"Cette action est réservée à l'administration."};
  const erreur=e=>ERR[e&&e.code]||"L'opération n'a pas abouti. Merci de réessayer.";
  const LIBF={};let LIB=null;
  Object.entries(QZ_CFG).forEach(([fk,c])=>{LIB=LIBF[fk]={serment:"Serment",ind:"Indicatif",commune_info:"Territoire"};c.Q.forEach(q=>{if(q.ch)q.ch.forEach(x=>LIB[x[0]]=x[1]);
    if(Array.isArray(q.n))q.n.forEach((n,i)=>{LIB[n]=Array.isArray(q.t)?q.t[i]:q.t;LIB[n+"_preciser"]=(Array.isArray(q.t)?q.t[i]:q.t)+" (précision)"});else if(q.n)LIB[q.n]=q.t;
    if(q.k==="tel")LIB.tel=q.t;if(q.k==="mail")LIB.mail=q.t;if(q.k==="commune")LIB.commune=q.t;if(q.k==="hommes")[1,2,3,4].forEach(i=>LIB["homme"+i]=q.t+" ("+i+")");
    if(q.k==="date"){const P=q.p||"";LIB[P+"jour"]=q.t}})});
  const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  const reponses=(R,fk)=>{const LIB=LIBF[fk]||{},L=[],vu=new Set(["formulaire","date"]);
    Object.keys(R).forEach(k=>{if(vu.has(k))return;let v=R[k];
      const m=k.match(/^(.*)jour$/);if(m&&(R[m[1]+"mois"]!=null||R[m[1]+"annee"]!=null)){vu.add(m[1]+"mois");vu.add(m[1]+"annee");const mo=R[m[1]+"mois"];v=[R[k],/^\d+$/.test(mo)?MOIS[+mo-1]||mo:mo,R[m[1]+"annee"]].filter(x=>x!=null&&x!=="").join(" ")}
      if(Array.isArray(v))v=v.join(", ");else if(v===true)v="Oui";else if(v===false)v="Non";else if(typeof v==="object"&&v)v=JSON.stringify(v);
      L.push([LIB[k]||k,String(v)])});return L};
  const espacesCases=(sel,nom)=>{let g=null,h="";document.querySelectorAll(".salles button[data-e]").forEach(b=>{const gr=(b.closest(".lg,.col>div")||{}).querySelector?.("h3");const gn=gr?gr.textContent:"";if(gn!==g){g=gn;h+=gn?`<b>${esc(gn)}</b>`:`<b aria-hidden="true">&nbsp;</b>`}
    h+=`<label><input type="checkbox" name="${nom}" value="${b.dataset.e}"${sel.includes(b.dataset.e)?" checked":""}>${esc(NOMS_E[b.dataset.e])}</label>`});return`<div class="ges-esp">${h}</div>`};
  const lienCopie=(lien,raison)=>`<p class="ges-msg">L'e-mail n'a pas pu partir${raison==="cle_absente"?" : l'envoi des e-mails n'est pas encore branché":""}. Vous pouvez transmettre ce lien vous-même :</p><div class="ges-lien"><input readonly value="${esc(lien)}" aria-label="Lien à transmettre"><button type="button" class="btn" data-copie>Copier</button></div>`;
  const V={depots:$("ges-depots"),comptes:$("ges-comptes"),certifs:$("ges-certifs"),site:$("ges-site"),courriels:$("ges-courriels")};let vue="depots",prefill=null;
  document.querySelector("#p-gestion .ges-onglets").addEventListener("click",ev=>{const b=ev.target.closest("button[data-v]");if(!b)return;montre(b.dataset.v)});
  document.querySelector("#p-gestion .ges").addEventListener("click",ev=>{const b=ev.target.closest("[data-copie]");if(!b)return;const i=b.parentElement.querySelector("input");i.select();try{navigator.clipboard.writeText(i.value);b.textContent="Copié"}catch(e){document.execCommand&&document.execCommand("copy")}});
  function montre(v){vue=v;document.querySelectorAll("#p-gestion .ges-onglets button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));Object.entries(V).forEach(([k,e])=>e.hidden=k!==v);({depots:depots,comptes:comptes,certifs:certifs,site:()=>SITE.gestion(V.site),courriels:courriels})[v]()}
  const charge=(el,txt)=>{el.innerHTML=`<p class="ges-vide">${txt||"Chargement…"}</p>`};

  /* formulaires reçus */
  let D=[],fD="tous";
  async function depots(){charge(V.depots);try{D=await PGRA.rest("/rest/v1/depots?select=*&order=recu_le.desc&limit=500")}catch(e){V.depots.innerHTML=`<p class="ges-vide">${erreur(e)}</p>`;return}dessD()}
  function dessD(){const L=D.filter(d=>fD==="tous"||d.formulaire===fD||d.statut===fD);
    V.depots.innerHTML=`<div class="ges-barre"><div class="ges-filtres">${[["tous","Tous"],["adhesion","Adhésions"],["morale","Morale"],["recu","Reçus"],["en_examen","En examen"],["valide","Validés"],["refuse","Refusés"]].map(([k,t])=>`<button type="button" class="ges-puce${fD===k?" on":""}" data-f="${k}">${t}</button>`).join("")}</div><span class="ges-msg">${L.length} formulaire${L.length>1?"s":""}</span></div>`+
    (L.length?`<table class="ges-table"><thead><tr><th>Reçu le</th><th>Formulaire</th><th>Nom</th><th>E-mail</th><th>Statut</th></tr></thead><tbody>${L.map(d=>`<tr class="lig" tabindex="0" data-id="${d.id}"><td>${dt(d.recu_le)}</td><td>${FORM[d.formulaire]||d.formulaire}</td><td>${esc([d.nom,d.prenom].filter(Boolean).join(" ")||"—")}</td><td>${esc(d.email)}</td><td><span class="statut ${d.statut}">${ST[d.statut]}</span></td></tr>`).join("")}</tbody></table>`:`<p class="ges-vide">Aucun formulaire pour l'instant.</p>`)}
  V.depots.addEventListener("click",async ev=>{const f=ev.target.closest("[data-f]");if(f){fD=f.dataset.f;return dessD()}
    const tr=ev.target.closest("tr.lig");if(tr)return ouvreD(tr);
    const a=ev.target.closest("[data-act]");if(!a)return;const d=D.find(x=>x.id===a.dataset.id);
    if(a.dataset.act==="compte"){prefill={email:d.email,prenom:d.prenom||"",nom:d.nom||"",depot:d.id};montre("comptes")}
    if(a.dataset.act==="effacer"){const m=a.parentElement.querySelector(".ges-msg");if(a.dataset.ok!=="1"){a.dataset.ok="1";a.textContent="Confirmer l'effacement";m.textContent="Le formulaire et ses pièces seront effacés définitivement.";return}
      a.disabled=true;try{await PGRA.efface("depots",(d.pieces||[]).map(p=>p.chemin));await PGRA.rest("/rest/v1/depots?id=eq."+d.id,{m:"DELETE"});D=D.filter(x=>x.id!==d.id);dessD()}catch(e){m.textContent=erreur(e);a.disabled=false}}});
  V.depots.addEventListener("keydown",ev=>{if(ev.key==="Enter"){const tr=ev.target.closest("tr.lig");if(tr)ouvreD(tr)}});
  V.depots.addEventListener("change",async ev=>{const s=ev.target.closest("select[data-statut]");if(!s)return;const d=D.find(x=>x.id===s.dataset.statut);const m=s.closest(".ges-actions").querySelector(".ges-msg");
    try{await PGRA.rest("/rest/v1/depots?id=eq."+d.id,{m:"PATCH",b:{statut:s.value}});d.statut=s.value;m.textContent="Statut enregistré.";const r=V.depots.querySelector(`tr.lig[data-id="${d.id}"] .statut`);if(r){r.className="statut "+d.statut;r.textContent=ST[d.statut]}}catch(e){m.textContent=erreur(e)}});
  async function ouvreD(tr){const ouv=tr.classList.contains("ouvert");V.depots.querySelectorAll("tr.ouvert").forEach(x=>{x.classList.remove("ouvert");x.nextElementSibling?.classList.contains("ges-det")&&x.nextElementSibling.remove()});if(ouv)return;
    const d=D.find(x=>x.id===tr.dataset.id);tr.classList.add("ouvert");const f=document.createElement("tr");f.className="ges-det";f.innerHTML=`<td class="fiche-td" colspan="5"><div class="ges-fiche cadre"><p class="ges-vide">Chargement…</p></div></td>`;tr.after(f);
    const P=d.pieces||[];let U=[];try{U=await PGRA.signe("depots",P.map(p=>p.chemin),3600)}catch(e){}
    const sig=P.findIndex(p=>p.champ==="signature"),LIB=(LIBF[d.formulaire]||LIBX[d.formulaire]||{})||{};
    f.querySelector(".ges-fiche").innerHTML=`<h4>${FORM[d.formulaire]} · reçu le ${dt(d.recu_le)}</h4>
      <dl>${reponses(d.reponses||{},d.formulaire).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}${d.commune_info&&d.commune_info.territoire?`<dt>Territoire</dt><dd>${esc(d.commune_info.territoire)}</dd>`:""}</dl>
      ${P.length||d.signature?`<h4>Pièces</h4><div class="ges-pieces">${P.map((p,i)=>U[i]?(/^image\//.test(p.type)?`<figure><a href="${U[i]}" target="_blank" rel="noopener"><img src="${U[i]}" alt="${esc(p.champ==="signature"?"Signature":LIB[p.champ]||p.champ)}"></a><figcaption>${esc(p.champ==="signature"?"Signature":LIB[p.champ]||p.champ)}</figcaption></figure>`:`<figure><a href="${U[i]}" target="_blank" rel="noopener">${esc(p.nom||p.champ)}</a><figcaption>${esc(LIB[p.champ]||p.champ)} · ${to(p.taille||0)}</figcaption></figure>`):"").join("")}${sig<0&&d.signature?`<figure><b>${esc(d.signature)}</b><figcaption>Signature</figcaption></figure>`:""}</div>`:""}
      <div class="ges-actions"><label class="ges-champ" style="display:flex;gap:10px;align-items:center"><span>Statut</span><select data-statut="${d.id}">${["recu","en_examen","valide","refuse"].map(k=>`<option value="${k}"${d.statut===k?" selected":""}>${ST[k]}</option>`).join("")}</select></label>${d.formulaire==="adhesion"?`<button type="button" class="btn p" data-act="compte" data-id="${d.id}">Créer le compte PGR</button>`:""}<button type="button" class="btn" data-act="effacer" data-id="${d.id}">Effacer ce formulaire</button><span class="ges-msg"></span></div>`}

  /* comptes et accès */
  let CPT=[];
  async function comptes(){charge(V.comptes);try{const[r,b]=await Promise.all([PGRA.fn("pgr-gestion",{action:"comptes"}),PGRA.rest("/rest/v1/bannierettes?select=membre,etat").catch(()=>[])]);CPT=r.comptes;BNS={};(b||[]).forEach(x=>BNS[x.membre]=x.etat)}catch(e){V.comptes.innerHTML=`<p class="ges-vide">${erreur(e)}</p>`;return}dessC()}
  let BNS={};
  const bnFiche=c=>{const e=BNS[c.id];return`<div class="ges-bn">${e?`<button type="button" class="pp-v" data-act="bnvoir" data-id="${c.id}" aria-label="Voir la Banniérette"><img alt=""></button>`:""}<div><h4 style="margin-bottom:8px">Banniérette</h4><div class="ges-bn-t pp-t">${e?BNV.textes(e):`<p class="ges-msg">Aucune Banniérette n'est encore établie pour ce compte.</p>`}</div><div class="ges-actions" style="margin-top:12px"><button type="button" class="btn p" data-act="bn" data-id="${c.id}">${e?"Modifier la Banniérette":"Composer la Banniérette"}</button></div></div></div>`};
  function etat(c){return!c.actif?"Invitation en attente":c.code?"Actif · code en place":"Actif · sans code"}
  function dessC(){const p=prefill;prefill=null;
    V.comptes.innerHTML=`<form class="ges-form cadre" id="ges-nouveau"${p?"":" hidden"} novalidate><h4 style="margin:0;font:400 20px Staatliches,Impact,sans-serif;letter-spacing:.06em">Nouveau compte PGR</h4>
      <div class="ges-deux"><label class="ges-champ" style="display:grid;gap:6px"><span>Prénom</span><input name="prenom" value="${esc(p?p.prenom:"")}" autocomplete="off"></label><label class="ges-champ" style="display:grid;gap:6px"><span>Nom de famille</span><input name="nom" value="${esc(p?p.nom:"")}" autocomplete="off"></label></div>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Adresse e-mail</span><input name="email" type="email" value="${esc(p?p.email:"")}" autocomplete="off"></label>
      <div class="ges-champ" style="display:grid;gap:6px"><span>Espaces ouverts</span>${espacesCases([],"esp")}</div>
      <input type="hidden" name="depot" value="${p?p.depot:""}">
      <div class="ges-actions"><button class="btn p" type="submit">Créer le compte et envoyer l'invitation</button><button class="btn" type="button" data-annule>Annuler</button></div><div class="ges-retour"></div></form>
      <div class="ges-barre"><button type="button" class="btn p" data-nouveau${p?" hidden":""}>Nouveau compte</button><span class="ges-msg">${CPT.length} compte${CPT.length>1?"s":""}</span></div>
      ${CPT.length?`<table class="ges-table"><thead><tr><th>Nom</th><th>E-mail</th><th>État</th><th>Dernière connexion</th><th>Espaces</th></tr></thead><tbody>${CPT.map(c=>`<tr class="lig" tabindex="0" data-id="${c.id}"><td>${esc([c.nom,c.prenom].filter(Boolean).join(" ")||"—")}${c.admin?' <span class="statut en_examen">Gestion</span>':""}</td><td>${esc(c.email)}</td><td>${etat(c)}</td><td>${dt(c.derniere_connexion)}</td><td>${c.espaces.length}</td></tr>`).join("")}</tbody></table>`:`<p class="ges-vide">Aucun compte pour l'instant.</p>`}`}
  V.comptes.addEventListener("click",async ev=>{const t=ev.target;
    if(t.closest("[data-nouveau]")){$("ges-nouveau").hidden=false;t.closest("[data-nouveau]").hidden=true;$("ges-nouveau").querySelector("input").focus();return}
    if(t.closest("[data-annule]")){$("ges-nouveau").hidden=true;V.comptes.querySelector("[data-nouveau]").hidden=false;return}
    const tr=t.closest("tr.lig");if(tr)return ouvreC(tr);
    const a=t.closest("[data-act]");if(!a)return;const c=CPT.find(x=>x.id===a.dataset.id),fiche=a.closest(".ges-fiche"),m=fiche.querySelector(".ges-retour");
    if(a.dataset.act==="bnvoir")return BNV.ouvre(BNS[c.id],[c.nom,c.prenom].filter(Boolean).join(" "));
    if(a.dataset.act==="bn"){if(!window.BN){m.innerHTML=`<p class="ges-msg err">L'atelier de la Banniérette n'est pas encore chargé. Merci de réessayer.</p>`;return}
      const nom=[c.nom,c.prenom].filter(Boolean).join(" ")||c.email;
      BN.editer(BNS[c.id]||{},{titre:"Banniérette de "+nom,depuis:a,enregistrer:async s=>{await PGRA.rest("/rest/v1/bannierettes",{m:"POST",b:{membre:c.id,etat:s,maj_le:new Date().toISOString()},h:{Prefer:"resolution=merge-duplicates,return=minimal"}});
        BNS[c.id]=s;const z=fiche.querySelector(".ges-bn");z.outerHTML=bnFiche(c);const v=fiche.querySelector(".ges-bn .pp-v img");if(v)BNV.rend(v,s,220);m.innerHTML=`<p class="ges-msg">Banniérette enregistrée.</p>`;if(c.moi&&window.MOI)MOI.rend(true)}});return}
    a.disabled=true;
    try{
      if(a.dataset.act==="esp"){const voulus=[...fiche.querySelectorAll('input[name="esp"]:checked')].map(i=>i.value),plus=voulus.filter(e=>!c.espaces.includes(e)),moins=c.espaces.filter(e=>!voulus.includes(e));
        if(plus.length)await PGRA.rest("/rest/v1/acces_espaces",{m:"POST",b:plus.map(e=>({membre:c.id,espace:e})),h:{Prefer:"return=minimal"}});
        if(moins.length)await PGRA.rest(`/rest/v1/acces_espaces?membre=eq.${c.id}&espace=in.(${moins.join(",")})`,{m:"DELETE"});
        c.espaces=voulus;m.innerHTML=`<p class="ges-msg">Espaces enregistrés.</p>`;V.comptes.querySelector(`tr.lig[data-id="${c.id}"] td:last-child`).textContent=voulus.length;if(c.moi)chargeEspaces()}
      if(a.dataset.act==="relancer"){const r=await PGRA.fn("pgr-gestion",{action:"relancer",id:c.id});m.innerHTML=r.envoye?`<p class="ges-msg">Un nouveau lien vient d'être envoyé à ${esc(c.email)}.</p>`:lienCopie(r.lien,r.raison)}
      if(a.dataset.act==="admin"){await PGRA.fn("pgr-gestion",{action:"admin",id:c.id,oui:!c.admin});c.admin=!c.admin;a.textContent=c.admin?"Retirer l'accès à la gestion":"Donner l'accès à la gestion";m.innerHTML=`<p class="ges-msg">${c.admin?"Ce compte a maintenant accès à la gestion.":"Ce compte n'a plus accès à la gestion."}</p>`}
      if(a.dataset.act==="supprimer"){if(a.dataset.ok!=="1"){a.dataset.ok="1";a.textContent="Confirmer la suppression";m.innerHTML=`<p class="ges-msg err">La suppression est définitive. Cliquez une seconde fois pour confirmer.</p>`;return}
        await PGRA.fn("pgr-gestion",{action:"supprimer",id:c.id});CPT=CPT.filter(x=>x.id!==c.id);dessC()}
    }catch(e){m.innerHTML=`<p class="ges-msg err">${erreur(e)}</p>`}finally{a.disabled=false}});
  V.comptes.addEventListener("keydown",ev=>{if(ev.key==="Enter"){const tr=ev.target.closest("tr.lig");if(tr)ouvreC(tr)}});
  V.comptes.addEventListener("submit",async ev=>{ev.preventDefault();const f=ev.target,r=f.querySelector(".ges-retour"),b=f.querySelector('button[type="submit"]');
    const d=Object.fromEntries(new FormData(f));d.espaces=[...f.querySelectorAll('input[name="esp"]:checked')].map(i=>i.value);
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email||"")){r.innerHTML=`<p class="ges-msg err">${ERR.email_invalide}</p>`;return}
    b.disabled=true;r.innerHTML=`<p class="ges-msg">Création…</p>`;
    try{const x=await PGRA.fn("pgr-gestion",{action:"creer",email:d.email,prenom:d.prenom,nom:d.nom,espaces:d.espaces,depot:d.depot||null});
      const html=x.envoye?`<p class="ges-msg">Le compte est créé et l'invitation envoyée à ${esc(d.email)}.</p>`:`<p class="ges-msg">Le compte est créé.</p>`+lienCopie(x.lien,x.raison);
      CPT=(await PGRA.fn("pgr-gestion",{action:"comptes"})).comptes;dessC();const n=document.createElement("div");n.className="ges-form cadre";n.innerHTML=html;V.comptes.prepend(n)}
    catch(e){r.innerHTML=`<p class="ges-msg err">${erreur(e)}</p>`}finally{b.disabled=false}});
  function ouvreC(tr){const ouv=tr.classList.contains("ouvert");V.comptes.querySelectorAll("tr.ouvert").forEach(x=>{x.classList.remove("ouvert");x.nextElementSibling?.classList.contains("ges-det")&&x.nextElementSibling.remove()});if(ouv)return;
    const c=CPT.find(x=>x.id===tr.dataset.id);tr.classList.add("ouvert");const f=document.createElement("tr");f.className="ges-det";
    f.innerHTML=`<td class="fiche-td" colspan="5"><div class="ges-fiche cadre"><h4>${esc([c.nom,c.prenom].filter(Boolean).join(" ")||c.email)} · ${etat(c)} · compte créé le ${dt(c.cree_le)}</h4>
      ${bnFiche(c)}
      <div><h4 style="margin-bottom:8px">Espaces ouverts</h4>${espacesCases(c.espaces,"esp")}</div>
      <div class="ges-actions"><button type="button" class="btn p" data-act="esp" data-id="${c.id}">Enregistrer les espaces</button><button type="button" class="btn" data-act="relancer" data-id="${c.id}">${c.actif?"Envoyer un lien de mot de passe":"Renvoyer l'invitation"}</button>${c.moi?"":`<button type="button" class="btn" data-act="admin" data-id="${c.id}">${c.admin?"Retirer l'accès à la gestion":"Donner l'accès à la gestion"}</button><button type="button" class="btn" data-act="supprimer" data-id="${c.id}">Supprimer le compte</button>`}</div><div class="ges-retour"></div></div></td>`;tr.after(f);const v=f.querySelector(".ges-bn .pp-v img");if(v)BNV.rend(v,BNS[c.id],220)}

  /* E-mails automatiques : chaque modèle reste inactif tant que son texte n'est pas validé */
  let CM=[],CF=[];
  async function courriels(){charge(V.courriels);try{[CM,CF]=await Promise.all([PGRA.rest("/rest/v1/courriels_modeles?select=*&order=ordre.asc"),PGRA.rest("/rest/v1/courriels_file?select=modele,statut,cree_le&cree_le=gte."+new Date(Date.now()-30*864e5).toISOString()+"&limit=5000").catch(()=>[])])}catch(e){V.courriels.innerHTML=`<p class="ges-vide">${erreur(e)}</p>`;return}dessCM()}
  const parasTxt=a=>(a||[]).join("\n");
  function dessCM(){const nA=CM.filter(m=>m.actif).length;
    V.courriels.innerHTML=`<div class="ges-barre"><span class="ges-msg">${nA} sur ${CM.length} actifs. Un e-mail ne part que lorsque son modèle est actif.</span></div>`+CM.map(m=>{const env=CF.filter(f=>f.modele===m.cle&&f.statut==="envoye").length,att=CF.filter(f=>f.modele===m.cle&&f.statut==="attente").length;
      return`<div class="ges-form cadre ges-cm" data-cle="${esc(m.cle)}"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 16px;align-items:baseline"><h4 style="margin:0;font:400 20px Staatliches,Impact,sans-serif;letter-spacing:.06em">${esc(m.nom)}</h4><span class="statut ${m.actif?"valide":"recu"}">${m.actif?"Actif":"Inactif"}</span></div>
        <p class="ges-msg" style="margin:0">${esc(m.quand)}</p><p style="margin:0"><b>Objet :</b> ${esc(m.objet)}</p><p class="ges-msg" style="margin:0">30 derniers jours : ${env} envoyé${env>1?"s":""}${att?` · ${att} en attente`:""}</p>
        <div class="ges-actions"><button type="button" class="btn" data-cm="apercu">Aperçu</button><button type="button" class="btn" data-cm="essai">M'envoyer un essai</button><button type="button" class="btn" data-cm="modifier">Modifier le texte</button><button type="button" class="btn${m.actif?"":" p"}" data-cm="bascule">${m.actif?"Désactiver":"Valider et activer"}</button></div>
        <div class="ges-retour"></div></div>`}).join("")}
  V.courriels.addEventListener("click",async ev=>{const a=ev.target.closest("[data-cm]");if(!a)return;const box=a.closest(".ges-cm"),m=CM.find(x=>x.cle===box.dataset.cle),r=box.querySelector(".ges-retour");a.disabled=true;
    try{
      if(a.dataset.cm==="apercu"){r.innerHTML=`<p class="ges-msg">Préparation…</p>`;const x=await PGRA.fn("pgr-courriels",{action:"apercu",cle:m.cle});
        r.innerHTML=`<p style="margin:0 0 8px"><b>Objet :</b> ${esc(x.objet)}</p><iframe title="Aperçu de l'e-mail" style="width:100%;height:620px;border:1px solid rgba(0,0,0,.15);background:#efe6d3" sandbox=""></iframe>`;r.querySelector("iframe").srcdoc=x.html}
      if(a.dataset.cm==="essai"){r.innerHTML=`<p class="ges-msg">Envoi…</p>`;const x=await PGRA.fn("pgr-courriels",{action:"essai",cle:m.cle});r.innerHTML=`<p class="ges-msg">${x.envoye?"Essai envoyé à "+esc(x.a)+".":"L'essai n'a pas pu partir."}</p>`}
      if(a.dataset.cm==="modifier"){r.innerHTML=`<div style="display:grid;gap:10px;margin-top:6px">
          <label class="ges-champ" style="display:grid;gap:6px"><span>Objet</span><input name="objet" value="${esc(m.objet)}"></label>
          <label class="ges-champ" style="display:grid;gap:6px"><span>Titre</span><input name="titre" value="${esc(m.titre)}"></label>
          <label class="ges-champ" style="display:grid;gap:6px"><span>Paragraphes (un par ligne)</span><textarea name="paras" rows="6">${esc(parasTxt(m.paras))}</textarea></label>
          <label class="ges-champ" style="display:grid;gap:6px"><span>Bouton</span><input name="bouton" value="${esc(m.bouton||"")}"></label>
          <label class="ges-champ" style="display:grid;gap:6px"><span>Après le bouton (un par ligne)</span><textarea name="apres" rows="3">${esc(parasTxt(m.apres))}</textarea></label>
          <p class="ges-msg">Mots remplacés automatiquement : {prenom}, {objet}, {espace}, {evenement}, {date}, {lieu}, {tenue}, {nombre}, {delai}, {de}, {titre_pub}.</p>
          <div class="ges-actions"><button type="button" class="btn p" data-cm="enregistrer">Enregistrer</button></div></div>`}
      if(a.dataset.cm==="enregistrer"){const v=n=>box.querySelector(`[name=${n}]`).value,l=n=>v(n).split("\n").map(x=>x.trim()).filter(Boolean);
        const b={objet:v("objet").trim(),titre:v("titre").trim(),paras:l("paras"),bouton:v("bouton").trim()||null,apres:l("apres"),maj_le:new Date().toISOString()};
        if(!b.objet||!b.titre||!b.paras.length)throw new Error("Objet, titre et au moins un paragraphe sont nécessaires.");
        await PGRA.rest("/rest/v1/courriels_modeles?cle=eq."+encodeURIComponent(m.cle),{m:"PATCH",b});Object.assign(m,b);dessCM();return}
      if(a.dataset.cm==="bascule"){const b=m.actif?{actif:false}:{actif:true,valide_le:new Date().toISOString()};
        await PGRA.rest("/rest/v1/courriels_modeles?cle=eq."+encodeURIComponent(m.cle),{m:"PATCH",b});Object.assign(m,b);dessCM();return}
    }catch(e){r.innerHTML=`<p class="ges-msg err">${esc(e&&e.message&&!e.code?e.message:erreur(e))}</p>`}
    a.disabled=false});

  /* Certifications IPRHA */
  let CE=[];
  async function certifs(){charge(V.certifs);try{CE=await PGRA.rest("/rest/v1/certifications_iprha?select=*&order=cree_le.desc")}catch(e){V.certifs.innerHTML=`<p class="ges-vide">${erreur(e)}</p>`;return}dessCe()}
  function dessCe(){V.certifs.innerHTML=`<form class="ges-form cadre" id="ges-certif" hidden novalidate><h4 style="margin:0;font:400 20px Staatliches,Impact,sans-serif;letter-spacing:.06em">Nouvelle demande de Certification</h4>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Titre de la réalisation</span><input name="titre" autocomplete="off"></label>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Nature</span><select name="nature">${Object.entries(NAT).map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select></label>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Description (facultatif)</span><textarea name="description"></textarea></label>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Pièces : la réalisation et ce qui atteste de sa création</span><input name="pieces" type="file" multiple></label>
      <div class="ges-actions"><button class="btn p" type="submit">Préparer la demande</button><button class="btn" type="button" data-annule>Annuler</button></div><div class="ges-retour"></div></form>
    <div class="ges-barre"><button type="button" class="btn p" data-nouveau>Nouvelle demande</button><span class="ges-msg">${CE.length} demande${CE.length>1?"s":""}</span></div>
    ${CE.length?`<table class="ges-table"><thead><tr><th>Référence</th><th>Titre</th><th>Nature</th><th>Statut</th><th>Certification</th></tr></thead><tbody>${CE.map(c=>`<tr class="lig" tabindex="0" data-id="${c.id}"><td>${esc(c.reference)}</td><td>${esc(c.titre)}</td><td>${NAT[c.nature]}</td><td><span class="statut ${c.statut}">${ST[c.statut]}</span></td><td>${c.numero?esc(c.numero):"—"}</td></tr>`).join("")}</tbody></table>`:`<p class="ges-vide">Aucune demande pour l'instant.</p>`}`}
  V.certifs.addEventListener("click",async ev=>{const t=ev.target;
    if(t.closest("[data-nouveau]")){$("ges-certif").hidden=false;t.closest("[data-nouveau]").hidden=true;$("ges-certif").querySelector("input").focus();return}
    if(t.closest("[data-annule]")){$("ges-certif").hidden=true;V.certifs.querySelector("[data-nouveau]").hidden=false;return}
    const tr=t.closest("tr.lig");if(tr)return ouvreCe(tr);
    const a=t.closest("[data-act]");if(!a)return;const c=CE.find(x=>x.id===a.dataset.id),fiche=a.closest(".ges-fiche"),m=fiche.querySelector(".ges-retour");a.disabled=true;
    try{
      if(a.dataset.act==="envoyer"){m.innerHTML=`<p class="ges-msg">Envoi…</p>`;const r=await PGRA.fn("pgr-gestion",{action:"certif_envoyer",id:c.id});
        if(r.envoye){c.statut="envoyee";c.envoyee_le=new Date().toISOString();dessCe();return}m.innerHTML=`<p class="ges-msg err">La demande n'a pas pu partir${r.raison==="cle_absente"?" : l'envoi des e-mails n'est pas encore branché":""}.</p>`}
      if(a.dataset.act==="certifiee"){const num=fiche.querySelector('[name="numero"]').value.trim(),typ=fiche.querySelector('[name="type"]').value.trim(),lien=fiche.querySelector('[name="lien"]').value.trim();
        if(!num){m.innerHTML=`<p class="ges-msg err">Indiquez le numéro de la Certification.</p>`;return}if(lien&&!/^https:\/\//.test(lien)){m.innerHTML=`<p class="ges-msg err">Le lien du registre doit commencer par https://</p>`;return}
        const b={statut:"certifiee",numero:num,type_certification:typ||null,lien_registre:lien||null,certifiee_le:new Date().toISOString()};await PGRA.rest("/rest/v1/certifications_iprha?id=eq."+c.id,{m:"PATCH",b:b});Object.assign(c,b);dessCe();return}
      if(a.dataset.act==="refusee"){await PGRA.rest("/rest/v1/certifications_iprha?id=eq."+c.id,{m:"PATCH",b:{statut:"refusee"}});c.statut="refusee";dessCe();return}
      if(a.dataset.act==="supprimer"){if(a.dataset.ok!=="1"){a.dataset.ok="1";a.textContent="Confirmer la suppression";return}
        await PGRA.efface("certifications",(c.pieces||[]).map(p=>p.chemin));await PGRA.rest("/rest/v1/certifications_iprha?id=eq."+c.id,{m:"DELETE"});CE=CE.filter(x=>x.id!==c.id);dessCe()}
    }catch(e){m.innerHTML=`<p class="ges-msg err">${erreur(e)}</p>`}finally{a.disabled=false}});
  V.certifs.addEventListener("keydown",ev=>{if(ev.key==="Enter"){const tr=ev.target.closest("tr.lig");if(tr)ouvreCe(tr)}});
  V.certifs.addEventListener("submit",async ev=>{ev.preventDefault();const f=ev.target,r=f.querySelector(".ges-retour"),b=f.querySelector('button[type="submit"]');
    const titre=f.titre.value.trim();if(!titre){r.innerHTML=`<p class="ges-msg err">Indiquez le titre de la réalisation.</p>`;return}
    const F=[...f.pieces.files];if(F.some(x=>x.size>52428800)){r.innerHTML=`<p class="ges-msg err">Chaque pièce doit faire moins de 50 Mo.</p>`;return}
    b.disabled=true;r.innerHTML=`<p class="ges-msg">Préparation…</p>`;
    try{const[c]=await PGRA.rest("/rest/v1/certifications_iprha?select=*",{m:"POST",b:{titre:titre,nature:f.nature.value,description:f.description.value.trim()||null},h:{Prefer:"return=representation"}});
      const P=[];for(let i=0;i<F.length;i++){const x=F[i],nom=(x.name||"piece").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w.\-]+/g,"_").slice(-80),ch=`${c.id}/${i+1}-${nom}`;r.innerHTML=`<p class="ges-msg">Envoi des pièces : ${i+1} sur ${F.length}…</p>`;await PGRA.televerse("certifications",ch,x);P.push({chemin:ch,nom:x.name,taille:x.size,type:x.type})}
      if(P.length){await PGRA.rest("/rest/v1/certifications_iprha?id=eq."+c.id,{m:"PATCH",b:{pieces:P}});c.pieces=P}
      CE.unshift(c);dessCe()}
    catch(e){r.innerHTML=`<p class="ges-msg err">${erreur(e)}</p>`}finally{b.disabled=false}});
  async function ouvreCe(tr){const ouv=tr.classList.contains("ouvert");V.certifs.querySelectorAll("tr.ouvert").forEach(x=>{x.classList.remove("ouvert");x.nextElementSibling?.classList.contains("ges-det")&&x.nextElementSibling.remove()});if(ouv)return;
    const c=CE.find(x=>x.id===tr.dataset.id);tr.classList.add("ouvert");const f=document.createElement("tr");f.className="ges-det";f.innerHTML=`<td class="fiche-td" colspan="5"><div class="ges-fiche cadre"><p class="ges-vide">Chargement…</p></div></td>`;tr.after(f);
    const P=c.pieces||[];let U=[];try{U=await PGRA.signe("certifications",P.map(p=>p.chemin),3600)}catch(e){}
    f.querySelector(".ges-fiche").innerHTML=`<h4>${esc(c.reference)} · ${ST[c.statut]}</h4><dl><dt>Titre</dt><dd>${esc(c.titre)}</dd><dt>Nature</dt><dd>${NAT[c.nature]}</dd>${c.description?`<dt>Description</dt><dd>${esc(c.description)}</dd>`:""}<dt>Préparée le</dt><dd>${dt(c.cree_le)}</dd>${c.envoyee_le?`<dt>Envoyée le</dt><dd>${dt(c.envoyee_le)}</dd>`:""}${c.numero?`<dt>Certification</dt><dd>${esc(c.numero)}${c.type_certification?" · "+esc(c.type_certification):""}${c.lien_registre?` · <a href="${esc(c.lien_registre)}" target="_blank" rel="noopener">registre</a>`:""}</dd>`:""}</dl>
      ${P.length?`<h4>Pièces</h4><div class="ges-pieces">${P.map((p,i)=>U[i]?`<figure><a href="${U[i]}" target="_blank" rel="noopener">${esc(p.nom)}</a><figcaption>${to(p.taille||0)}</figcaption></figure>`:"").join("")}</div>`:""}
      ${c.statut==="envoyee"?`<div class="ges-deux"><label class="ges-champ" style="display:grid;gap:6px"><span>Numéro de la Certification</span><input name="numero"></label><label class="ges-champ" style="display:grid;gap:6px"><span>Type de Certification</span><input name="type"></label></div><label class="ges-champ" style="display:grid;gap:6px"><span>Lien vers le registre (facultatif)</span><input name="lien" placeholder="https://registres.iprha.fr/…"></label>`:""}
      <div class="ges-actions">${c.statut==="preparee"?`<button type="button" class="btn p" data-act="envoyer" data-id="${c.id}">Envoyer à l'IPRHA</button><button type="button" class="btn" data-act="supprimer" data-id="${c.id}">Supprimer</button>`:""}${c.statut==="envoyee"?`<button type="button" class="btn p" data-act="certifiee" data-id="${c.id}">Enregistrer la Certification</button><button type="button" class="btn" data-act="refusee" data-id="${c.id}">Non certifiée</button>`:""}</div><div class="ges-retour"></div>`}

  return{ouvre:()=>montre(vue)}})();
/* ---------- vie d'un espace : échéances, membres, documents, fiche ---------- */
/* ---------- Espace personnel, pages publiques des institutions, demandes des membres ---------- */
var MOI=(()=>{
  const PROVH={"province-franc":"franc","province-gauloise":"gauloise","province-transalpine":"transalpine","province-corse":"corse","province-aquitaine":"aquitaine","province-bretonne":"bretonne"};
  const ORG={"conseil-choisi":"choisi","conseil-supreme":"supreme","conseil-du-respect-de-l-ideal-ideologique":"respect","conseil-de-propositions-de-lois-et-propositions-politiques":"parlement","assemblee-partisane":"parlement","conseil-de-validation-des-lois-et-propositions-politiques":"parlement","concilium-des-relations-internationales":"ri","conseil-des-finances-et-des-fonds":"finances","conseil-de-l-effort-patriotique":"effort","conseil-de-defense":"defense","conseil-de-la-propagande-et-de-la-communication":"propagation","conseil-populaire":"populaires","conseils-par-branches-sociales":"branches"};
  const FORMN={adhesion:"Formulaire de Sélection",morale:"Formulaire de Morale",fonction:"Formulaire de Fonction",documents:"Demande d'envoi de Documents"};
  const STN={recu:"Reçue",en_examen:"En examen",valide:"Validée",refuse:"Non retenue"};
  const DOCS=["Constitution du Parti Glorieux Rocherériste","Manifeste du Parti Glorieux Rocherériste"];
  const publique=e=>PROVH[e]||("institution-"+e);
  let tour=0,dern=[null,null],QUI=null;
  async function rend(seul){const z=$("moi");if(!z)return;z.hidden=!PERMIS;if(typeof COL!=="undefined")COL.rend();if(!PERMIS){QUI=null;return}const n=++tour;
    const L=PERMIS.filter(e=>NOMS_E[e]);
    $("moi-inst").innerHTML=L.length?L.map(e=>`<li><a class="btn" href="#espace-${e}">${esc(NOMS_E[e])}</a></li>`).join(""):(PGRA.niveau()!=="aal2"?`<li class="vide">Vos institutions s'afficheront dès votre code d'accès personnel saisi.</li>`:`<li class="vide">Vous ne siégez encore au sein d'aucune institution.</li>`);
    maBn(n);if(typeof MEM!=="undefined")MEM.rend();
    let D=[];try{D=await PGRA.rest("/rest/v1/depots?select=id,formulaire,recu_le,statut&membre=eq."+PGRA.uid()+"&order=recu_le.desc&limit=30")||[]}catch(e){D=[]}
    if(n!==tour)return;
    $("moi-dem").innerHTML=D.length?D.map(d=>`<li><span>${esc(FORMN[d.formulaire]||d.formulaire)}</span><time>${new Date(d.recu_le).toLocaleDateString("fr-FR")}</time><b class="st-${esc(d.statut)}">${esc(STN[d.statut]||d.statut)}</b></li>`).join(""):`<li class="vide">Aucune demande pour le moment.</li>`;
    if(!seul&&$("p-demande").classList.contains("vue"))demande(dern[0],dern[1])}
  let MONBN=null;
  async function maBn(n){const z=$("moi-bn");let B=[];try{B=await PGRA.rest("/rest/v1/bannierettes?select=etat&membre=eq."+PGRA.uid())||[]}catch(e){B=[]}
    if(n!==tour)return;MONBN=B[0]?B[0].etat:null;z.hidden=!MONBN;if(!MONBN)return;
    {const L=window.BN?BN.libelle(MONBN):null;$("moi-bn-t").innerHTML=L?`<b class="mbn-nom">${esc(PGRA.nom())}</b><div class="mbn-rang"><span class="mbn-rg">Rang ${esc(L.rang)}</span><span class="mbn-gr">${esc(L.nom)}</span></div><i class="mbn-app">« ${esc(L.appellation)} »</i><div class="filet"><i></i></div><ul class="mbn-f">${L.fonctions.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:""}
    BNV.incline($("moi-bn-v"));await BNV.rend($("moi-bn-v").querySelector("img.mbn-b"),MONBN,480);$("moi-bn").classList.add("pret")}
  $("moi-bn-v").addEventListener("click",()=>{if(MONBN)BNV.ouvre(MONBN,PGRA.nom())});
  function institution(e){$("ins-t").textContent=NOMS_E[e]||"Institution";
    const f=$("ins-fiche");if(window.PUB)PUB.page(e,f);
    $("ins-fonction").href="#demande/fonction/"+e;const sceau=!!(PERMIS&&!PERMIS.length&&PGRA.niveau()!=="aal2"&&window.PGR_SCEAU);$("ins-co").hidden=!!PERMIS&&!sceau;$("ins-co").textContent=sceau?"Je siège ici : valider mon sceau":"Je siège ici : me connecter";$("ins-co").onclick=()=>sceau?PGR_SCEAU(e):(window.PGR_CONNEXION&&PGR_CONNEXION(e))}
  const choixOrg=sel=>{let h='<option value="">Choisissez…</option>';document.querySelectorAll(".salles ul").forEach(u=>{const t=((u.parentElement.querySelector(":scope>h3")||{}).textContent||"").trim();const B=[...u.querySelectorAll("button[data-e]")];if(!B.length)return;const o=B.map(b=>`<option value="${b.dataset.e}"${b.dataset.e===sel?" selected":""}>${esc(NOMS_E[b.dataset.e])}</option>`).join("");h+=t?`<optgroup label="${esc(t)}">${o}</optgroup>`:o});return h+'<option value="autre">Autre</option>'};
  async function qui(){if(QUI)return QUI;const u=await PGRA.rest("/auth/v1/user");const md=(u&&u.user_metadata)||{};QUI={prenom:md.prenom||"",nom:md.nom||"",email:u.email||PGRA.mail()};return QUI}
  async function demande(sub,arg){dern=[sub,arg];const z=$("dem-zone"),T={fonction:"Formulaire de Fonction",documents:"Demande d'envoi de Documents"};
    $("dem-t").textContent=T[sub]||"Formulaires";$("dem-att").hidden=!!T[sub];if(!T[sub]){z.innerHTML="";return}
    if(!PERMIS){z.innerHTML=`<div class="cadre dem-c dem-co"><p>Ce formulaire se remplit depuis votre Compte PGR : vos informations y sont déjà renseignées.</p><button type="button" class="btn p" id="dem-co">Se connecter</button></div>`;$("dem-co").onclick=()=>window.PGR_CONNEXION&&PGR_CONNEXION(null);return}
    let q;try{q=await qui()}catch(e){z.innerHTML=`<p class="note">Votre connexion a expiré : reconnectez-vous depuis l'Espace membre.</p>`;return}
    const id=`<p class="dem-qui">Au nom de <b>${esc([q.nom,q.prenom].filter(Boolean).join(" ")||q.email)}</b> · ${esc(q.email)}</p>`;
    if(sub==="fonction")z.innerHTML=`<form class="cadre dem-c" id="dem-f">${id}
      <label for="dem-org">Institution, organe ou échelon</label><select id="dem-org" required>${choixOrg(arg)}</select>
      <input id="dem-autre" type="text" maxlength="160" placeholder="Précisez" hidden>
      <label for="dem-poste">Poste souhaité</label><input id="dem-poste" type="text" maxlength="160" required>
      <button class="btn p" type="submit">Envoyer la demande</button><p class="dem-msg" id="dem-msg" aria-live="polite"></p></form>`;
    else z.innerHTML=`<form class="cadre dem-c" id="dem-f">${id}
      <label for="dem-doc">Document</label><select id="dem-doc">${DOCS.map(d=>`<option>${esc(d)}</option>`).join("")}</select>
      <label for="dem-nb">Nombre d'exemplaires</label><input id="dem-nb" type="number" min="1" max="20" value="1" required>
      <label for="dem-raison">Raison</label><textarea id="dem-raison" rows="4" maxlength="1500" required></textarea>
      <button class="btn p" type="submit">Envoyer la demande</button><p class="dem-msg" id="dem-msg" aria-live="polite"></p></form>`;
    const f=$("dem-f"),m=$("dem-msg");
    if(sub==="fonction"){const o=$("dem-org"),a=$("dem-autre");o.onchange=()=>{a.hidden=o.value!=="autre";a.required=o.value==="autre"}}
    f.onsubmit=async ev=>{ev.preventDefault();let R;
      if(sub==="fonction"){const o=$("dem-org").value;if(!o){m.textContent="Merci de choisir l'institution, l'organe ou l'échelon.";return}
        R={organe:o==="autre"?$("dem-autre").value.trim():NOMS_E[o]||o,poste:$("dem-poste").value.trim()};if(!R.organe||!R.poste){m.textContent="Merci de remplir les deux champs.";return}}
      else{const nb=parseInt($("dem-nb").value,10);R={document:$("dem-doc").value,exemplaires:nb,raison:$("dem-raison").value.trim()};if(!(nb>=1&&nb<=20)||!R.raison){m.textContent="Merci d'indiquer le nombre d'exemplaires et la raison.";return}}
      const b=f.querySelector("button[type=submit]");b.disabled=true;m.textContent="Envoi…";
      try{await PGRA.rest("/rest/v1/depots",{m:"POST",h:{Prefer:"return=minimal"},b:{id:(crypto.randomUUID?crypto.randomUUID():undefined),formulaire:sub,prenom:q.prenom||null,nom:q.nom||null,email:q.email,reponses:R,statut:"recu",source:"site"}});
        f.innerHTML=`<p class="dem-ok">Votre demande a bien été transmise.</p><p>Vous pouvez en suivre la suite dans votre Espace membre.</p><a class="btn" href="#membre">Mon Espace</a>`;rend(true)}
      catch(e){b.disabled=false;m.textContent="L'envoi n'a pas abouti. Merci de réessayer."}}}
  return {publique,rend,institution,demande,maBanniere:()=>MONBN};
})();

/* ---------- Mon Espace : invitation, rattachement, vie du territoire, échelon, correspondance ---------- */
var MEM=(()=>{
  const R=(f,b)=>PGRA.rest("/rest/v1/rpc/"+f,{m:"POST",b:b||{}});
  const SITE="https://parti-glorieux-rochereriste.fr",INV_K="pgr_invite";
  const RANG={province:3,terre:2,citee:1},NIVN={province:"Province",terre:"Terre",citee:"Citée"},TITN={province:"Vergo-bret",terre:"Bretus",citee:"Accordeur"};
  const ORDRE=["province","terre","citee"],PVL=["franc","gauloise","transalpine","corse","aquitaine","bretonne"],LV2N={province:"province",terre:"terre",cite:"citee"};
  const nomPr=(n,p)=>[n,p].filter(Boolean).join(" ")||"Partisan";
  const jx=d=>new Date(String(d).length===10?d+"T12:00:00":d);
  const jour=d=>d?jx(d).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}):"";
  const heure=d=>{const x=new Date(d),a=new Date(),h=x.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});return x.toDateString()===a.toDateString()?h:x.toLocaleDateString("fr-FR",{day:"numeric",month:"short"})+" · "+h};
  const msgErr=e=>(e&&e.msg)||(e&&e.code==="connexion_requise"?"Votre connexion a expiré : reconnectez-vous.":"L'opération n'a pas abouti. Merci de réessayer.");
  const invLu=()=>{try{const c=localStorage.getItem(INV_K);return c&&/^[A-Z2-9]{8}$/.test(c)?c:null}catch(e){return null}};
  const BLOCS=["moi-inv","moi-rat","moi-fil","moi-ech","moi-cor"];
  const montre=id=>{const z=$(id);if(!z.hidden&&z.classList.contains("vu"))return;z.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>z.classList.add("vu")))};
  const cache=id=>{const z=$(id);z.hidden=true;z.classList.remove("vu")};
  let P=null,TIT=[],LX=null,FIL=[],MESTIT=[],MESACT=[],RECUS=[],tour=0;

  /* Province, Terre et Citée d'une commune (mêmes listes que la Carte Partisane) */
  function lieux(o){const pid=o&&o.p>=0?PVL[o.p]:null;if(!pid)return null;
    const L=pid==="gauloise"?CI:pid==="franc"?CIF:pid==="transalpine"?CITA:pid==="bretonne"?CIBR:null,
      TL=pid==="gauloise"?T:pid==="franc"?TF:pid==="transalpine"?TTA:pid==="bretonne"?TBR:null;
    const C=L?L.find(c=>c.i===o.c):null,TT=C&&TL?TL.find(t=>t.id===C.t):null,pv=PROV.find(v=>v.id===pid);
    return{province:pid,terre:C?C.t:null,citee:C?C.f:null,noms:{province:pv?pv.nom:"Province",terre:TT?TT.titre:null,citee:C?"Citée "+(pid==="gauloise"?C.n:avec(C.n)):null}}}

  async function rend(){const n=++tour;
    if(!PERMIS){P=null;BLOCS.forEach(cache);return}
    try{P=await R("mon_profil")}catch(e){P=null}
    if(n!==tour)return;
    if(!P){BLOCS.forEach(cache);return}
    const ic=invLu();if(ic){if(!P.invite_par&&ic!==P.code){try{await R("profil_invite_par",{p_code:ic})}catch(e){}}try{localStorage.removeItem(INV_K)}catch(e){}}
    rendInv();await chargeTit();if(n!==tour)return;
    rendRat();chargeFil();chargeEch();chargeCor()}
  async function chargeTit(){try{TIT=await R("mes_titulaires")||[]}catch(e){TIT=[]}}

  /* ----- lien d'invitation ----- */
  const lienInv=()=>SITE+"/recrutement/?invite="+P.code;
  const compte=(el,v)=>{const d=+el.textContent||0;if(d===v){el.textContent=v;return}const t0=performance.now();const pas=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(d+(v-d)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(pas)};requestAnimationFrame(pas)};
  function rendInv(){montre("moi-inv");$("inv-l").value=lienInv();$("inv-l").hidden=true;$("inv-fiche").checked=!!P.fiche_publique;$("inv-voir").href=lienInv();$("inv-msg").textContent="";
    R("mes_invitations").then(r=>{const x=(r&&r[0])||{};compte($("inv-a"),+x.adhesions||0);compte($("inv-c"),+x.comptes||0)}).catch(()=>{})}
  const copie=async(txt,el,msg)=>{const b=$("inv-cop"),lab=b.querySelector("span");
    try{await navigator.clipboard.writeText(txt);b.classList.add("ok");lab.textContent="Lien copié";msg.textContent="";setTimeout(()=>{b.classList.remove("ok");lab.textContent="Copier mon lien"},2400)}
    catch(e){el.hidden=false;el.value=txt;el.focus();el.select();let fait=false;try{fait=document.execCommand("copy")}catch(_){}
      if(fait){el.hidden=true;b.classList.add("ok");lab.textContent="Lien copié";setTimeout(()=>{b.classList.remove("ok");lab.textContent="Copier mon lien"},2400)}else msg.textContent="Le lien est sélectionné : copiez-le."}};
  $("inv-fiche").addEventListener("change",async e=>{const c=e.target,m=$("inv-msg");c.disabled=true;
    try{const v=await R("profil_fiche",{p_publique:c.checked});P.fiche_publique=!!v;m.textContent=v?"Votre nom et votre Banniérette apparaissent sur votre page d'invitation.":"Votre page d'invitation ne montre plus votre nom.";setTimeout(()=>{m.textContent=""},3200)}
    catch(er){c.checked=!c.checked;m.textContent=msgErr(er)}c.disabled=false});
  $("inv-cop").addEventListener("click",()=>{if(P)copie(lienInv(),$("inv-l"),$("inv-msg"))});
  $("inv-part").addEventListener("click",async()=>{if(!P)return;const u=lienInv();
    if(navigator.share){try{await navigator.share({title:"Parti Glorieux Rocherériste",url:u});return}catch(e){if(e&&e.name==="AbortError")return}}
    copie(u,$("inv-l"),$("inv-msg"))});

  /* ----- carte de Partisan à partager (format story) ----- */
  const chImg=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src});
  const teinte=(img,w,h,cs)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(img,0,0,w,h);x.globalCompositeOperation="source-in";const g=x.createLinearGradient(0,0,w,h);cs.forEach((s,i)=>g.addColorStop(cs.length>1?i/(cs.length-1):0,s));x.fillStyle=g;x.fillRect(0,0,w,h);return c};
  const espace=(x,t,cx,y,ls)=>{const L=[...t],w=L.reduce((a,ch)=>a+x.measureText(ch).width,0)+ls*(L.length-1);let px=cx-w/2;x.textAlign="left";L.forEach(ch=>{x.fillText(ch,px,y);px+=x.measureText(ch).width+ls});x.textAlign="center"};
  const enveloppe=(x,t,maxw)=>{const m=t.split(" "),L=[];let l="";m.forEach(w=>{const e=l?l+" "+w:w;if(x.measureText(e).width>maxw&&l){L.push(l);l=w}else l=e});if(l)L.push(l);return L};
  const espaceG=(x,t,px,y,ls)=>{[...t].forEach(ch=>{x.fillText(ch,px,y);px+=x.measureText(ch).width+ls})};
  /* les cartes de la Carte Partisane (France, Province, Terre, Citée) redessinées dans un canevas */
  async function scenesCarte(o,larg){let h="";try{h=PGRC.panneaux(o)}catch(e){return[]}const d=document.createElement("div");d.innerHTML=h;const S=[];
    for(const p of d.querySelectorAll(".cm-p")){const lv=p.dataset.l||"",sil=p.querySelector(".cm-sil");if(!sil||!lv)continue;
      const rm=(sil.getAttribute("style")||"").match(/calc\(([\d.]+)\s*\/\s*([\d.]+)\)/),r=rm?(+rm[1])/(+rm[2]):1.2,w=larg,hh=Math.round(larg/r);
      const base=document.createElement("canvas"),haut=document.createElement("canvas");base.width=haut.width=w;base.height=haut.height=hh;const bx=base.getContext("2d"),hx=haut.getContext("2d");
      const dernier=[...d.querySelectorAll(".cm-p")].filter(x=>x.dataset.l&&x.querySelector(".cm-sil")).pop()===p;
      for(const i of sil.querySelectorAll("i")){const st=i.getAttribute("style")||"",m=st.match(/--m:url\(([^)]+)\)/);if(!m)continue;
        const nb=k=>{const z=st.match(new RegExp(k+":\\s*(-?[\\d.]+)%"));return z?+z[1]/100:0};const L=nb("left"),Tp=nb("top"),Wd=nb("width")||1,Hd=nb("height")||1;
        const cl=i.className||"";let img;try{img=await chImg(m[1].replace(/['"]/g,""))}catch(e){continue}
        const pw=Math.max(1,Math.round(Wd*w)),ph=Math.max(1,Math.round(Hd*hh));
        if(!/\bh\b/.test(cl))bx.drawImage(teinte(img,pw,ph,["#5a5b68","#2a2b35"]),L*w,Tp*hh);
        else if(/\bd\b/.test(cl)||(dernier&&/\bcite\b/.test(cl)))hx.drawImage(teinte(img,pw,ph,dernier?["#fff3cc","#e2bb5c"]:["#f6e2a0","#b8913c"]),L*w,Tp*hh)}
      const pt=sil.querySelector(".cm-pt");let px=null,py=null;if(pt){const st=pt.getAttribute("style")||"",a=st.match(/left:\s*([\d.]+)%/),b=st.match(/top:\s*([\d.]+)%/);if(a&&b){px=+a[1]/100*w;py=+b[1]/100*hh}}
      const boite=cv=>{const D=cv.getContext("2d").getImageData(0,0,w,hh).data;let x0=w,y0=hh,x1=-1,y1=-1;for(let yy=0;yy<hh;yy+=2)for(let xx=0;xx<w;xx+=2)if(D[(yy*w+xx)*4+3]>40){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy}return x1<0?null:{x:x0,y:y0,w:x1-x0+2,h:y1-y0+2}};
      S.push({lv,base,haut,bb:boite(base),hb:boite(haut),w,h:hh,px,py,val:((p.querySelector(".val")||{}).textContent||"").trim()})}
    return S}
  const ent=(t,a,b)=>t<=a?0:t>=b?1:(()=>{const k=(t-a)/(b-a);return 1-Math.pow(1-k,3)})();
  async function prepareCarte(){
    const W=1080,H=1920,SER="Gelasio, Georgia, serif",STA="Staatliches, Impact, sans-serif";
    try{await Promise.all(["400 80px Staatliches","400 34px Gelasio","italic 400 30px Gelasio"].map(f=>document.fonts.load(f)))}catch(e){}
    const B=MOI.maBanniere(),nom=PGRA.nom(),Lb=B&&window.BN?BN.libelle(B):null;
    let bn=null;if(B&&window.BN){try{bn=await chImg(await BN.vignette(B,560))}catch(e){}}
    let logo=null;try{logo=await chImg("img/logo-beige.webp")}catch(e){}
    const m=document.createElement("canvas").getContext("2d");m.font=`400 33px ${SER}`;
    const F=Lb?Lb.fonctions.slice(0,3).flatMap(f=>enveloppe(m,f,W-260).map((l,i)=>({l,d:!i}))):[];
    let fs=92;m.font=`400 ${fs}px ${STA}`;while(m.measureText(nom).width>W-170&&fs>54){fs-=4;m.font=`400 ${fs}px ${STA}`}
    const hB=bn?520:280,hBloc=hB+40+fs+20+(Lb?62+26+F.length*44:0),ph=520,yPan=H-112-ph,yTop=160+Math.max(0,(yPan-30-160-hBloc)/2);
    const o=P&&P.commune_info&&P.commune_info.n?P.commune_info:null;
    const S=o?await scenesCarte(o,560):[];
    let qr=null;try{const q=qrcode(0,"M");q.addData(lienInv());q.make();qr=q}catch(e){}
    /* le fond, préparé une fois */
    const fond=document.createElement("canvas");fond.width=W;fond.height=H;const x=fond.getContext("2d");
    let g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,"#16276f");g.addColorStop(.6,"#000931");g.addColorStop(1,"#00051c");x.fillStyle=g;x.fillRect(0,0,W,H);
    x.save();x.globalAlpha=.03;x.strokeStyle="#fff";x.lineWidth=2;for(let k=-H;k<W;k+=11){x.beginPath();x.moveTo(k,0);x.lineTo(k+H,H);x.stroke()}x.restore();
    const lum=document.createElement("canvas");lum.width=W;lum.height=H;const lx=lum.getContext("2d"),cyB=yTop+hB*.48;
    g=lx.createRadialGradient(W/2,cyB,30,W/2,cyB,620);g.addColorStop(0,"rgba(243,220,149,.30)");g.addColorStop(1,"rgba(243,220,149,0)");lx.fillStyle=g;lx.fillRect(0,0,W,H);
    lx.save();g=lx.createLinearGradient(0,0,0,cyB+hB*.7);g.addColorStop(0,"rgba(255,240,200,.16)");g.addColorStop(1,"rgba(255,240,200,0)");lx.fillStyle=g;lx.beginPath();lx.moveTo(W/2-60,40);lx.lineTo(W/2+60,40);lx.lineTo(W/2+330,cyB+hB*.7);lx.lineTo(W/2-330,cyB+hB*.7);lx.closePath();lx.filter="blur(14px)";lx.fill();lx.restore();
    return{W,H,SER,STA,B,nom,Lb,bn,logo,F,fs,hB,ph,yPan,yTop,o,S,qr,fond,lum}}
  function peintCarte(x,C,t,fixe){
    const{W,H,SER,STA,nom,Lb,bn,logo,F,fs,hB,ph,yPan,yTop,o,S,qr,fond,lum}=C,OR="#d9b866";
    const rond=(x0,y0,w,h,r)=>{x.beginPath();x.moveTo(x0+r,y0);x.arcTo(x0+w,y0,x0+w,y0+h,r);x.arcTo(x0+w,y0+h,x0,y0+h,r);x.arcTo(x0,y0+h,x0,y0,r);x.arcTo(x0,y0,x0+w,y0,r);x.closePath()};
    const losange=(cx,cy,s,col)=>{x.save();x.translate(cx,cy);x.rotate(Math.PI/4);x.fillStyle=col;x.fillRect(-s/2,-s/2,s,s);x.restore()};
    const a=(v,f)=>{x.save();x.globalAlpha*=v;f();x.restore()};
    x.drawImage(fond,0,0);
    a(ent(t,.3,1.6),()=>x.drawImage(lum,0,0));
    x.strokeStyle="rgba(217,184,102,.9)";x.lineWidth=3;x.strokeRect(40,40,W-80,H-80);x.strokeStyle="rgba(217,184,102,.35)";x.lineWidth=1.5;x.strokeRect(56,56,W-112,H-112);
    [[40,40],[W-40,40],[40,H-40],[W-40,H-40]].forEach(([p,q])=>losange(p,q,20,OR));
    x.textAlign="center";x.textBaseline="alphabetic";
    a(ent(t,.15,.8),()=>{x.fillStyle=OR;x.font=`400 34px ${STA}`;espace(x,"PARTI GLORIEUX ROCHERÉRISTE",W/2,124,9);
      const g=x.createLinearGradient(W/2-240,0,W/2+240,0);g.addColorStop(0,"rgba(217,184,102,0)");g.addColorStop(.5,"rgba(217,184,102,.8)");g.addColorStop(1,"rgba(217,184,102,0)");x.fillStyle=g;x.fillRect(W/2-240,144,480,1.5);losange(W/2,144.5,10,OR)});
    let y=yTop;const eB=ent(t,.5,1.7);
    a(eB,()=>{const dy=(1-eB)*46;if(bn){const w=bn.width*hB/bn.height;x.save();x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=50;x.shadowOffsetY=26;x.drawImage(bn,(W-w)/2,y+dy,w,hB);x.restore()}else if(logo){const w=280,h=logo.height*w/logo.width;x.drawImage(logo,(W-w)/2,y+dy+(hB-h)/2,w,h)}});
    y+=hB+40;const eN=ent(t,1.4,2.2);
    a(eN,()=>{const dy=(1-eN)*24,g=x.createLinearGradient(0,y,0,y+fs);g.addColorStop(0,"#fff4d0");g.addColorStop(.7,"#d4b062");g.addColorStop(1,"#9a7428");x.fillStyle=g;x.font=`400 ${fs}px ${STA}`;x.save();x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=18;x.shadowOffsetY=6;x.fillText(nom,W/2,y+dy+fs*.86);x.restore()});
    y+=fs+20;
    if(Lb){const eR=ent(t,1.8,2.5),tt=`RANG ${Lb.rang}   ·   ${String(Lb.nom).toUpperCase()}`;
      a(eR,()=>{x.font=`400 34px ${STA}`;const tw=x.measureText(tt).width+84;x.fillStyle="#000931";x.fillRect((W-tw)/2,y,tw,62);x.strokeStyle="rgba(217,184,102,.85)";x.lineWidth=2;x.strokeRect((W-tw)/2+5,y+5,tw-10,52);x.fillStyle="#f3dc95";x.fillText(tt,W/2,y+43)});
      y+=62+26;x.font=`400 33px ${SER}`;F.forEach((f,i)=>{const e=ent(t,2.1+i*.15,2.8+i*.15);a(e,()=>{const dy=(1-e)*16;x.fillStyle="#efe4c4";x.fillText(f.l,W/2,y+dy+32);if(f.d){const lw=x.measureText(f.l).width;losange(W/2-lw/2-24,y+dy+21,12,OR)}});y+=44})}
    /* panneau du bas : la carte du territoire (grande, animée) et le QR code */
    const px=80,pw=W-160,eP=ent(t,2.6,3.3);
    a(eP,()=>{x.save();rond(px,yPan,pw,ph,32);x.fillStyle="rgba(255,255,255,.055)";x.fill();x.strokeStyle="rgba(217,184,102,.45)";x.lineWidth=2;x.stroke();x.restore()});
    const zone={x:px+24,y:yPan+112,w:pw*.62-40,h:ph-112-64},noms=["La France"].concat(LX?[LX.noms.province,LX.noms.terre,LX.noms.citee]:[]);
    let k=0,kx=null,z=1;
    if(S.length){if(fixe)k=0;else{const t0=3.2,d=1.45,n=S.length;const u=Math.max(0,t-t0);k=Math.min(n-1,Math.floor(u/d));const f=u-k*d;if(k<n-1&&f>d-.5){kx=k+1;z=(f-(d-.5))/.5}}
      const geo=sc=>{const s=Math.min(zone.w/sc.w,zone.h/sc.h),w=sc.w*s,h=sc.h*s,ox=zone.x+(zone.w-w)/2,oy=zone.y+(zone.h-h)/2;return{s,w,h,ox,oy,cx:sc.px!=null?ox+sc.px*s:ox+w/2,cy:sc.py!=null?oy+sc.py*s:oy+h/2}};
      const dessine=(sc,al,T,hl,pt)=>{const{s,w,h,ox,oy,cx,cy}=geo(sc),sc2=T?T.m:1;
        x.save();x.globalAlpha*=al;const g0=x.globalAlpha;if(T){x.translate(T.tx,T.ty);x.scale(sc2,sc2);x.translate(-T.ax,-T.ay)}x.save();x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=26;x.shadowOffsetY=12;x.drawImage(sc.base,ox,oy,w,h);x.restore();
        x.globalAlpha=g0*hl;x.drawImage(sc.haut,ox,oy,w,h);x.globalAlpha=g0;
        if(pt!==false&&sc.px!=null){const pp=(t*1.1)%1;x.fillStyle="#fff6d8";x.beginPath();x.arc(cx,cy,7/sc2,0,7);x.fill();x.strokeStyle="#690000";x.lineWidth=3/sc2;x.stroke();x.strokeStyle=`rgba(243,220,149,${fixe?.85:.9*(1-pp)})`;x.lineWidth=2.5/sc2;x.beginPath();x.arc(cx,cy,(fixe?16:10+pp*20)/sc2,0,7);x.stroke()}x.restore()};
      x.save();x.beginPath();rond(px+6,yPan+6,pw*.62,ph-12,26);x.clip();
      const hl=fixe?1:ent(t-(3.2+k*1.45),.25,.75);
      if(kx==null)a(eP,()=>dessine(S[k],1,null,k===0&&!fixe&&t<3.2?0:hl));
      else{const zz=z*z*(3-2*z),A0=S[k],B0=S[kx],ga=geo(A0),gb=geo(B0),ra=A0.hb||A0.bb||{x:0,y:0,w:A0.w,h:A0.h},rb=B0.bb||{x:0,y:0,w:B0.w,h:B0.h};
        const A={x:ga.ox+ra.x*ga.s,y:ga.oy+ra.y*ga.s,w:ra.w*ga.s,h:ra.h*ga.s},Bq={x:gb.ox+rb.x*gb.s,y:gb.oy+rb.y*gb.s,w:rb.w*gb.s,h:rb.h*gb.s},M=Math.max(1.05,Math.min(Bq.w/A.w,Bq.h/A.h));
        const cA=[A.x+A.w/2,A.y+A.h/2],cB=[Bq.x+Bq.w/2,Bq.y+Bq.h/2],cs=[cA[0]+(cB[0]-cA[0])*zz,cA[1]+(cB[1]-cA[1])*zz];
        a(eP,()=>dessine(A0,1-zz,{tx:cs[0],ty:cs[1],ax:cA[0],ay:cA[1],m:Math.pow(M,zz)},1,zz<.5));a(eP,()=>dessine(B0,zz,{tx:cs[0],ty:cs[1],ax:cB[0],ay:cB[1],m:Math.pow(M,zz-1)},0,zz>=.5))}
      x.restore()}
    const lx0=px+44,nomK=kx!=null&&z>.5?noms[kx]:noms[k];
    a(eP,()=>{x.textAlign="left";x.font=`400 24px ${STA}`;x.fillStyle=OR;espaceG(x,"MON TERRITOIRE",lx0,yPan+56,6);
      x.font=`400 40px ${STA}`;x.fillStyle="#f6e7b8";const tN=(fixe?(LX&&LX.noms.citee)||"":nomK||"").toUpperCase();let cs=40;while(x.measureText(tN).width>pw*.62-70&&cs>24){cs-=2;x.font=`400 ${cs}px ${STA}`}x.fillText(tN,lx0,yPan+100);
      if(o&&(fixe||k===S.length-1)){x.font=`italic 400 26px ${SER}`;x.fillStyle="#cdbf98";x.fillText(fixe?[LX&&LX.noms.terre,LX&&LX.noms.province].filter(Boolean).join(" · "):P.commune,lx0,yPan+ph-30)}
      x.textAlign="center"});
    const xm=px+pw*.64;a(eP,()=>{const g=x.createLinearGradient(0,yPan+50,0,yPan+ph-50);g.addColorStop(0,"rgba(217,184,102,0)");g.addColorStop(.5,"rgba(217,184,102,.55)");g.addColorStop(1,"rgba(217,184,102,0)");x.fillStyle=g;x.fillRect(xm,yPan+50,1.5,ph-100)});
    if(qr){const eQ=ent(t,3,3.7);a(eQ,()=>{const n=qr.getModuleCount(),cell=Math.max(4,Math.floor(232/(n+6))),sz=cell*(n+6),qcx=xm+(px+pw-xm)/2,qx=qcx-sz/2,qy=yPan+70+(1-eQ)*20;
      x.save();x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=24;x.shadowOffsetY=10;rond(qx,qy,sz,sz,20);x.fillStyle="#fffaf0";x.fill();x.restore();
      x.fillStyle="#000931";for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(qr.isDark(i,j))x.fillRect(qx+(j+3)*cell,qy+(i+3)*cell,cell,cell);
      x.font=`400 28px ${STA}`;x.fillStyle="#f3dc95";espace(x,"SCANNEZ POUR",qcx,qy+sz+50,4);espace(x,"REJOINDRE LE PARTI",qcx,qy+sz+84,4)})}
    a(ent(t,3.4,4),()=>{x.font=`italic 400 28px ${SER}`;x.fillStyle="#cdbf98";x.fillText("parti-glorieux-rochereriste.fr",W/2,H-74)})}
  async function fabriqueCarte(){const C=await prepareCarte(),c=document.createElement("canvas");c.width=C.W;c.height=C.H;peintCarte(c.getContext("2d"),C,99,true);return c}
  /* la vidéo animée : la carte se construit, puis la carte du territoire zoome de la France jusqu'à la Citée */
  async function fabriqueVideo(prog){const C=await prepareCarte(),c=document.createElement("canvas");c.width=C.W;c.height=C.H;const x=c.getContext("2d");
    const types=["video/mp4;codecs=avc1.42E01E","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],type=types.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
    if(!type||!c.captureStream)throw new Error("video");
    const n=C.S.length||1,DUR=3.2+1.45*(n-1)+2.6,st=c.captureStream(30),rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:9e6}),parts=[];
    rec.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
    const fin=new Promise(ok=>rec.onstop=ok);peintCarte(x,C,0,false);rec.start(250);const t0=performance.now();
    await new Promise(ok=>{const pas=()=>{const t=(performance.now()-t0)/1000;peintCarte(x,C,Math.min(t,DUR),false);if(prog)prog(Math.min(1,t/DUR));if(t<DUR+.25)requestAnimationFrame(pas);else ok()};requestAnimationFrame(pas)});
    rec.stop();await fin;st.getTracks().forEach(tr=>tr.stop());return{blob:new Blob(parts,{type:type.split(";")[0]}),ext:type.includes("mp4")?"mp4":"webm"}}
  const cdlg=$("carte-dlg");let CARTE=null,VIDEO=null,MODE="image";
  const montreMode=()=>{$("carte-img").hidden=MODE!=="image";$("carte-vid").hidden=MODE!=="video";cdlg.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("on",b.dataset.mode===MODE))};
  $("inv-carte").addEventListener("click",async e=>{const b=e.currentTarget;b.disabled=true;const lab=b.querySelector("span"),t0=lab.textContent;lab.textContent="Préparation…";
    try{const c=await fabriqueCarte();CARTE=await new Promise(ok=>c.toBlob(ok,"image/png"));const u=URL.createObjectURL(CARTE);const im=$("carte-img");if(im.dataset.u)URL.revokeObjectURL(im.dataset.u);im.src=u;im.dataset.u=u;$("carte-msg").textContent="";MODE="image";montreMode();
      try{cdlg.showModal()}catch(er){cdlg.setAttribute("open","")}}catch(er){$("inv-msg").textContent="La carte n'a pas pu être préparée. Réessayez."}
    lab.textContent=t0;b.disabled=false});
  const nomFichier=ext=>"Carte de Partisan "+(PGRA.nom()||"").replace(/[^\p{L}\p{N} _.-]+/gu,"").trim()+"."+ext;
  const telecharge=(url,nf)=>{const a=document.createElement("a");a.href=url;a.download=nf;document.body.appendChild(a);a.click();a.remove()};
  async function creeVideo(){const m=$("carte-msg"),v=$("carte-vid");if(VIDEO){MODE="video";montreMode();return}
    MODE="video";montreMode();v.removeAttribute("src");m.textContent="Création de la vidéo… 0 %";cdlg.classList.add("occupe");
    try{VIDEO=await fabriqueVideo(p=>{m.textContent=`Création de la vidéo… ${Math.round(p*100)} %`});const u=URL.createObjectURL(VIDEO.blob);v.src=u;v.play().catch(()=>{});m.textContent=""}
    catch(er){m.textContent="La vidéo n'a pas pu être créée sur cet appareil. L'image reste disponible.";MODE="image";montreMode()}
    cdlg.classList.remove("occupe")}
  cdlg.addEventListener("click",async e=>{if(cdlg.classList.contains("occupe")&&!e.target.closest("[data-ferme]"))return;
    if(e.target===cdlg||e.target.closest("[data-ferme]")){cdlg.close();return}
    const md=e.target.closest("[data-mode]");if(md){if(md.dataset.mode==="video")creeVideo();else{MODE="image";montreMode()}return}
    const fichier=()=>MODE==="video"&&VIDEO?{blob:VIDEO.blob,nf:nomFichier(VIDEO.ext),url:$("carte-vid").src}:{blob:CARTE,nf:nomFichier("png"),url:$("carte-img").src};
    if(e.target.closest("#carte-tel")){const f=fichier();if(f.blob)telecharge(f.url,f.nf);return}
    if(e.target.closest("#carte-part")){const f=fichier();if(!f.blob)return;const fl=new File([f.blob],f.nf,{type:f.blob.type});
      if(navigator.canShare&&navigator.canShare({files:[fl]})){try{await navigator.share({files:[fl],title:"Parti Glorieux Rocherériste",url:lienInv()})}catch(er){}}
      else{telecharge(f.url,f.nf);$("carte-msg").textContent="Le partage direct n'est pas disponible ici : le fichier a été téléchargé."}}});
  cdlg.addEventListener("close",()=>{const v=$("carte-vid");try{v.pause()}catch(e){}});

  /* ----- rattachement : de la France jusqu'à la Citée, en zoom ----- */
  const RC={i:0,n:0,minu:null,noms:[],lv:[]},LVK={nation:null,province:"province",terre:"terre",cite:"citee"};
  const ENVL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/></svg>';
  /* le zoom suit l'espace : chaque échelon est placé à sa vraie place dans le précédent, et la vue s'y enfonce */
  const boiteCite=sil=>{const e=[...sil.children].find(x=>x.tagName==="I"&&x.classList.contains("cite"));if(!e)return null;const st=e.style,v=[st.left,st.top,st.width,st.height].map(parseFloat);return v.every(x=>isFinite(x))&&v[2]>0&&v[3]>0?v:null};
  const NEST=(o,i)=>[o[0]+i[0]*o[2]/100,o[1]+i[1]*o[3]/100,i[2]*o[2]/100,i[3]*o[3]/100];
  function carte(o){const z=$("rat-carte");let h="";try{h=PGRC.panneaux(o)}catch(e){h=""}
    const d=document.createElement("div");d.innerHTML=h;
    const S=[...d.querySelectorAll(".cm-p")].map(p=>({lv:p.dataset.l||"",sil:p.querySelector(".cm-sil"),val:((p.querySelector(".val")||{}).textContent||"").trim()})).filter(x=>x.sil&&x.lv);
    clearTimeout(RC.minu);cancelAnimationFrame(RC.raf||0);RC.zoom=null;
    if(!S.length){z.innerHTML=`<div class="rc-cap" style="bottom:42%"><p class="rat-sous">Cette commune ne figure pas sur la Carte Partisane.</p></div>`;RC.n=0;rendChaine();return}
    RC.n=S.length;RC.lv=S.map(x=>x.lv);RC.noms=S.map(x=>x.lv==="nation"?"La France":x.val);
    const LAB={nation:"Nation",province:"Province",terre:"Terre",cite:"Citée"};
    const cap=`<div class="rc-cap"><div class="rc-eche">${S.map((x,k)=>`<button type="button" data-k="${k}">${LAB[x.lv]||x.lv}</button>`).join("")}</div></div>`;
    const cites=S.map((x,k)=>k===S.length-1&&x.lv==="cite"?[0,0,100,100]:boiteCite(x.sil));
    if(S.length>1&&cites.every(Boolean)){
      /* chaque échelon a sa place dans le premier (la France) ; la « caméra » calcule à chaque image sa taille réelle à l'écran : rendu net à toutes les échelles */
      const sils=S.map(x=>x.sil);const B=[[0,0,100,100]];
      for(let k=1;k<sils.length;k++){const A=cites[k-1],C=cites[k],w=A[2]*100/C[2],hh=A[3]*100/C[3];B.push(NEST(B[k-1],[A[0]-C[0]*w/100,A[1]-C[1]*hh/100,w,hh]))}
      z.innerHTML=`<div class="rc-vol"><div class="rc-scene on rc-zoom"><div class="rc-cam"></div></div></div>${cap}`;
      const cam=z.querySelector(".rc-cam");
      const RV=sils.map(x=>x.style.getPropertyValue("--r"));sils.forEach((x,k)=>{x.classList.add("rc-niv");x.dataset.k=k;cam.appendChild(x)});
      let G=null,cur=null;
      const geo=()=>{const r=sils[0];r.classList.add("rc-mesure");r.style.cssText=`--r:${RV[0]}`;const W=r.offsetWidth,H=r.offsetHeight,vw=cam.clientWidth,vh=cam.clientHeight;r.classList.remove("rc-mesure");return{W,H,vw,vh}};
      const pose=(s,c)=>{const g=G;sils.forEach((x,j)=>{const b=B[j],w=s*b[2]*g.W/100,h=s*b[3]*g.H/100,l=g.vw/2+s*(b[0]*g.W/100-c[0]),t=g.vh/2+s*(b[1]*g.H/100-c[1]);
        const trop=w>Math.max(9000,g.vw*7);x.style.cssText=`--r:${RV[j]};left:${l.toFixed(1)}px;top:${t.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px${trop?";visibility:hidden":""}`})};
      const cible=k=>{const b=B[k],bw=b[2]*G.W/100,bh=b[3]*G.H/100;return{s:k===0?1:Math.min(G.vw*.84/bw,G.vh*.84/bh),c:[(b[0]+b[2]/2)*G.W/100,(b[1]+b[3]/2)*G.H/100]}};
      const niveaux=k=>sils.forEach((x,j)=>{x.classList.toggle("niv-on",j===k);x.classList.toggle("niv-par",j===k-1);x.classList.toggle("niv-off",j!==k&&j!==k-1)});
      RC.zoom=(k,net)=>{if(!G)G=geo();const t=cible(k);if(!cur)cur={s:1,c:[G.W/2,G.H/2]};
        niveaux(k);cancelAnimationFrame(RC.raf||0);
        if(net||matchMedia("(prefers-reduced-motion: reduce)").matches){cur={s:t.s,c:t.c};pose(t.s,t.c);return}
        const s0=cur.s,c0=cur.c.slice(),s1=t.s,c1=t.c,u0=Math.log(s0),u1=Math.log(s1),D=Math.abs(u1-u0)>2.5?2300:1800,t0=performance.now();
        const pas=now=>{const x=Math.min(1,(now-t0)/D),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sc=Math.exp(u0+(u1-u0)*e);
          const w=Math.abs(s1-s0)<1e-6?e:(1/s0-1/sc)/(1/s0-1/s1),c=[c0[0]+(c1[0]-c0[0])*w,c0[1]+(c1[1]-c0[1])*w];
          cur={s:sc,c};pose(sc,c);if(x<1)RC.raf=requestAnimationFrame(pas)};
        RC.raf=requestAnimationFrame(pas)};
      addEventListener("resize",()=>{if(RC.zoom&&cam.isConnected){G=geo();RC.zoom(RC.i,true)}});
      rendChaine();requestAnimationFrame(()=>{G=geo();RC.zoom(0,true);aller(0)});return}
    /* sans emboîtement possible : l'ancienne présentation, centrée sur la commune */
    z.innerHTML=`<div class="rc-vol">${S.map((x,k)=>`<div class="rc-scene${k===S.length-1?" fin":""}" data-k="${k}">${x.sil.outerHTML}</div>`).join("")}</div>${cap}`;
    const centre=()=>z.querySelectorAll(".rc-scene").forEach(sc=>{const pt=sc.querySelector(".cm-pt"),sil=sc.querySelector(".cm-sil");if(pt&&sil&&sil.offsetWidth)sc.style.transformOrigin=`${sil.offsetLeft+parseFloat(pt.style.left)*sil.offsetWidth/100}px ${sil.offsetTop+parseFloat(pt.style.top)*sil.offsetHeight/100}px`});
    requestAnimationFrame(()=>requestAnimationFrame(centre));
    rendChaine();aller(0)}
  function rendChaine(){const u=$("rat-tit");if(!LX){u.innerHTML="";return}
    const L=RC.n?RC.lv:["province","terre","cite"].filter(l=>LX[LVK[l]]);
    u.innerHTML=L.map((lv,k)=>{const n=LVK[lv];
      if(!n)return`<li class="ch-n" data-k="${k}"><span class="ch-dot"></span><span class="ch-t"><span class="ch-lv">Nation</span><b>La France</b><small>Votre commune : <b>${esc(P.commune||"")}</b></small></span></li>`;
      const t=TIT.find(x=>x.niveau===n)||{},qui=t.moi?`${TITN[n]} : <b>vous-même</b>`:t.compte?`${TITN[n]} : <b>${esc(nomPr(t.nom,t.prenom))}</b>`:`${TITN[n]} : <i>échelon à pourvoir</i>`;
      return`<li class="ch-n" data-k="${k}" data-n="${n}"><span class="ch-dot"></span><span class="ch-t"><span class="ch-lv">${NIVN[n]}</span><b>${esc(LX.noms[n]||"")}</b><small>${qui}</small></span>${t.compte&&!t.moi?`<button type="button" class="ch-ecr" data-ecr="${n}" aria-label="Transmettre un message">${ENVL}<span>Écrire</span></button>`:""}</li>`}).join("")}
  function aller(k,manuel){const z=$("rat-carte");if(!RC.n)return;RC.i=k;
    if(RC.zoom)RC.zoom(k);else z.querySelectorAll(".rc-scene").forEach((s,j)=>{s.classList.toggle("on",j===k);s.classList.toggle("avant",j<k)});
    const dur=manuel?14000:(k===RC.n-1?5600:3600);
    z.querySelectorAll(".rc-eche button").forEach((b,j)=>{b.classList.remove("on");if(j===k){void b.offsetWidth;b.style.setProperty("--t",dur/1000+"s");b.classList.add("on")}});
    const ch=$("rat-tit");ch.style.setProperty("--p",RC.n>1?k/(RC.n-1):0);
    ch.querySelectorAll(".ch-n").forEach((r,j)=>{r.classList.toggle("on",j===k);r.classList.toggle("passe",j<k)});
    $("moi-rat").classList.toggle("pause",!!manuel);
    clearTimeout(RC.minu);RC.minu=setTimeout(suite,dur)}
  function suite(){if(!RC.n||$("moi-rat").hidden)return;if(document.visibilityState!=="visible"){RC.minu=setTimeout(suite,2000);return}aller((RC.i+1)%RC.n)}
  $("rat-carte").addEventListener("click",e=>{const b=e.target.closest(".rc-eche button");if(b)aller(+b.dataset.k,true)});
  /* la carte suit légèrement le pointeur */
  $("rat-carte").addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const v=$("rat-carte").querySelector(".rc-vol");if(!v)return;const r=$("rat-carte").getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;v.style.setProperty("--ry",(x*7).toFixed(2)+"deg");v.style.setProperty("--rx",(-y*6).toFixed(2)+"deg")});
  $("rat-carte").addEventListener("pointerleave",()=>{const v=$("rat-carte").querySelector(".rc-vol");if(v){v.style.setProperty("--ry","0deg");v.style.setProperty("--rx","0deg")}});
  $("rat-tit").addEventListener("click",e=>{const b=e.target.closest("[data-ecr]");if(b){ecrire(b.dataset.ecr);return}const r=e.target.closest(".ch-n");if(r&&RC.n)aller(+r.dataset.k,true)});
  $("rat-tit").addEventListener("pointerover",e=>{if(e.pointerType==="touch")return;const r=e.target.closest&&e.target.closest(".ch-n");if(r&&RC.n&&!r.classList.contains("on"))aller(+r.dataset.k,true)});
  function rendRat(choix){montre("moi-rat");const o=P&&P.commune_info&&P.commune_info.n?P.commune_info:null;LX=o?lieux(o):null;
    $("rat-com").textContent=o?(P.commune||o.n):"Votre commune";
    $("rat-sous").textContent=o?[o.cp,o.d?"Département "+o.d:""].filter(Boolean).join(" · "):"Indiquez votre commune : votre Province, votre Terre et votre Citée s'afficheront.";
    const bc=$("rat-chg");bc.hidden=!o;bc.textContent=choix?"Annuler":"Changer de commune";bc.dataset.c=choix?"1":"";$("rat-choix").hidden=!!o&&!choix;
    if(o&&!choix)carte(o);else{clearTimeout(RC.minu);RC.n=0;$("rat-tit").innerHTML="";if(!o)$("rat-carte").innerHTML=""}}
  /* fenêtre pour transmettre un message à un titulaire */
  const dlg=$("rat-dlg"),dlf=$("rat-dlg-f");
  function ecrire(n){const t=TIT.find(x=>x.niveau===n);if(!t)return;dlf.dataset.n=n;dlf.reset();dlf.querySelector(".mx-msg").textContent="";
    $("rat-dlg-t").textContent=(t.titre||TITN[n]+" de la "+(LX&&LX.noms[n]||NIVN[n]))+" · "+nomPr(t.nom,t.prenom);
    try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}setTimeout(()=>dlf.o.focus(),60)}
  dlf.addEventListener("click",e=>{if(e.target.closest("[data-ferme]"))dlg.close()});
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  dlf.addEventListener("submit",async e=>{e.preventDefault();const m=dlf.querySelector(".mx-msg"),b=dlf.querySelector("button[type=submit]");
    const o=dlf.o.value.trim(),c=dlf.c.value.trim();if(!o||!c){m.textContent="Merci d'indiquer l'objet et le message.";return}
    b.disabled=true;m.textContent="Transmission…";
    try{await R("ecrire_titulaire",{p_niveau:dlf.dataset.n,p_objet:o,p_contenu:c});dlf.reset();m.textContent="Votre message a été transmis.";setTimeout(()=>{if(dlg.open)dlg.close()},1400)}catch(er){m.textContent=msgErr(er)}b.disabled=false});
  $("rat-chg").addEventListener("click",e=>{if(e.currentTarget.dataset.c==="1"){LS=[];desS();rendRat();return}rendRat(true);$("rat-q").value="";$("rat-msg").textContent="";$("rat-q").focus()});
  /* choix de la commune */
  const q=$("rat-q"),sg=$("rat-sug");let LS=[],sel=-1;
  const desS=()=>{sg.innerHTML=LS.map((o,j)=>`<li role="option" data-i="${j}"${j===sel?' class="on" aria-selected="true"':""}>${esc(o.n)}<span>${esc(o.cp)} · ${esc(o.d)}</span></li>`).join("");q.setAttribute("aria-expanded",String(!!LS.length))};
  async function cherche(){if(!PGRC.D){try{await PGRC.prend()}catch(e){}}const D=PGRC.D;if(!D){$("rat-msg").textContent="La liste des communes n'a pas pu être chargée.";return}
    const v=PGRC.nrm(q.value);sel=-1;if(v.length<2){LS=[];desS();return}
    let r;if(/^[0-9 ]+$/.test(v))r=PGRC.parCP(v.replace(/ /g,""));
    else{const a=[],b=[];for(const o of D){if(o.k.startsWith(v))a.push(o);else if(o.k.includes(" "+v)||o.k.includes(v))b.push(o)}a.sort((m,n)=>m.k.length-n.k.length||m.k.localeCompare(n.k));r=a.concat(b)}
    LS=r.slice(0,8);desS()}
  async function choisit(o){if(!o)return;LS=[];desS();q.value=o.n;const m=$("rat-msg"),lx=lieux(o);
    if(!lx){m.textContent="Cette commune ne figure pas sur la Carte Partisane.";return}
    m.textContent="Enregistrement…";
    try{P=await R("profil_regle",{p_commune:o.n,p_info:{n:o.n,cp:o.cp,d:o.d,p:o.p,c:o.c,x:o.x,y:o.y,X:o.X,Y:o.Y},p_province:lx.province,p_terre:lx.terre,p_citee:lx.citee,p_fiche_publique:null});
      m.textContent="";await chargeTit();rendRat();chargeFil();chargeEch()}catch(e){m.textContent=msgErr(e)}}
  q.addEventListener("focus",()=>{if(!PGRC.D)PGRC.prend()});
  q.addEventListener("input",cherche);
  q.addEventListener("keydown",e=>{if(!LS.length)return;if(e.key==="ArrowDown"){sel=(sel+1)%LS.length;desS();e.preventDefault()}else if(e.key==="ArrowUp"){sel=(sel-1+LS.length)%LS.length;desS();e.preventDefault()}else if(e.key==="Enter"){choisit(LS[sel<0?0:sel]);e.preventDefault()}else if(e.key==="Escape"){LS=[];desS()}});
  sg.addEventListener("pointerdown",e=>{const li=e.target.closest("li");if(li){e.preventDefault();choisit(LS[+li.dataset.i])}});
  document.addEventListener("click",e=>{if(!e.target.closest(".rat-rech")&&LS.length){LS=[];desS()}});

  /* ----- vie du territoire : la cascade des directives ----- */
  let FILF="tout";
  async function chargeFil(){if(!LX){cache("moi-fil");FIL=[];return}montre("moi-fil");
    try{FIL=await R("fil_territoire")||[]}catch(e){FIL=[]}rendFil();rendEch()}
  function rendFil(flash){const lv=ORDRE.filter(k=>LX&&LX[k]);if(!lv.length)return;const auj=new Date().toISOString().slice(0,10),c=$("fil-c");
    $("fil-filtres").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.f===FILF));
    const etat=a=>a.genre==="demande"?"dem":a.le&&a.le>=auj?"avenir":"passe";
    const ok=a=>FILF==="tout"||FILF===etat(a);
    const ordre=a=>({dem:0,avenir:1,passe:2})[etat(a)];
    c.style.setProperty("--n",lv.length);
    const vide={province:"Les directives et les actions de votre Province s'afficheront ici.",terre:"Les directives et les actions de votre Terre s'afficheront ici.",citee:"Les actions et les demandes de votre Citée s'afficheront ici."};
    let i=0;
    c.innerHTML=`<svg class="cas-liens" aria-hidden="true"><defs><linearGradient id="casDeg" x1="0" x2="1"><stop offset="0" stop-color="#b8913c"/><stop offset="1" stop-color="#e8cf87"/></linearGradient></defs></svg>`+lv.map(k=>{const t=TIT.find(x=>x.niveau===k)||{};
      const I=FIL.filter(a=>a.niveau===k&&ok(a)).sort((a,b)=>ordre(a)-ordre(b)||(etat(a)==="avenir"?(a.le<b.le?-1:1):((b.le||b.publie_le)>(a.le||a.publie_le)?1:-1)));
      const qui=t.compte?`${TITN[k]} : <b>${esc(t.moi?"vous-même":nomPr(t.nom,t.prenom))}</b>`:`${TITN[k]} : échelon à pourvoir`;
      return`<div class="cas-col" data-k="${k}"><div class="cas-h"><span class="ft-n">${NIVN[k]}</span><b>${esc(LX.noms[k]||"")}</b><small>${qui}</small></div>${I.length?I.map(a=>{const e=etat(a);return`<article class="cas-c ${e}" id="fil-${a.id}" data-id="${a.id}" style="--i:${i++}"><span class="cas-tag">${e==="dem"?"Demande":e==="avenir"?"À venir":"Action passée"}${a.le?" · "+esc(jour(a.le)):""}</span><b class="fil-ti">${esc(a.titre)}</b>${a.contenu?`<p>${esc(a.contenu)}</p>`:""}${a.suit&&a.suit_titre?`<button type="button" class="fil-suit" data-s="${a.suit}">Suite de « ${esc(a.suit_titre)} »</button>`:""}</article>`}).join(""):`<div class="cas-vide">${FILF==="tout"?vide[k]:"Rien dans cette catégorie."}</div>`}</div>`}).join("");
    requestAnimationFrame(liens);
    if(flash){const x=document.getElementById("fil-"+flash);if(x){x.scrollIntoView({behavior:"smooth",block:"center"});x.classList.remove("eclat");void x.offsetWidth;x.classList.add("eclat")}}}
  /* les fils d'or : chaque action reliée à la directive qu'elle suit */
  function liens(){const c=$("fil-c"),svg=c.querySelector(".cas-liens");if(!svg)return;svg.querySelectorAll("path").forEach(p=>p.remove());
    if(getComputedStyle(svg).display==="none")return;const R0=c.getBoundingClientRect();
    c.querySelectorAll(".cas-c").forEach(el=>{const a=FIL.find(x=>x.id===el.dataset.id);if(!a||!a.suit)return;const pe=document.getElementById("fil-"+a.suit);if(!pe)return;
      const r1=pe.getBoundingClientRect(),r2=el.getBoundingClientRect();if(r1.left>=r2.left)return;
      const x1=r1.right-R0.left,y1=r1.top+r1.height/2-R0.top,x2=r2.left-R0.left,y2=r2.top+Math.min(28,r2.height/2)-R0.top,dx=(x2-x1)*.55;
      const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",`M${x1} ${y1} C${x1+dx} ${y1},${x2-dx} ${y2},${x2} ${y2}`);p.dataset.de=a.suit;p.dataset.a=a.id;svg.appendChild(p);
      const l=Math.ceil(p.getTotalLength());p.style.setProperty("--l",l)})}
  let lienMinu;window.addEventListener("resize",()=>{clearTimeout(lienMinu);lienMinu=setTimeout(()=>{if(!$("moi-fil").hidden)liens()},150)});
  const chaine=id=>{const S=new Set([id]);let x=FIL.find(a=>a.id===id);while(x&&x.suit&&!S.has(x.suit)){S.add(x.suit);x=FIL.find(a=>a.id===x.suit)}
    let ajout=true;while(ajout){ajout=false;FIL.forEach(a=>{if(a.suit&&S.has(a.suit)&&!S.has(a.id)){S.add(a.id);ajout=true}})}return S};
  $("fil-c").addEventListener("pointerover",e=>{const el=e.target.closest(".cas-c"),c=$("fil-c");if(!el){c.classList.remove("focus");return}
    const a=FIL.find(x=>x.id===el.dataset.id);if(!a)return;const S=chaine(a.id);if(S.size<2){c.classList.remove("focus");return}
    c.classList.add("focus");c.querySelectorAll(".cas-c").forEach(x=>x.classList.toggle("lie",S.has(x.dataset.id)));c.querySelectorAll(".cas-liens path").forEach(p=>p.classList.toggle("lie",S.has(p.dataset.a)&&S.has(p.dataset.de)))});
  $("fil-c").addEventListener("pointerleave",()=>$("fil-c").classList.remove("focus"));
  $("fil-c").addEventListener("click",e=>{const b=e.target.closest(".fil-suit");if(!b)return;if(FILF!=="tout"){FILF="tout";rendFil(b.dataset.s)}else{const x=document.getElementById("fil-"+b.dataset.s);if(x){x.scrollIntoView({behavior:"smooth",block:"center"});x.classList.remove("eclat");void x.offsetWidth;x.classList.add("eclat")}}});
  $("fil-filtres").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;FILF=b.dataset.f;rendFil()});

  /* ----- espace de l'échelon (Vergobretus, Bretus, Accordeur) ----- */
  async function chargeEch(){try{MESTIT=await PGRA.rest("/rest/v1/titulaires?select=niveau,lieu,titre&membre=eq."+PGRA.uid())||[]}catch(e){MESTIT=[]}
    if(!MESTIT.length){cache("moi-ech");return}montre("moi-ech");
    try{const[a,r]=await Promise.all([PGRA.rest("/rest/v1/actions_territoire?select=id,niveau,lieu,genre,titre,le,publie_le&publie_par=eq."+PGRA.uid()+"&retire_le=is.null&order=publie_le.desc&limit=100"),R("messages_recus_titulaire")]);MESACT=a||[];RECUS=r||[]}catch(e){}
    rendEch()}
  function rendEch(){if(!MESTIT.length)return;
    $("ecl-t").textContent=MESTIT.length===1?(MESTIT[0].titre||TITN[MESTIT[0].niveau]):"Mes Échelons";
    $("ecl-c").innerHTML=MESTIT.map(t=>{const k=t.niveau,up=FIL.filter(a=>RANG[a.niveau]>RANG[k]),mine=MESACT.filter(a=>a.niveau===k&&a.lieu===t.lieu),recus=RECUS.filter(m=>m.niveau===k&&m.lieu===t.lieu),nl=recus.filter(m=>!m.lu_le).length;
      const nom=t.titre||(TITN[k]+(LX&&LX[k]===t.lieu?" de la "+LX.noms[k]:""));
      return`<div class="ecl-b">${MESTIT.length>1?`<h4>${esc(nom)}</h4>`:""}
        <form class="ecl-f" data-n="${k}" data-l="${esc(t.lieu)}"><h4>Publier pour mon territoire</h4>
          <div class="ecl-seg" role="radiogroup"><label><input type="radio" name="g" value="demande" checked><span>Demande aux membres actifs</span></label><label><input type="radio" name="g" value="action"><span>Action</span></label></div>
          <label>Titre<input name="t" maxlength="200" required></label><label>Date<input type="date" name="d"></label><label>Précisions<textarea name="c" rows="3" maxlength="8000"></textarea></label>
          ${up.length?`<label>Suite de la directive<select name="s"><option value="">Aucune</option>${up.map(a=>`<option value="${a.id}">${esc(NIVN[a.niveau])} · ${esc(a.titre)}</option>`).join("")}</select></label>`:""}
          <button class="mx-b" type="submit">Publier</button><p class="mx-msg" role="status"></p></form>
        <div class="ecl-l"><div class="ecl-r"><h4 class="ecl-h">Messages reçus${nl?`<i class="ft-b">${nl}</i>`:""}</h4>${recus.length?`<ul>${recus.map(m=>`<li><details data-id="${m.id}"${m.lu_le?"":' class="nl"'}><summary><b>${esc(m.objet)}</b><small>${esc(nomPr(m.nom,m.prenom))}${m.commune?" · "+esc(m.commune):""}</small><time>${esc(heure(m.cree_le))}</time></summary><p>${esc(m.contenu)}</p></details></li>`).join("")}</ul>`:`<div class="mx-vide">Aucun message reçu.</div>`}</div>
          <div><h4>Mes publications</h4>${mine.length?`<ul>${mine.map(a=>`<li class="ecl-p"><span>${esc(a.titre)}</span><small>${a.genre==="demande"?"Demande":"Action"}${a.le?" · "+esc(jour(a.le)):""}</small><button type="button" class="ecl-x" data-ret="${a.id}">Retirer</button></li>`).join("")}</ul>`:`<div class="mx-vide">Rien de publié pour le moment.</div>`}</div></div></div>`}).join("")}
  $("ecl-c").addEventListener("submit",async e=>{const f=e.target.closest(".ecl-f");if(!f)return;e.preventDefault();const m=f.querySelector(".mx-msg"),b=f.querySelector("button[type=submit]");
    const t=f.t.value.trim();if(!t){m.textContent="Merci d'indiquer un titre.";return}
    b.disabled=true;m.textContent="Publication…";
    try{await R("publier_action",{p_niveau:f.dataset.n,p_lieu:f.dataset.l,p_genre:f.querySelector("input[name=g]:checked").value,p_titre:t,p_contenu:f.c.value.trim()||null,p_le:f.d.value||null,p_suit:f.s&&f.s.value?f.s.value:null});
      m.textContent="";await chargeEch();await chargeFil()}catch(er){m.textContent=msgErr(er);b.disabled=false}});
  $("ecl-c").addEventListener("click",async e=>{const b=e.target.closest("[data-ret]");if(!b)return;
    if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer";return}
    b.disabled=true;try{await R("retirer_action",{p_id:b.dataset.ret});await chargeEch();await chargeFil()}catch(er){b.disabled=false;b.textContent="Réessayer"}});
  $("ecl-c").addEventListener("toggle",e=>{const d=e.target;if(!d.matches||!d.matches("details.nl")||!d.open)return;d.classList.remove("nl");const x=RECUS.find(m=>m.id===d.dataset.id);if(x)x.lu_le=new Date().toISOString();R("message_titulaire_lu",{p_id:d.dataset.id}).catch(()=>{});
    document.querySelectorAll("#ecl-c .ecl-b").forEach((bl,i)=>{const t=MESTIT[i];if(!t)return;const nl=RECUS.filter(m=>m.niveau===t.niveau&&m.lieu===t.lieu&&!m.lu_le).length,h=bl.querySelector(".ecl-h");if(h)h.innerHTML="Messages reçus"+(nl?`<i class="ft-b">${nl}</i>`:"")})},true);

  /* ----- Ma Correspondance ----- */
  const COR={gens:[],convs:[],cur:null,resp:null};
  const ENV_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l.1 6.5L15 12 3.5 13.9z"/></svg>';
  const av=g=>`<span class="cor-av${g?" gr":""}"><img src="img/logo-beige.webp" alt=""></span>`;
  const pane=$("cor-f"),grille=pane.parentElement;
  async function chargeCor(){montre("moi-cor");$("cor-code").textContent=P.code;
    await listeCor();chargeResp();if(COR.cur)chargeMsgs(false);else if(!pane.querySelector(".cor-nf"))vide(true)}
  async function listeCor(){try{const[g,c]=await Promise.all([R("mes_correspondants"),R("mes_conversations")]);COR.gens=g||[];COR.convs=c||[]}catch(e){}rendListe()}
  async function chargeResp(){if(COR.resp)return;COR.resp=[];if(PGRA.niveau()!=="aal2")return;
    try{const r=await PGRA.rest("/rest/v1/acces_espaces?select=espace&responsable=is.true&membre=eq."+PGRA.uid())||[];COR.resp=r.map(x=>x.espace).filter(e=>NOMS_E[e])}catch(e){}
    $("cor-ntrav").hidden=!COR.resp.length}
  $("cor-copie").addEventListener("click",async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(P.code);b.textContent="Copié"}catch(er){const r=document.createRange();r.selectNodeContents($("cor-code"));const s=getSelection();s.removeAllRanges();s.addRange(r)}setTimeout(()=>b.textContent="Copier",2200)});
  const privee=id=>COR.convs.find(c=>c.genre==="prive"&&c.membres&&c.membres[0]&&c.membres[0].id===id);
  function rendListe(){const G=COR.gens,rec=G.filter(g=>g.sens==="recue"),env=G.filter(g=>g.sens==="envoyee"),acc=G.filter(g=>g.statut==="accepte"),grp=COR.convs.filter(c=>c.genre!=="prive");
    const nl=c=>c&&+c.non_lus?`<span class="cor-nl">${+c.non_lus}</span>`:"";
    let h="";
    if(rec.length)h+=rec.map(g=>`<div class="cor-dem"><span><b>${esc(nomPr(g.nom,g.prenom))}</b> souhaite correspondre avec vous.</span><div><button type="button" class="mx-b pt" data-acc="${g.autre}">Accepter</button><button type="button" class="mx-b pt cl" data-ref="${g.autre}">Refuser</button></div></div>`).join("");
    if(env.length)h+=`<p class="cor-att">En attente de réponse : ${env.map(g=>esc(nomPr(g.nom,g.prenom))).join(", ")}</p>`;
    h+=`<div><h4>Correspondants</h4>${acc.length?`<ul>${acc.map(g=>{const c=privee(g.autre);return`<li><button type="button" class="cor-it${c&&c.id===COR.cur?" on":""}" data-p="${g.autre}">${av(false)}<span>${esc(nomPr(g.nom,g.prenom))}</span><small>${c&&c.dernier?esc(c.dernier.slice(0,70)):"Écrire un message"}</small>${nl(c)}</button></li>`}).join("")}</ul>`:`<p class="cor-att">Donnez votre code à un Partisan, ou saisissez le sien ci-dessus.</p>`}</div>`;
    h+=`<div><h4>Cercles et groupes de travail</h4>${grp.length?`<ul>${grp.map(c=>`<li><button type="button" class="cor-it${c.id===COR.cur?" on":""}" data-c="${c.id}">${av(c.genre==="travail")}<span>${esc(c.titre||"")}</span><small>${c.genre==="travail"?"Groupe de travail · "+esc(NOMS_E[c.espace]||""):"Cercle · "+((c.membres||[]).length+1)+" membres"}</small>${nl(c)}</button></li>`).join("")}</ul>`:`<p class="cor-att">Aucun pour le moment.</p>`}</div>`;
    $("cor-liste").innerHTML=h}
  const vide=calme=>{COR.cur=null;grille.classList.remove("ouvert");pane.innerHTML=`<div class="mx-vide cor-vide">Choisissez un correspondant, un cercle ou un groupe de travail.<br>Vos échanges s'afficheront ici.</div>`;if(!calme)rendListe()};
  $("cor-liste").addEventListener("click",async e=>{const a=e.target.closest("[data-acc],[data-ref]");
    if(a){a.disabled=true;try{await R("correspondant_repond",{p_de:a.dataset.acc||a.dataset.ref,p_accepte:!!a.dataset.acc})}catch(er){}await listeCor();return}
    const p=e.target.closest("[data-p]");if(p){const c=privee(p.dataset.p);if(c){ouvre(c.id);return}
      try{const id=await R("conversation_ouvre",{p_genre:"prive",p_titre:null,p_espace:null,p_membres:[p.dataset.p]});await listeCor();ouvre(id)}catch(er){$("cor-msg").textContent=msgErr(er)}return}
    const c=e.target.closest("[data-c]");if(c)ouvre(c.dataset.c)});
  $("cor-aj").addEventListener("submit",async e=>{e.preventDefault();const m=$("cor-msg"),v=$("cor-c").value.trim().toUpperCase();if(!/^[A-Z2-9]{8}$/.test(v)){m.textContent="Un code compte huit caractères.";return}
    m.textContent="Envoi…";try{const r=await R("correspondant_ajoute",{p_code:v});$("cor-c").value="";m.textContent=r==="accepte"?"Vous êtes désormais correspondants.":"Demande envoyée : elle attend son accord.";await listeCor()}catch(er){m.textContent=msgErr(er)}});
  function ouvre(id){COR.cur=id;grille.classList.add("ouvert");chargeMsgs(true);rendListe()}
  function entete(c){if(!c)return"";const prive=c.genre==="prive",autres=(c.membres||[]).map(x=>nomPr(x.nom,x.prenom));
    const titre=prive?(autres[0]||"Correspondant"):c.titre;
    const sous=prive?"Échange privé":(c.genre==="travail"?"Groupe de travail · "+(NOMS_E[c.espace]||""):"Cercle")+(autres.length?" · avec "+autres.join(", "):"");
    const act=prive?`<button type="button" class="mx-lien" data-quit-p="${c.membres&&c.membres[0]?c.membres[0].id:""}">Ne plus correspondre</button>`:(c.createur?`<button type="button" class="mx-lien" data-ajm>Ajouter des membres</button>`:`<button type="button" class="mx-lien" data-quit>Quitter</button>`);
    return`<div class="cor-fh"><div><button type="button" class="mx-b pt cl cor-ret" data-retour aria-label="Retour">‹</button>${av(!prive&&c.genre==="travail")}<div><b>${esc(titre||"")}</b><small>${esc(sous)}</small></div></div><div class="cor-fa">${act}</div></div>`}
  async function chargeMsgs(neuf){const id=COR.cur;if(!id)return;let M;
    try{M=await R("conversation_messages",{p_conv:id,p_avant:null,p_nb:100})||[]}catch(e){if(neuf)pane.innerHTML=`<div class="mx-vide cor-vide">${esc(msgErr(e))}</div>`;return}
    if(id!==COR.cur)return;let c=COR.convs.find(x=>x.id===id);if(!c){await listeCor();c=COR.convs.find(x=>x.id===id)}
    const L=M.slice().reverse(),ol=pane.querySelector(".cor-msgs"),bas=!ol||ol.scrollHeight-ol.scrollTop-ol.clientHeight<40;
    const li=m=>`<li class="cor-m${m.moi?" mien":""}"><div class="cor-b">${m.moi||(c&&c.genre==="prive")?"":`<b>${esc(nomPr(m.nom,m.prenom))}</b>`}<p>${m.retire?"<i>Message retiré</i>":esc(m.contenu||"")}</p><div class="cor-pied"><time>${esc(heure(m.cree_le))}</time>${m.retire?"":m.moi?`<button type="button" class="cor-x" data-rm="${m.id}">Retirer</button>`:`<button type="button" class="cor-x" data-sig="${m.id}">Signaler</button>`}</div></div></li>`;
    const msgs=L.length?L.map(li).join(""):`<li class="mx-vide">Aucun message pour le moment. Écrivez le premier.</li>`;
    if(neuf||!ol){const br=pane.querySelector(".cor-env textarea");pane.innerHTML=entete(c)+`<ol class="cor-msgs">${msgs}</ol><form class="cor-env"><textarea name="t" rows="1" maxlength="4000" placeholder="Votre message…" required></textarea><button class="mx-b cor-env-b" type="submit" aria-label="Envoyer">${ENV_SVG}</button><p class="mx-msg" role="status"></p></form>`;
      if(br&&!neuf)pane.querySelector(".cor-env textarea").value=br.value}
    else ol.innerHTML=msgs;
    const o2=pane.querySelector(".cor-msgs");if(neuf||bas)o2.scrollTop=o2.scrollHeight;
    if(c&&+c.non_lus){c.non_lus=0;rendListe()}}
  pane.addEventListener("input",e=>{const t=e.target.closest(".cor-env textarea");if(t){t.style.height="auto";t.style.height=Math.min(180,t.scrollHeight)+"px"}});
  pane.addEventListener("submit",async e=>{const f=e.target.closest(".cor-env, .cor-nf");if(!f)return;e.preventDefault();
    if(f.classList.contains("cor-env")){const t=f.t.value.trim(),b=f.querySelector("button[type=submit]"),m=f.querySelector(".mx-msg");if(!t)return;b.disabled=true;
      try{await R("message_envoie",{p_conv:COR.cur,p_contenu:t});f.t.value="";f.t.style.height="";m.textContent="";await chargeMsgs(false);listeCor()}catch(er){m.textContent=msgErr(er)}b.disabled=false;const ta=pane.querySelector(".cor-env textarea");if(ta)ta.focus();return}
    const m=f.querySelector(".mx-msg"),ids=[...f.querySelectorAll("input[type=checkbox]:checked")].map(x=>x.value),b=f.querySelector("button[type=submit]");
    if(f.dataset.ajout){if(!ids.length){m.textContent="Cochez au moins un membre.";return}b.disabled=true;try{await R("conversation_ajoute",{p_conv:COR.cur,p_membres:ids});await listeCor();ouvre(COR.cur)}catch(er){m.textContent=msgErr(er);b.disabled=false}return}
    const titre=f.t.value.trim();if(!titre){m.textContent="Merci de donner un nom.";return}if(!ids.length){m.textContent="Cochez au moins un membre.";return}
    b.disabled=true;m.textContent="Création…";
    try{const id=await R("conversation_ouvre",{p_genre:f.dataset.g,p_titre:titre,p_espace:f.dataset.g==="travail"?f.e.value:null,p_membres:ids});await listeCor();ouvre(id)}catch(er){m.textContent=msgErr(er);b.disabled=false}});
  pane.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.matches(".cor-env textarea")&&!TACTILE){e.preventDefault();e.target.form.requestSubmit()}});
  pane.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-retour")){vide();return}
    if(b.dataset.rm||b.dataset.sig){if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent=b.dataset.rm?"Confirmer le retrait":"Confirmer le signalement";return}
      b.disabled=true;try{if(b.dataset.rm){await R("message_retire",{p_id:b.dataset.rm});chargeMsgs(false)}else{await R("message_signale",{p_message:b.dataset.sig,p_motif:null});b.textContent="Signalé"}}catch(er){b.textContent="Réessayer";b.disabled=false}return}
    if(b.hasAttribute("data-quit")||b.dataset.quitP!==undefined){if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer";return}
      b.disabled=true;try{if(b.dataset.quitP!==undefined)await R("correspondant_retire",{p_autre:b.dataset.quitP});else await R("conversation_retire_membre",{p_conv:COR.cur,p_membre:PGRA.uid()});vide();await listeCor()}catch(er){b.disabled=false;b.textContent="Réessayer"}return}
    if(b.hasAttribute("data-ajm")){const c=COR.convs.find(x=>x.id===COR.cur);if(!c)return;const deja=new Set((c.membres||[]).map(x=>x.id));let L=[];
      if(c.genre==="cercle")L=COR.gens.filter(g=>g.statut==="accepte"&&!deja.has(g.autre)).map(g=>({id:g.autre,n:nomPr(g.nom,g.prenom)}));
      else{try{L=(await R("membres_pour_groupe",{e:c.espace})||[]).filter(x=>!deja.has(x.membre)).map(x=>({id:x.membre,n:nomPr(x.nom,x.prenom)+(x.fonction?" · "+x.fonction:"")}))}catch(er){L=[]}}
      pane.innerHTML=`<form class="cor-nf" data-ajout="1"><h4>Ajouter des membres · ${esc(c.titre||"")}</h4>${L.length?`<fieldset><legend>Membres</legend>${L.map(x=>`<label class="cor-ck"><input type="checkbox" value="${x.id}"> ${esc(x.n)}</label>`).join("")}</fieldset>`:`<p class="cor-att">Personne d'autre à ajouter.</p>`}<div class="rn-fa">${L.length?`<button class="mx-b" type="submit">Ajouter</button>`:""}<button type="button" class="mx-b cl" data-retour-c>Annuler</button></div><p class="mx-msg" role="status"></p></form>`;return}
    if(b.hasAttribute("data-retour-c")){if(COR.cur)ouvre(COR.cur);else vide()}});
  pane.addEventListener("change",async e=>{const s=e.target.closest(".cor-nf select[name=e]");if(!s)return;const fs=pane.querySelector(".cor-nf fieldset");fs.innerHTML=`<legend>Membres de l'institution</legend><p class="cor-att">Chargement…</p>`;
    let L=[];try{L=await R("membres_pour_groupe",{e:s.value})||[]}catch(er){L=[]}
    fs.innerHTML=`<legend>Membres de l'institution</legend>`+(L.length?L.map(x=>`<label class="cor-ck"><input type="checkbox" value="${x.membre}"> ${esc(nomPr(x.nom,x.prenom))}${x.fonction?" · "+esc(x.fonction):""}</label>`).join(""):`<p class="cor-att">Aucun autre membre dans cette institution.</p>`)});
  $("cor-ncercle").addEventListener("click",()=>{COR.cur=null;rendListe();grille.classList.add("ouvert");const acc=COR.gens.filter(g=>g.statut==="accepte");
    pane.innerHTML=`<form class="cor-nf" data-g="cercle"><h4>Nouveau cercle</h4><label>Nom du cercle<input name="t" maxlength="120" required></label>${acc.length?`<fieldset><legend>Correspondants</legend>${acc.map(g=>`<label class="cor-ck"><input type="checkbox" value="${g.autre}"> ${esc(nomPr(g.nom,g.prenom))}</label>`).join("")}</fieldset>`:`<p class="cor-att">Ajoutez d'abord des correspondants : un cercle réunit vos correspondants.</p>`}<div class="rn-fa"><button class="mx-b" type="submit"${acc.length?"":" disabled"}>Créer le cercle</button><button type="button" class="mx-b cl" data-retour>Annuler</button></div><p class="mx-msg" role="status"></p></form>`;pane.querySelector("[name=t]").focus()});
  $("cor-ntrav").addEventListener("click",()=>{if(!COR.resp||!COR.resp.length)return;COR.cur=null;rendListe();grille.classList.add("ouvert");
    pane.innerHTML=`<form class="cor-nf" data-g="travail"><h4>Nouveau groupe de travail</h4><label>Institution<select name="e">${COR.resp.map(e=>`<option value="${e}">${esc(NOMS_E[e])}</option>`).join("")}</select></label><label>Titre du groupe<input name="t" maxlength="120" required></label><fieldset><legend>Membres de l'institution</legend></fieldset><div class="rn-fa"><button class="mx-b" type="submit">Créer le groupe</button><button type="button" class="mx-b cl" data-retour>Annuler</button></div><p class="mx-msg" role="status"></p></form>`;
    pane.querySelector("select[name=e]").dispatchEvent(new Event("change",{bubbles:true}))});
  /* nouvelles du fil : toutes les 15 s quand la correspondance est à l'écran */
  let tic=0;setInterval(()=>{if(!P||document.visibilityState!=="visible"||$("moi-cor").hidden||!$("moi-cor").offsetParent)return;tic++;if(COR.cur&&!pane.querySelector(".cor-nf"))chargeMsgs(false);if(tic%4===0)listeCor()},15000);

  return{rend}
})();

/* ---------- Mon Espace : Mes Colonnes (les trois applications publiées dans /colonnes/) ---------- */
var COL=(()=>{
  const z=$("moi-col"),c=$("col-c"),m=$("col-msg"),LIRE="/rest/v1/colonnes?select=id,appli,faite_le,contenu&order=faite_le.desc",NB=8;
  const APPLI={politique:["Colonne Politique","/colonnes/politique/"],presidentielle2027:["Colonnes · Présidentielle 2027","/colonnes/presidentielle-2027/"],pgr:["Colonnes au PGR","/colonnes/pgr/"]};
  let L=null,conf=null,tout=false,occupe=false,vue=false,attend=false,lu=0,tour=0;
  const de=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:null;
  const jour=d=>{const x=new Date(d);return isNaN(x)?"":x.toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}).replace(/^1 /,"1er ")};
  const heure=d=>{const x=new Date(d);return x.getHours()+"\u00a0h\u00a0"+String(x.getMinutes()).padStart(2,"0")};
  const bouton=(k,t)=>`<button type="button" class="btn" data-col="${k}">${t}</button>`,lien=(k,t,a)=>`<button type="button" class="co-lien" data-col="${k}"${a?` aria-label="${a}"`:""}>${t}</button>`;
  const etat=(t,b)=>{L=null;conf=null;c.innerHTML=`<div class="col-etat"><p>${t}</p>${b||""}</div>`};
  const dit=(t,f)=>{m.textContent=t||"";if(t&&f)m.focus({preventScroll:true})};
  const question=(t,oui)=>`<div class="col-q" role="group" aria-label="${t}"><p>${t}</p>${bouton("oui",oui)}${lien("non","Annuler")}</div>`;
  function ligne(x){const a=de(APPLI,x.appli),j=jour(x.faite_le),n=a?a[0]:"Colonne";
    const q=j+(L.some(y=>y!==x&&y.appli===x.appli&&jour(y.faite_le)===j)?" à "+heure(x.faite_le):""),nom=esc(n+", "+q);
    return`<li data-id="${esc(x.id)}"><span class="col-n">${esc(n)}<time datetime="${esc(x.faite_le)}">${esc(q)}</time></span>${conf===x.id?question("Effacer cette colonne de votre compte&nbsp;?","Effacer"):`<span class="col-ac">${a?`<a class="btn" href="${a[1]}?colonne=${encodeURIComponent(x.id)}" aria-label="Revoir : ${nom}">Revoir</a>`:""}${lien("efface","Effacer","Effacer : "+nom)}</span>`}</li>`}
  function dessine(){
    if(!L.length){c.innerHTML=`<div class="col-etat"><p>Aucune colonne pour le moment. Élevez la vôtre, puis gardez-la dans votre compte si vous le souhaitez.</p><ul class="col-trois">${Object.values(APPLI).map(a=>`<li><a class="btn" href="${a[1]}">${esc(a[0])}</a></li>`).join("")}</ul></div>`;return}
    const V=tout||L.length<=NB+1?L:L.slice(0,NB),r=L.length-V.length;
    c.innerHTML=`<ul class="col-l">${V.map(ligne).join("")}</ul>${r?lien("suite",`Voir les ${r} autres colonnes`):""}<div class="col-bas"><a href="/colonnes/">Élever une autre colonne</a>${L.length>1?lien("tout","Tout effacer"):""}</div>${conf==="*"?question(`Effacer vos ${L.length} colonnes de votre compte&nbsp;?`,"Tout effacer"):""}`}
  /* session refusée ou terminée : on propose de se reconnecter ; tout autre échec se réessaie */
  const finie=e=>!!e&&(e.code==="401"||(e.code==="connexion_requise"&&!PGRA.connecte()));
  const reconnecte=()=>etat("Votre connexion a expiré : reconnectez-vous pour retrouver vos colonnes.",bouton("connexion","Se connecter"));
  async function lit(calme){const n=++tour;
    if(!PGRA.connecte()){reconnecte();return}
    if(PGRA.niveau()!=="aal2"){etat("Vos colonnes s'afficheront dès votre code d'accès personnel saisi.",bouton("code","Entrer mon code"));return}
    if(!calme)etat("Lecture de vos colonnes…");
    try{const r=await PGRA.rest(LIRE);if(n!==tour)return;lu=Date.now();if(calme&&JSON.stringify(r)===JSON.stringify(L))return;L=Array.isArray(r)?r:[];conf=null;dessine()}
    catch(e){if(n!==tour)return;if(finie(e))reconnecte();else if(!calme)etat("Vos colonnes n'ont pas pu être lues. Merci de réessayer.",bouton("relire","Réessayer"))}}
  /* la copie que les applications gardent dans ce navigateur n'est plus marquée « dans le compte » */
  const oublie=ids=>{try{const k="pgr-colonnes",o=JSON.parse(localStorage.getItem(k)||"null");if(!o||!Array.isArray(o.colonnes))return;let ch=false;o.colonnes.forEach(x=>{if(x&&x.au_compte&&ids.includes(x.id)){x.au_compte=false;ch=true}});if(ch)localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
  async function efface(){const ids=conf==="*"?L.map(x=>x.id):[conf];occupe=true;c.querySelectorAll(".col-q button").forEach(b=>b.disabled=true);dit("Effacement…");
    try{const r=await PGRA.rest("/rest/v1/colonnes?id=in.("+ids.map(encodeURIComponent).join(",")+")&select=id",{m:"DELETE",h:{Prefer:"return=representation"}});tour++;
      const partis=(Array.isArray(r)?r:[]).map(x=>x.id);
      if(ids.every(i=>partis.includes(i)))L=L.filter(x=>!partis.includes(x.id));else{const v=await PGRA.rest(LIRE);L=Array.isArray(v)?v:[]} /* le serveur n'a pas tout confirmé : on relit */
      const reste=ids.filter(i=>L.some(x=>x.id===i));oublie(ids.filter(i=>!reste.includes(i)));conf=null;lu=Date.now();dessine();
      dit(reste.length?"L'effacement n'a pas abouti. Merci de réessayer.":ids.length>1?"Vos colonnes sont effacées de votre compte.":"La colonne est effacée de votre compte.",true)}
    catch(e){if(finie(e)){dit("");reconnecte()}else{c.querySelectorAll(".col-q button").forEach(b=>b.disabled=false);dit("L'effacement n'a pas abouti. Merci de réessayer.")}}
    occupe=false}
  /* adresse /membre/?voir=colonnes (donnée par les applications) : on descend au bloc, et on y reste pendant que ceux du dessus s'affichent */
  let voir=new URLSearchParams(location.search).get("voir")==="colonnes";
  function descend(){voir=false;const fin=Date.now()+4000,G=["wheel","touchstart","pointerdown","keydown"],stop=()=>{clearInterval(t);G.forEach(g=>removeEventListener(g,stop))};
    const t=setInterval(()=>{if(Date.now()>fin||!z.offsetParent)stop();else if(Math.abs(z.getBoundingClientRect().top-$("tete").offsetHeight-18)>8)scrollTo({top:scrollY+z.getBoundingClientRect().top-$("tete").offsetHeight-18,behavior:"instant"})},150);G.forEach(g=>addEventListener(g,stop,{passive:true}))}
  /* rien n'est lu tant que le bloc n'est pas à l'écran ou tout près ; rien ne reste dans la page après la déconnexion */
  function rend(){if(!PERMIS){tour++;L=null;conf=null;tout=false;attend=false;c.innerHTML="";dit("");return}
    if(vue)lit(!!L);else attend=true;if(voir&&$("p-membre").classList.contains("vue"))descend()}
  new IntersectionObserver(es=>{vue=es[es.length-1].isIntersecting;if(vue&&attend&&PERMIS){attend=false;lit(!!L)}},{rootMargin:"700px 0px"}).observe(z);
  /* au retour d'une application (autre onglet, ou bouton « précédent »), la liste se met à jour */
  const revient=()=>{if(document.visibilityState==="visible"&&PERMIS&&L&&vue&&!conf&&!occupe&&Date.now()-lu>10000)lit(true)};
  document.addEventListener("visibilitychange",revient);addEventListener("pageshow",e=>{if(e.persisted){lu=0;revient()}});
  const ferme=()=>{const id=conf;conf=null;dit("");dessine();const b=id==="*"?c.querySelector('[data-col="tout"]'):[...c.querySelectorAll("li[data-id]")].filter(x=>x.dataset.id===id).map(x=>x.querySelector('[data-col="efface"]'))[0];if(b)b.focus()};
  z.addEventListener("keydown",e=>{if(e.key==="Escape"&&conf&&!occupe)ferme()});
  z.addEventListener("click",e=>{const b=e.target.closest("[data-col]");if(!b||occupe)return;const k=b.dataset.col;
    if(k==="connexion")window.PGR_CONNEXION(null);
    else if(k==="code")window.PGR_SCEAU(null);
    else if(k==="relire")lit();
    else if(k==="suite"){tout=true;dessine();const o=c.querySelectorAll('[data-col="efface"]')[NB];if(o)o.closest("li").querySelector("a,button").focus()}
    else if(k==="oui")efface();
    else if(k==="non")ferme();
    else{conf=k==="tout"?"*":b.closest("li").dataset.id;dit("");dessine();const o=c.querySelector('[data-col="non"]');if(o)o.focus()}});
  return{rend}})();

/* ---------- Vie des institutions : demandes et rapports, séances rhétoriques, registre ---------- */
/* ---------- Page de recrutement : le Partisan qui invite ---------- */
(()=>{const z=$("invh");if(!z)return;let c=null;try{c=new URLSearchParams(location.search).get("invite")}catch(e){}
  if(!c&&window.PGR_INVITE)c=PGR_INVITE();if(!c||!/^[A-Za-z2-9]{8}$/.test(c))return;
  const citee=(pid,f)=>{const L=pid==="gauloise"?CI:pid==="franc"?CIF:pid==="transalpine"?CITA:pid==="bretonne"?CIBR:null,C=L&&f?L.find(x=>x.f===f):null;return C?"Citée "+(pid==="gauloise"?C.n:avec(C.n)):""};
  PGRA.pub("/rest/v1/rpc/invitation_hote",{p_code:c}).then(async r=>{const h=r&&r[0];if(!h)return;
    const nom=[h.nom,h.prenom].filter(Boolean).join(" "),L=h.bannierette&&window.BN?BN.libelle(h.bannierette):null,pv=PROV.find(v=>v.id===h.province);
    const lieu=[citee(h.province,h.citee),pv?pv.nom:""].filter(Boolean).join(" · ");
    const dgc=!!(h.bannierette&&h.bannierette.inst==="dgc"),lg=dgc?"img/laurier-g.png":"img/laurier-vert-g.webp",ld=dgc?"img/laurier-d.png":"img/laurier-vert-d.webp";
    z.classList.toggle("dgc",dgc);
    z.innerHTML=`<img class="invh-lau g" src="${lg}" alt="" aria-hidden="true"><img class="invh-lau d" src="${ld}" alt="" aria-hidden="true"><div class="invh-c">${h.bannierette?`<div class="invh-bn"><img alt="Banniérette de ${esc(nom)}"></div>`:""}<div class="invh-t"><span class="invh-k">Vous êtes invité par</span><b class="invh-n">${esc(nom)}</b>${L?`<span class="invh-r">Rang ${esc(L.rang)} · ${esc(L.nom)}</span><ul class="invh-f">${L.fonctions.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:""}${lieu&&!(L&&L.fonctions.length)?`<span class="invh-l">${esc(lieu)}</span>`:""}<a class="btn p" href="#rec-1">Rejoindre le Parti</a></div></div>`;
    z.hidden=false;requestAnimationFrame(()=>z.classList.add("vu"));
    const im=z.querySelector(".invh-bn img");if(im){try{await BNV.rend(im,h.bannierette,360)}catch(e){im.parentElement.remove()}}}).catch(()=>{})})();

/* documents joints aux échanges : lien de téléchargement signé à la demande */
(()=>{const signe=async a=>{if(a.dataset.u)return a.href;const U=await PGRA.signe("espaces",[a.dataset.c],900);const u=U&&U[0];if(u){a.href=u;a.dataset.u="1"}return u};
  ["pointerenter","focusin","touchstart"].forEach(t=>document.addEventListener(t,e=>{const a=e.target&&e.target.closest&&e.target.closest(".vie-pj-a");if(a&&!a.dataset.u)signe(a).catch(()=>{})},{capture:true,passive:true}));
  document.addEventListener("click",async e=>{const a=e.target.closest(".vie-pj-a");if(!a||a.dataset.u)return;e.preventDefault();try{const u=await signe(a);if(u&&!window.open(u,"_blank","noopener"))location.href=u}catch(er){a.title="Le document n'a pas pu être ouvert."}})})();
var VIE=(()=>{
  const DGC="directeur-general-des-conseils",DSA="directrice-supreme-d-administration",CC="conseil-choisi",CS="conseil-supreme",CRII="conseil-du-respect-de-l-ideal-ideologique",CEP="conseil-de-l-effort-patriotique",CP="conseil-populaire",CEPL="conseil-de-propositions-de-lois-et-propositions-politiques",AP="assemblee-partisane",CVL="conseil-de-validation-des-lois-et-propositions-politiques",CRI="concilium-des-relations-internationales",PRO="conseil-de-la-propagande-et-de-la-communication";
  NOMS_E[DGC]=NOMS_E[DGC]||"Directeur Général des Conseils";NOMS_E[DSA]=NOMS_E[DSA]||"Directrice Suprême d'Administration";
  const ART={"8": "Tout vote, délibération, plébiscite ou tout autre acte démocratique, fait au sein du Parti Glorieux Rocherériste, est soumis en scrutin public et inscrit sur registre.", "17|3": "Seul peut être inscrit sur liste, par le Directeur Général des Conseils issus d’une succession héréditaire en tant que successeur primordial non-héréditaire et en tant que successeur secondaire non-héréditaire, un titulaire d’au moins quatre distinctions partisanes, de rang «Caltu-Vellauni | Rang III» ou supérieur, membre du Conseil Choisi, membre du Parti depuis un délai d’au moins cinq ans multiplié par le nombre de décennies de fonction du Directeur Général des Conseil héréditaire en place et âgé d’au moins dix-huit ans accomplis lors de l’écriture de la liste.\nToute liste de succession doit être transmise sur les registres du Conseil Suprême.\nLe Directeur Général des Conseils, mis en fonction par voie héréditaire, âgé de moins dix-huit ans accomplis, ne peut point inscrire de noms non issus des dispositions de l’article 15|1 et 15|2, dans la liste de succession, s’il existe une descendance directe, naturelle et légitime de Rocher Jérémy Estéban, apte et disposée à diriger le Parti.\nTout acte de désignation, ou de révocation de désignation, des successeurs sur liste, qui n'aura pas été transcrit sur les registres du Conseil Suprême avant le décès du Directeur Général des conseils, héréditaire et en fonction, sera nul et de nul effet.\nArticles Des Fonctions :", "19": "Le Directeur Général des Conseils, peut exiger au Conseil Choisi un Rapport d'Information, soit, - sur un sujet précis, - sur un sujet global ; sous la forme, soit, - d’un Courrier Condensé, - d’un Discours Détaillé.", "20|1": "Le Directeur Général des Conseils, peut réunir de manière exceptionnelle le Conseil Choisi, autant de fois que nécessaire.", "26|2": "Chaque conseiller suprême peut, en tout temps, dénoncer au Conseil Suprême toute décision n’émanant pas, - du Directeur Général des Conseil, - Des Titulaires des Grandes Dignités du Parti ; 1° comme n’ayant pas été délibérée dans les formes prescrites par la Constitution Partisane ; 2° comme n’ayant pas été délibérée dans les formes prescrites par la Bannière de Coutume Constitutionnelle ; 3° comme ne respectant pas les dispositions prescrites par documents d’ordre supérieur au sein du Parti ; 4° comme portant atteinte aux prérogatives de la dignité partisane ; 5° comme portant atteinte aux prérogatives des Grands Honneurs du Parti.\nLe Conseil Suprême dans les deux semaines, délibère en deux séances distinctes et séparées de trois jours au moins, sur la décision. Cette délibération est soit, - transmise au Conseil de Respect de l'Idéal Idéologique, en cas de non-respect des valeurs idéologiques du Parti, - transmise au Conseil de l’Effort Patriotique, en cas de demande de rétrogradation, d’exclusion ou expartiation, - sujette à exécution de la décision après autorisation soit ; 1° du Conseil du Respect de l’Idéal Idéologique; 2° du Directeur Général des Conseils, en fonction des cas.\nLa délibération peut entraîner soit, - la suppression totale de la décision, - la suppression partielle de la décision, - l’application de la décision, - le transfert à un Organe Partisan compétent.\nLe président porte au Directeur Général des Conseils et au Conseil Choisi la délibération motivée du Conseil Suprême en temps raisonnable.", "26|3-1": "Une commission de sept membres nommés par le président du Conseil Suprême et choisis au sein du Conseil Suprême, est chargée de veiller au respect du Protocole au sein du Parti, dans les actions et dans la législation du Parti.", "26|3-2": "Une commission de sept membres nommés par le président du Conseil Suprême et choisis au sein du Conseil Suprême, est chargée de la gestion des registres du Conseil Suprême .", "26|3-3": "Une commission de sept membres nommés par le président du Conseil Suprême et choisis au sein du Conseil Suprême, est chargée de la rédaction des propositions de programmes politiques et des initiatives en matière des livres du Codex Partisan.", "26|3-4": "Lorsque la commission estime qu’un manquement est de mise, et qu’il n’est pas justifié par les intérêts du Parti, elle invite le Conseil Suprême, le Conseil de l’Effort Patriotique ou le Directeur Général des Conseils, à juger son Rapport Motivé.\nSi l'un de ces organes est concerné, excepté le Directeur Général des Conseils, les deux autres sont invoqués.\nUn membre de chaque commission du Conseil Suprême cesse ses fonctions et prend ses nouvelles tous les six mois.\nArticle Du règlement intérieur du Conseil Suprême :", "27": "Un règlement intérieur, fixant les règles d’organisation et de fonctionnement du Conseil Suprême, pour la formation du Conseil Suprême initial, est rédigé et instauré par ses membres dans le premier mois de leur mise en fonction. Ce texte est sujet à validation du Conseil du Respect de l’Idéal Idéologique.\nLors de chaque renouvellement des membres du Conseil Suprême, ce règlement intérieur est sujet à débat lors d’une session exceptionnelle, destinée à le réformer, le préserver, ou accorder aux conseillers suprêmes la possibilité d'ajouter des dispositions. Ce texte est signé par tous les conseillers suprêmes en fonction.\nCe règlement intérieur est ajouté au Recueil Juridique Partisan dans la semaine suivant son adoption.\nArticles Du Conseil de Respect de l’idéal idéologique :", "30": "Le Conseil de Respect de l’Idéal Idéologique peut, en toute occasion, contrôler la conformité à l'Idéologie Rocherériste d’un acte, ordre ou décision émanant, - De l’Organisation Territoriale Partisane ; - Des Administrations Partisanes, si celle-ci n’a pas été contrôlée par le Directeur Général des Conseils ou que leurs actes n’émanent pas directement du Directeur Général des Conseils ; - Des Organes Partisans ainsi que de leurs membres ; - Des membres du Parti Glorieux Rocherériste exerçant une fonction au sein des différentes institutions de l’État Français.", "31": "Le Conseil de Respect de l’Idéal Idéologique se réunit trimestriellement.\nLors de ces réunions, le Conseil de Respect de l’Idéal Idéologique, analyse l’évolution idéologique du Parti Glorieux Rocherériste et de ses Membres, et débat sur les solutions permettant un retour à l'Idéologie d’origine. À la suite de laquelle un Rapport Idéologique Détaillé et Commenté est envoyé au Directeur Général des Conseils.", "32": "Le Conseil de Respect de l’Idéal Idéologique communique annuellement un Rapport, visant à communiquer aux différents Organes Partisans et aux différents échelons de l’Organisation Territoriale les dérives, les concernant, que subit l’Idéologie Rocherériste, suivi d’un commentaire présentant une voie d’amélioration.", "33": "Le Conseil de Respect de l’Idéal Idéologique communique dans un délai minimal toute dérive idéologique lui étant communiquée, au Conseil Choisi.", "34": "Le Conseil de Respect de l’Idéal Idéologique peut demander la révision totale ou partielle de toute décision, loi, proposition politique, programme politique, règle, ordre ou acte au sein du Parti Glorieux Rocherériste ne respectant pas l'Idéologie Rocherériste.\nLe Directeur Général des Conseils peut annuler une demande de révision du Conseil de Respect de l’Idéal Idéologique, dans le cas d'une Demande Excessive.", "35|1": "Toute dérive à l’Idéologique Rocherériste provenant d’un Membre du Parti Glorieux Rocherériste, ayant un effet sur l’institution dont il est membre ou qu’il représente, est précisée au sein d’un Rapport émanant du Conseil de Respect de l’Idéal Idéologique communiqué au Conseil de l’Effort Patriotique, jugeant cette dérive.\nLe Conseil de l’Effort Patriotique Communique sa décision au Conseil de Respect de l’Idéal Idéologique, à la Directrice Suprême d'Administration, ainsi qu’au Directeur Général des Conseils. Si celle-ci prononce la culpabilité du Membre ou sa non conformité à l’Idéologie Rocherériste, le Conseil de Respect de l’Idéal Idéologique peut alors prononcer la rétrogradation du Membre, son exclusion ou son expartiation.", "43|1": "Au sein du Conseil Choisi, deux catégories de conseillers sont de mise.\nLes Conseillers choisis de Prestige, et les Conseillers choisis Auditeurs.\nLe nombre des Conseillers choisis ne peut être moindre de cinq et excéder vingt-deux.", "45|1": "Les Conseillers choisis de Prestige sont nommés, sans critère attendu, par le Directeur Général des Conseils, si ce n’est la condition d’avoir été auditeur durant une période excédant trois mois au préalable.\nTout Conseiller choisi de Prestige est apte à tutorat.\nLe Tutorat de Conseiller choisi Auditeur est fondé sur le volontariat des Conseillers choisis de Prestiges. Le Conseiller choisi de Prestige ayant choisi un Conseiller Choisi Auditeur, préalablement sélectionné, a pour tâche son enseignement au sein de l’institution.\nNul Conseiller choisi, au-delà du tiers des membres de l'institution ne peut prendre en tutorat de Conseillers choisis Auditeurs.- Le nombre des Conseillers choisis tutorant ne peut être supérieur à huit, ne peut être moindre de deux.", "45|2": "L’identité des Conseillers choisis de Prestige est tenue secrète.", "45|3": "Le titre de Conseiller choisi de Prestige donne le rang de «Haut Partisan Primordial | Rang VIII» ou, à défaut, un rang supérieur au rang précédent.\nLa destitution n'entraîne la rétrogradation des rangs, seulement si le Directeur Général des Conseils ou le Conseil Choisi lors de la discussion mensuelle ou annuelle suivant la destitution, la proclament. Et que cette rétrogradation soit transcrite sur les registres du Conseil de l’Effort Patriotique sous trois jours.", "46|3": "Tout Conseiller choisi Auditeur est tutoré par un Conseiller choisi de Prestige. Ce tutorat vaut lien entre les deux belligérants. Est alors considéré comme responsable le Conseiller choisi de Prestige pour les actes du Conseil Choisi auditeur.", "47": "Tout Organe Partisan, excepté, -Le Directeur Général des Conseils, - Le Directeur suprême d’Administration - Le Conseil Choisi lui-même, a Obligation d’Information au prêt du Conseil Choisi. Par le biais de, - Rapport Annuel, - de Rapport Mensuel, - de Rapport Exceptionnel.\nLe Conseil Choisi, délibère sur la nécessité de transférer ces informations au Directeur Général des Conseils, dans les vingt heures suivant sa mise en information, et dans les deux heures pour les informations à caractères primordiales, marquées par le Bandeau Rouge.\nSuite à cette délibération, il transfère l'information soit, - Par Courrier Condensé, - par Discours Détaillé au Directeur Général des Conseils. Selon l’importance de l'information.", "48": "Le Conseil Choisi peut, à tout moment, exiger un Rapport d’Information de la part de n’importe quel Organe Partisan, pour la mise en information du Directeur Général des Conseils, ou pour l'information du Conseil Choisi, concernant une question particulière.", "49": "Lorsque le Conseil choisi, délibère ou se réunit, les deux tiers des membres du Conseil Choisi de Prestige en service ordinaire doivent être présents. - Le nombre des Conseillers choisis présents ne peut être moindre de quatre en tout temps.", "50": "Le Conseil Choisi se réunit mensuellement et annuellement, hors délibération des Rapports, pour discussion. Ces discussions entraînant un Rapport Détaillé destiné au Directeur Général des Conseils.", "54": "Tout projet, déposé au Conseil d'Étude des Propositions de Lois et Propositions Politiques, ayant une incidence sur le budget partisan, ne peut être soumis qu’avec l’avis commenté d’un Vergo-bret de province partisane ou de la Directrice Suprême d’Administration, sur veto du Directeur Général des Conseils, évaluant l’incidence du projet.\nArticle Du Conseil d’Étude des Propositions de Lois et Propositions Politiques :", "55|2": "Le Conseil d’Étude des Propositions de Lois et Propositions Politiques, a comme fonction de condenser les propositions des trois corps d’où émergent les propositions législatives et politiques. 1 -Le Conseil Suprême; 2 - La Directrice Suprême d’Administration; 3 - Le Conseil Populaire. En les rendant conformes aux normes supérieures et aux décisions uelnamoniennes.\nArticle De l’Assemblée Partisane :", "56|4": "L’Assemblée Partisane est divisée en trois sections. Trois sections défendant les trois souverainetés Françaises. A savoir, - La section de l’intérêt du Peuple Français, - La section de l’intérêt des Provinces Françaises, - La section de l’intérêt de la Nation Française.\nLes membres de l’Assemblée Partisane sont libres d'intégrer la section de leur choix. Le choix d’intégration des membres de l’Assemblée Partisane, à une section, est un choix impératif se faisant lors de la Première réunion annuelle en assemblée pleine.\nLes membres de chaque section présentent au Président de l’Assemblée Partisane, le Président de leur section.", "56|5": "Chaque section discute séparément et en assemblée de section. À l'issue desquelles, une délégation de dix membres délégués par section fait rapport à travers deux orateurs par section au Conseil de Validation des Lois et Propositions Politiques.\nUn rapport des débats de chaque assemblée de section est envoyé au Conseil Choisi.", "56|6": "L’Assemblée Partisane en assemblée pleine, se réunit à la demande de son Président ou du Directeur Général des Conseils.\nArticle Du Conseil de Validation des Lois et Propositions politiques :", "57|2": "Le Conseil de Validation des Lois et Propositions de Lois se réunit à l’occasion, - 1° Des séances bimestrielles; -2° Des séances exceptionnelles.", "57|2-2": "Les séances exceptionnelles ont lieu suite à la demande, - Du Conseil Suprême; - De la Directrice Suprême d’Administration; - Du Conseil Populaire; à la suite de laquelle est publié un Oukaz Uelnamonien Administratif du Directeur Général des Conseils portant les noms des membres de ce conseil.\nLes séances exceptionnelles du Conseil de Validation des Lois et Propositions de Lois suivent la procédure déterminée dans la Bannière de Coutume Constitutionnelle, valant règlement intérieur de l’institution en vue de leurs natures.\nArticle Du Plébiscite Partisan :", "58|3": "Le Plébiscite Partisan prend place à la demande du Directeur Général des Conseils, qu’il formule intégralement de manière manuscrite dans deux lettres de marque. L’une devra être conservée cachetée et datée dans les registres du Conseil Suprême et l’autre devra être ouverte et lue aux yeux du Peuple, des Partisans.\nDans le délai fixé par le Directeur Général des Conseils, allant de vingt-quatre heures jusqu'à un délai de trois mois, un vote aura lieu. Ce vote fixe, par une majorité simple, l'approbation ou le rejet de la question.", "61|3": "Il convoque le Conseil Populaire, dans son entièreté ou partiellement, soit sur un ordre du propre mouvement Uelnamonien du Directeur Général des Conseils, par Demande Uelnamonienne, pour répondre à une question posée par celui-ci, soit sur la demande, ou d’une branche constituante du Conseil Populaire concerné, par Demande Unanime Branchiére, ou d’un ensemble d’un cinquième des Partisans délégués des conseils par branches intégrés au Conseil Populaire concerné, par Demande des Délégués, ou d’une commission du Conseil Suprême, par Demande Suprême, pour les affaires qui la concernent.\nIl rend compte au demandeur, ainsi qu’au Conseil Choisi, des convocations faites, de leurs objets, et des résultats des délibérations du Conseil Populaire.", "61|5": "Le conseil populaire, a l’autorisation d'envoyer à tout moment, une Lettre de Marque unique et une Lettre Motivée au Directeur Général des Conseils ou au Conseil Choisi pour leur information en quelque matière que ce soit.", "61|7": "Annuellement est demandé au Conseil Populaire, et aux Partisans par Référendum Financier, d’approuver la Politique Financière du Conseil des Finances et des Fonds de l’année précédente. Leur accordant confiance et permission pour l’année suivante.\nCe Référendum Financier est Non-Uelnamonien et émane de la Directrice Suprême d’Administration, qu’elle formule intégralement de manière manuscrite dans deux lettres de marque. L’une devra être conservée cachetée et datée dans les registres du Conseil Suprême et l’autre devra être conservée par celle-ci complétée par le résultat précis obtenu.\nDans le cas d’une réponse négative à ce dit Référendum Financier, les membres du Conseil des Finances et des Fonds sont révoqués de leurs fonctions. La Présidente du Conseil des Finances et des Fonds, renomme alors douze membres.\nEn cas de réponse négative d’un tiers des Conseils Populaires ou plus, chaque Conseil Populaire adresse au Conseil des Finances et des Fonds, un rapport commenté, précisant le sens de la Politique Financière voulue par les Partisans des différentes Provinces.\nTout Conseil Populaire se doit d'adresser ce rapport commenté dans les quatre jours suivant sa réponse négative.\nArticle Des Conseils par Branches :", "62|2": "À la suite de la promulgation de l’Oukaz Uelnamonien Administratif décrit ci-haut, le dernier Conseil Populaire fixe la fonction de représentation de chaque Conseil par Branche à travers le choix de son nom.\nTout membre d'un Conseil par Branche, doit appartenir à cette dite Branche sociale.", "62|3": "Le Directeur Général des Conseils fixe le nombre de Délégué par Branche, entre un et deux délégués, indépendamment pour chaque Branche.", "67|4": "Nulle mise en relation du Concilium des Relations Internationales ou d’un membre du Concilium des Relations Internationales, au nom du Parti ou de l’institution, avec un État étranger ou une entité politique étrangère ne peut avoir lieu sans accord préalable du Directeur Général des Conseils si cet État étranger ou une entité politique étrangère ne figure pas dans la Ligne Directrice émanant du Directeur Général des Conseils.\nEn cas de Régence du Conseil Choisi, le président du Concilium des Relations Internationales dirige la politique étrangère du Parti Glorieux Rocherériste.", "67|6": "Le Concilium des Relations Internationales se réunit suite à la demande du président du Concilium des Relations Internationales. Il spécifie les membres devant être présents à cette réunion ainsi que l’ordre du jour.", "67|7": "Le président du Concilium des Relations Internationales, fixe les missions des membres du Concilium des Relations Internationales.\nArticle Du Conseil des Finances et des Fonds :", "68|6": "Le Conseil des Finances et des Fonds, définit les fonds de chaque organe partisan après approbation du Directeur Général des Conseils.", "68|8": "Le Conseil des Finances et des Fonds, est souverain quant à l’annulation d’une proposition de loi ou de proposition politique, relative aux organes parlementaires, jugée《économiquement irréaliste》.", "68|10": "Le Conseil des Finances et des Fonds est le garant de ces deux principes financiers :\n《Le Parti Glorieux Rocherériste ne doit jamais dépenser annuellement plus que ce qu’il gagne annuellement, à l'exception d’un projet de grande ampleur demandant un investissement supérieur.》\n《Le Parti Glorieux Rocherériste doit investir tous les revenus qu’il n’aurait pas dépensés mensuellement. Ces fonds devenant la Réserve Partisane.》\nArticle Du Conseil de l’Effort Patriotique :", "69|4": "Le président du Conseil de l’Effort Patriotique forme, à la suite de la prise de ses fonctions, trois sections; savoir : - Section de la Marche des Rangs, - Section du Codex Partisan, - Section de la bonne tenue des délais et procédures.\nLe président du Conseil de l’Effort Patriotique fixe la taille, les membres et le délégué de chaque section à leur création.", "69|5-2": "Tout membre du Parti Glorieux Rocherériste peut porter une plainte jusqu’au Conseil de l’Effort Patriotique.\nUne Procédure de Jugement suit la plainte, conformément au Codex Partisan.", "69|5-3": "Le Conseil de l’Effort Patriotique est saisi par,\n-1° : Le Conseil de Respect de l’Idéal Idéologique, pour manquement ou atteinte à l'Idéologie Rocherériste;\n-2° : Le Directeur Général des Conseils, pour manquement ou atteinte aux trois documents fondateurs;\n-3° : La Directrice Suprême d’Administration, pour prévarication, dilapidation, concussion ou abus de pouvoir au sein du Parti Glorieux Rocherériste.\n-4° : Le Conseil Suprême, pour non-respect des protocoles.\n-5° : auto-saisine du Conseil de l’Effort Patriotique.\nToute saisine du Conseil de l’Effort Patriotique est sujette au veto du Directeur Général des Conseils, du Conseil Choisi Régent ou de la Directrice Suprême d’Administration.\nArticle Du Conseil de Défense :", "70|1": "Le Conseil de Défense est souverain,\n- En la protection des personnalités les plus éminentes du Parti;\n- En la protection des événements organisés par le Parti;\n- En la protection des Sièges et lieux symbolisant le Parti;\n- En la protection à tout moment et lieux ordonnés par la volonté Uelnamonienne.", "70|3": "Le Conseil Choisi est présent au travail annuel, au sein duquel, le Président du Conseil de Défense et le Haut-Dignitaire de la Garde rendent compte au Vergo-rix, - Des rapport annuels, - Des suggestions de Réformes, - Des résultats des Grandes Volontées.", "70|5": "En l'absence du président du Conseil de Défense, le Haut-Dignitaire de la Garde préside le Conseil de Défense, pour deux séances au plus.", "70|7": "Le Conseil de Défense est hiérarchisé par l’ordre d’honneur de ses membres relatif à la Marche des Rangs.", "72|2": "Le Conseil de la Propagation et de la Communication, est divisé en deux entités; savoir : - Le Conseil de recrutement, - Le Conseil de communication.", "72|3": "Chaque entité est composée de onze membres.\nChaque entité forme une liste de trois de ses membres, parmi lesquels le Directeur Général des Conseils, choisira le président de l’entité. Les fonctions des présidents d’entités durent deux ans.\nParmi ces deux présidents, le Conseil de la Propagation et de la Communication, dans son entièreté, choisira le Président du Conseil de la Propagation et de la Communication, prenant fonctions pour deux ans.", "72|4": "Toute action du Conseil de la Propagation et de la Communication, pouvant entraîner une atteinte à l’Idéologie Rocherériste, au Parti Glorieux Rocherériste ou aux documents Idéologiques du Parti Glorieux Rocherériste, doit être validée par le Conseil de Respect de l’Idéal Idéologique ou du Directeur Général des Conseils.\nToute action du Conseil, pouvant entraîner l’atteinte à l’image d’un des membres du Parti, doit être approuvée et agréée par ce membre, excepté dans le cas d’une foule.\nLe Directeur Général des Conseils, à travers les Grandes Volontées, Décisions Uelnamoniennes de Communications et Lettres de Marques, dirige la conduite de Propagation de l’Idéologie du Parti Glorieux Rocherériste, au sein de la société Française, conformément à l’Idéologie Rocherériste. Le Conseil de la Propagation et de la Communication, applique ses demandes et les rend réelles.\nArticle Des Conseils exceptionnels :", "73|2": "Chaque Conseil exceptionnel est créé par Oukaz Uelnamonien Constitutionnel par le Directeur Général des Conseils.\nCet Oukaz Uelnamonien Constitutionnel, en définit, - le nombre de séances avant dissolution du Conseil exceptionnel; - le nombre et la fonction de ses membres; - l’objectif de ses travaux."};
  const ADM=["administration-uelnamonienne","administration-supreme","administration-des-conseils"],CAB=[DGC,DSA];
  const organes=()=>Object.keys(NOMS_E).filter(e=>!CAB.includes(e));
  const R47=b=>b?2:20;
  /* ce que chaque organe peut adresser, d'après la Constitution */
  const TY={
    "courrier-public":{t:"Courrier du site public",de:[]},
    "rapport-mensuel":{t:"Rapport Mensuel",art:"47",de:e=>!CAB.includes(e)&&e!==CC,vers:[CC],bandeau:1,delai:R47},
    "rapport-annuel":{t:"Rapport Annuel",art:"47",de:e=>!CAB.includes(e)&&e!==CC,vers:[CC],bandeau:1,delai:R47},
    "rapport-exceptionnel":{t:"Rapport Exceptionnel",art:"47",de:e=>!CAB.includes(e)&&e!==CC,vers:[CC],bandeau:1,delai:R47},
    "demande-rapport-information":{t:"Demande de Rapport d'Information",art:"48",de:[CC],vers:"organes",formes:1},
    "rapport-information-dgc":{t:"Demande de Rapport d'Information",art:"19",de:[DGC],vers:[CC],formes:1},
    "reunion-exceptionnelle":{t:"Réunion exceptionnelle du Conseil Choisi",art:"20|1",de:[DGC],vers:[CC],convoque:"Réunion exceptionnelle"},
    "demande-uelnamonienne":{t:"Demande Uelnamonienne",art:"61|3",de:[DGC],vers:[CP],convoque:"Convocation"},
    "demande-supreme":{t:"Demande Suprême",art:"61|3",de:[CS],vers:[CP],convoque:"Convocation"},
    "assemblee-pleine":{t:"Demande de réunion en assemblée pleine",art:"56|6",de:[DGC],vers:[AP],convoque:"Assemblée pleine"},
    "seance-exceptionnelle":{t:"Demande de séance exceptionnelle",art:"57|2-2",de:[CS,DSA,CP],vers:[CVL],convoque:"Séance exceptionnelle"},
    "proposition":{t:"Proposition",art:"55|2",de:[CS,DSA,CP],vers:[CEPL]},
    "rapport-ideologique":{t:"Rapport Idéologique Détaillé et Commenté",art:"31",de:[CRII],vers:[DGC]},
    "derive":{t:"Communication d'une dérive idéologique",art:"33",de:[CRII],vers:[CC]},
    "demande-revision":{t:"Demande de révision",art:"34",de:[CRII],vers:"organes",copies:[DGC]},
    "saisine":{t:"Saisine",art:"69|5-3",de:[CRII,DGC,DSA,CS],vers:[CEP],copies:[DGC,DSA]},
    "lettre-de-marque":{t:"Lettre de Marque",art:"61|5",de:[CP],vers:[DGC,CC]},
    "lettre-motivee":{t:"Lettre Motivée",art:"61|5",de:[CP],vers:[DGC,CC]},
    "accord-prealable":{t:"Demande d'accord préalable",art:"67|4",de:[CRI],vers:[DGC],accord:1},
    "validation-action":{t:"Demande de validation d'une action",art:"72|4",de:[PRO],vers:[CRII,DGC],accord:1},
    "rapport-debats":{t:"Rapport des débats",art:"56|5",de:[AP],vers:[CC]},
    "deliberation-motivee":{t:"Délibération motivée",art:"26|2",de:[CS],vers:[DGC],copies:[CC]},
    "rapport-motive":{t:"Rapport Motivé",art:"26|3-4",de:[CS],vers:[CS,CEP,DGC]},
    "rapport-detaille":{t:"Rapport Détaillé",art:"50",de:[CC],vers:[DGC]},
    "compte-rendu":{t:"Compte rendu de convocation",art:"61|3",de:[CP],vers:"organes",copies:[CC]},
    "transmission":{t:"Transmission au Directeur Général des Conseils",art:"47",de:[],vers:[DGC]},
    "communication":{t:"Communication",art:null,de:[DGC,DSA],vers:"organes"},
    "plainte":{t:"Plainte",art:"69|5-2",de:[],vers:[CEP]}};
  const permis=(k,e)=>{const d=TY[k].de;return typeof d==="function"?d(e):d.includes(e)};
  const versDe=(k,e)=>{const v=TY[k].vers;return(v==="organes"?organes().concat(CAB):v).filter(x=>x!==e)};
  const STE={envoyee:"En attente",repondue:"Répondue",close:"Classée",annulee:"Annulée",refusee:"Refusée",accordee:"Accordée",transmise:"Transmise au Directeur Général des Conseils","non-transmise":"Non transmise",veto:"Veto opposé"};
  const FORME={"courrier-condense":"Courrier Condensé","discours-detaille":"Discours Détaillé"};
  const NATS={[CC]:["Réunion mensuelle","Réunion annuelle","Réunion exceptionnelle","Délibération sur un rapport"],[CS]:["Séance","Première séance sur une dénonciation","Seconde séance sur une dénonciation"],[CRII]:["Réunion trimestrielle","Séance"],[CVL]:["Séance bimestrielle","Séance exceptionnelle"],[AP]:["Assemblée de section","Assemblée pleine"],[CP]:["Convocation"]};
  const natsDe=e=>NATS[e]||(/^province-/.test(e)?["Séance du Senada-Labaros","Séance"]:["Séance","Séance exceptionnelle"]);
  const FOND=["Demande Uelnamonienne","Demande Unanime Branchière","Demande des Délégués","Demande Suprême"];
  const SECT_AP=["Section de l'intérêt du Peuple Français","Section de l'intérêt des Provinces Françaises","Section de l'intérêt de la Nation Française"];
  const avecSeances=e=>!ADM.includes(e)&&!CAB.includes(e);
  const ERR=e=>({connexion_requise:"Votre connexion a expiré : reconnectez-vous depuis l'Espace membre.",interdit:"Cette action revient au responsable de l'institution."})[e&&(e.code||"")]||(e&&/interdit/.test(e.message||"")?"Cette action revient au responsable de l'institution.":"L'opération n'a pas abouti. Merci de réessayer.");
  const qd=x=>new Date(x).toLocaleString("fr-FR",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
  const reste=x=>{if(!x)return null;const ms=new Date(x)-Date.now(),mn=Math.max(1,Math.round(Math.abs(ms)/6e4)),t=mn<60?mn+" min":mn<2880?Math.floor(mn/60)+" h "+String(mn%60).padStart(2,"0"):Math.round(mn/1440)+" jours";return ms<0?["Délai dépassé de "+t,true]:["Reste "+t,false]};
  const artBloc=a=>a&&ART[a]?`<details class="vie-art"><summary>Art. ${esc(a)}</summary><blockquote>${esc(ART[a]).replace(/\n/g,"<br>")}</blockquote></details>`:"";
  let E=null,MBR=[],EX=[],SE=[],DIS=[],REG=[],sel=null,minuteur=null,sondage=null,brouillon=null;
  const moi=()=>PGRA.uid();
  const agit=()=>{const r=MBR.filter(m=>m.responsable);return MBR.some(m=>m.membre===moi())&&(!r.length||r.some(m=>m.membre===moi()))};
  const nomDe=id=>{const m=MBR.find(x=>x.membre===id);return m?[m.nom,m.prenom].filter(Boolean).join(" ")||"Membre":"Membre"};
  async function charge(e,mbr){if(E!==e)sel=null;E=e;MBR=mbr||[];arrete();
    const[x,s,r]=await Promise.all([PGRA.rest(`/rest/v1/echanges?or=(vers.eq.${e},de.eq.${e},copies.cs.{${e}})&order=cree_le.desc&limit=200`).catch(()=>[]),avecSeances(e)?PGRA.rest(`/rest/v1/seances?espace=eq.${e}&order=le.desc&limit=100`).catch(()=>[]):[],PGRA.rest(`/rest/v1/registre?espace=eq.${e}&order=quand.desc&limit=300`).catch(()=>[])]);
    if(E!==e)return;EX=x||[];SE=s||[];REG=r||[]}
  const aTraiter=()=>EX.filter(x=>x.statut==="envoyee"&&(x.vers===E||((x.copies||[]).includes(E)&&["saisine","demande-revision"].includes(x.type)&&CAB.includes(E))));
  const ouverte=()=>SE.find(s=>s.statut==="ouverte");

  /* ===== Demandes et rapports ===== */
  function dessX(V){const T=aTraiter(),R=EX.filter(x=>x.vers===E&&!T.includes(x)),S=EX.filter(x=>x.de===E),C=EX.filter(x=>x.vers!==E&&x.de!==E&&!T.includes(x));
    const types=Object.keys(TY).filter(k=>permis(k,E));
    V.innerHTML=`<div class="ges-barre"><p class="ges-n">${T.length?`<b>${T.length}</b> à traiter`:"Rien à traiter"}</p>${types.length&&agit()?`<button type="button" class="btn p" data-a="nouv">Adresser une demande ou un rapport</button>`:""}</div>
      <div id="vie-envoi"></div>
      ${T.length?`<h3 class="vie-h">À traiter</h3><div class="vie-l">${T.map(carteX).join("")}</div>`:""}
      <h3 class="vie-h">Reçus</h3><div class="vie-l">${R.length?R.map(carteX).join(""):`<p class="ges-vide">Rien de reçu pour le moment.</p>`}</div>
      <h3 class="vie-h">Adressés par l'institution</h3><div class="vie-l">${S.length?S.map(carteX).join(""):`<p class="ges-vide">Rien d'adressé pour le moment.</p>`}</div>
      ${C.length?`<h3 class="vie-h">En copie</h3><div class="vie-l">${C.map(carteX).join("")}</div>`:""}`;
    if(brouillon){formEnvoi(V,brouillon);brouillon=null}}
  function carteX(x){const ty=TY[x.type]||{t:x.type},recu=x.vers===E,ouv=x.statut==="envoyee",rt=ouv?reste(x.delai):null,xp=x.type==="courrier-public"&&x.donnees&&x.donnees.expediteur,de=x.de?NOMS_E[x.de]||x.de:xp?[xp.nom,xp.prenom].filter(Boolean).join(" ")+" (site public)":"Un membre du Parti"+(x.donnees&&x.donnees.plaignant?" · "+x.donnees.plaignant:"");
    let act="";
    if(ouv&&recu&&agit()){
      if(E===CC&&/^rapport-(mensuel|annuel|exceptionnel)$/.test(x.type))act=`<button class="btn p" data-a="transmettre" data-id="${x.id}">Délibérer de la transmission</button>`;
      else if(ty.accord)act=`<button class="btn p" data-a="accorder" data-id="${x.id}">Accorder</button><button class="btn" data-a="refuser" data-id="${x.id}">Refuser</button>`;
      else if(ty.convoque)act=`<button class="btn p" data-a="convoquer" data-id="${x.id}">Convoquer la séance</button>`;
      else if(xp&&xp.email)act=`<a class="btn p" href="mailto:${esc(xp.email)}?subject=${encodeURIComponent("Re : "+x.objet)}">Répondre par e-mail</a>`;
      else act=`<button class="btn p" data-a="repondre" data-id="${x.id}">Répondre</button>`;
      act+=`<button class="btn" data-a="classer" data-id="${x.id}">Classer</button>`}
    if(ouv&&!recu&&(x.copies||[]).includes(E)&&CAB.includes(E)&&["saisine","demande-revision"].includes(x.type)&&agit())act=`<button class="btn" data-a="veto" data-id="${x.id}">${x.type==="saisine"?"Opposer le veto":"Annuler pour Demande Excessive"}</button>`;
    if(ouv&&x.de===E&&agit())act+=`<button class="btn" data-a="annuler" data-id="${x.id}">Annuler l'envoi</button>`;
    return`<article class="vie-x cadre${x.bandeau_rouge?" rouge":""}${ouv&&rt&&rt[1]?" retard":""}" data-id="${x.id}">${x.bandeau_rouge?`<div class="bandeau">Bandeau Rouge</div>`:""}
      <p class="vie-k"><span>${esc(ty.t)}</span>${ty.art?`<span>Art. ${esc(ty.art)}</span>`:""}${x.forme?`<span>${FORME[x.forme]}</span>`:""}</p>
      <h4>${esc(x.objet)}</h4><p class="vie-de">${recu?"De":"À"} : <b>${esc(recu?de:NOMS_E[x.vers]||x.vers)}</b>${(x.copies||[]).length?` · Copie : ${x.copies.map(c=>esc(NOMS_E[c]||c)).join(", ")}`:""} · ${qd(x.cree_le)}</p>
      ${xp&&xp.email?`<p class="vie-de">Répondre à : <a href="mailto:${esc(xp.email)}?subject=${encodeURIComponent("Re : "+x.objet)}"><b>${esc(xp.email)}</b></a></p>`:""}
      ${x.contenu?`<div class="vie-txt">${esc(x.contenu).replace(/\n/g,"<br>")}</div>`:""}
      ${(x.pieces||[]).length?`<ul class="vie-pj">${x.pieces.map(p=>`<li><a class="vie-pj-a" href="#" target="_blank" rel="noopener" data-c="${esc(p.chemin)}">${esc(p.nom||"Document")}</a>${p.taille?`<small>${p.taille>=1048576?(p.taille/1048576).toFixed(1).replace(".",",")+" Mo":Math.max(1,Math.round(p.taille/1024))+" Ko"}</small>`:""}</li>`).join("")}</ul>`:""}
      <p class="vie-st"><span class="statut ${ouv?"":"fini"}">${STE[x.statut]||x.statut}</span>${rt?`<span class="vie-delai${rt[1]?" passe":""}">${rt[0]}</span>`:""}</p>
      ${x.reponse?`<div class="vie-rep"><b>Réponse${x.reponse_forme?" · "+FORME[x.reponse_forme]:""}</b>${esc(x.reponse).replace(/\n/g,"<br>")}</div>`:""}
      ${artBloc(ty.art)}<div class="vie-act">${act}</div><div class="vie-rf"></div></article>`}
  function formEnvoi(V,p){const z=V.querySelector("#vie-envoi"),types=Object.keys(TY).filter(k=>permis(k,E));if(!types.length)return;p=p||{};const k0=p.type&&types.includes(p.type)?p.type:types[0];
    z.innerHTML=`<form class="cadre ges-form vie-f"><label>Nature<select name="type">${types.map(k=>`<option value="${k}"${k===k0?" selected":""}>${esc(TY[k].t)}${TY[k].art?" · art. "+TY[k].art:""}</option>`).join("")}</select></label>
      <label>Destinataire<select name="vers"></select></label>
      <label class="large">Objet<input name="objet" maxlength="300" required value="${esc(p.objet||"")}"></label>
      <label class="large">Contenu<textarea name="contenu" rows="6" maxlength="60000">${esc(p.contenu||"")}</textarea></label>
      <label class="vie-forme" hidden>Forme demandée<select name="forme"><option value="">Au choix</option><option value="courrier-condense">Courrier Condensé</option><option value="discours-detaille">Discours Détaillé</option></select></label>
      <label class="vie-bandeau" hidden><input type="checkbox" name="bandeau"> Bandeau Rouge (information primordiale)</label>
      <label class="large vie-pjf">Documents joints<input name="pieces" type="file" multiple accept=".pdf,.doc,.docx,.odt,.rtf,.txt,.xls,.xlsx,.ods,.csv,.ppt,.pptx,.odp,.png,.jpg,.jpeg,.webp"><small>PDF, Word, tableur, présentation ou image · 50 Mo au plus par document</small></label>
      <p class="vie-info large"></p><div class="large vie-artf"></div>
      <div class="ges-actions large"><button class="btn p" type="submit">Adresser</button><button class="btn" type="button" data-a="fermer">Annuler</button></div><p class="ges-msg large"></p></form>`;
    const f=z.querySelector("form");
    const maj=()=>{const k=f.type.value,ty=TY[k],V2=p.vers&&k===k0?[p.vers]:versDe(k,E);f.vers.innerHTML=V2.map(v=>`<option value="${v}">${esc(NOMS_E[v]||v)}</option>`).join("");
      f.querySelector(".vie-forme").hidden=!ty.formes;f.querySelector(".vie-bandeau").hidden=!ty.bandeau;
      const d=ty.delai?ty.delai(f.bandeau.checked):null;f.querySelector(".vie-info").textContent=(d?`Le destinataire devra en délibérer dans les ${d} heures. `:"")+((ty.copies||[]).length?"Copie adressée à : "+ty.copies.map(c=>NOMS_E[c]).join(", ")+".":"");
      f.querySelector(".vie-artf").innerHTML=artBloc(ty.art)};
    f.type.onchange=maj;f.bandeau.onchange=maj;maj();f.objet.focus();
    f.querySelector('[data-a="fermer"]').onclick=()=>z.innerHTML="";
    f.onsubmit=async ev=>{ev.preventDefault();const k=f.type.value,ty=TY[k],b=f.querySelector("button[type=submit]"),m=f.querySelector(".ges-msg");b.disabled=true;m.textContent="Envoi…";
      const F=[...((f.pieces&&f.pieces.files)||[])];if(F.some(y=>y.size>52428800)){b.disabled=false;m.textContent="Chaque document doit faire moins de 50 Mo.";return}
      try{const P=[],lot=crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
        for(const[i,y]of F.entries()){m.textContent=`Envoi des documents… (${i+1}/${F.length})`;const nm=(y.name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9._-]+/g,"-").slice(-120))||"document";const ch=`${E}/echanges/${lot}/${i+1}-${nm}`;await PGRA.televerse("espaces",ch,y);P.push({chemin:ch,nom:y.name,taille:y.size,type:y.type||null})}
        m.textContent="Envoi…";
        const bd=!!(ty.bandeau&&f.bandeau.checked);const x=await PGRA.rest("/rest/v1/rpc/echange_envoie",{m:"POST",b:{p_pieces:P,p_type:k,p_de:E,p_vers:f.vers.value,p_objet:f.objet.value,p_contenu:f.contenu.value,p_forme:ty.formes&&f.forme.value?f.forme.value:null,p_bandeau:bd,p_delai_heures:ty.delai?ty.delai(bd):null,p_origine:p.origine||null,p_copies:(ty.copies||[]).filter(c=>c!==f.vers.value&&c!==E),p_donnees:{libelle:ty.t}}});
        EX.unshift(x);if(p.apres)await p.apres(x);await rafraichit()}catch(er){b.disabled=false;m.textContent=ERR(er)}}}
  async function rafraichit(){await charge(E,MBR);ESP.redessine()}
  async function actX(a,id,V){const x=EX.find(y=>y.id===id),card=V.querySelector(`.vie-x[data-id="${id}"]`),rf=card&&card.querySelector(".vie-rf");
    const repond=async(st,rep,forme,don)=>{await PGRA.rest("/rest/v1/rpc/echange_repond",{m:"POST",b:{p_id:id,p_statut:st,p_reponse:rep||null,p_forme:forme||null,p_donnees:don||{}}});await rafraichit()};
    const mini=(html,go)=>{rf.innerHTML=`<form class="vie-mini">${html}<div class="ges-actions"><button class="btn p" type="submit">Valider</button><button class="btn" type="button" data-x="1">Annuler</button></div><p class="ges-msg"></p></form>`;const f=rf.querySelector("form");f.querySelector("[data-x]").onclick=()=>rf.innerHTML="";f.onsubmit=async ev=>{ev.preventDefault();const m=f.querySelector(".ges-msg");m.textContent="…";try{await go(f)}catch(er){m.textContent=ERR(er)}}};
    if(a==="nouv"){formEnvoi(V);return}
    if(a==="repondre")return mini(`<label>Réponse<textarea name="r" rows="5" required></textarea></label>${TY[x.type]&&TY[x.type].formes?`<label>Forme<select name="f">${x.forme?`<option value="${x.forme}">${FORME[x.forme]} (demandée)</option>`:`<option value="courrier-condense">Courrier Condensé</option><option value="discours-detaille">Discours Détaillé</option>`}</select></label>`:""}`,f=>repond("repondue",f.r.value,f.f?f.f.value:null));
    if(a==="classer")return mini(`<label>Note (facultative)<input name="r" maxlength="500"></label>`,f=>repond("close",f.r.value));
    if(a==="annuler")return mini(`<p>Annuler cet envoi ?</p>`,()=>repond("annulee"));
    if(a==="accorder"||a==="refuser")return mini(`<label>Motif (facultatif)<textarea name="r" rows="3"></textarea></label>`,f=>repond(a==="accorder"?"accordee":"refusee",f.r.value));
    if(a==="veto")return mini(`<label>Motif (facultatif)<textarea name="r" rows="3"></textarea></label>`,f=>repond("veto",f.r.value));
    if(a==="transmettre")return mini(`${artBloc("47")}<label>Délibération<select name="d"><option value="courrier-condense">Transmettre par Courrier Condensé</option><option value="discours-detaille">Transmettre par Discours Détaillé</option><option value="non">Ne pas transmettre</option></select></label><label>Note (facultative)<textarea name="r" rows="3"></textarea></label>`,async f=>{
      if(f.d.value==="non")return repond("non-transmise",f.r.value);
      await PGRA.rest("/rest/v1/rpc/echange_envoie",{m:"POST",b:{p_type:"transmission",p_pieces:x.pieces||[],p_de:CC,p_vers:DGC,p_objet:x.objet,p_contenu:(f.r.value?f.r.value+"\n\n":"")+(x.contenu||""),p_forme:f.d.value,p_bandeau:x.bandeau_rouge,p_origine:x.id,p_donnees:{libelle:TY.transmission.t,organe:x.de}}});
      await repond("transmise",f.r.value,f.d.value)});
    if(a==="convoquer"){ESP.montre("seances");formSeance(ESP.vue("seances"),{nature:TY[x.type].convoque,titre:x.objet,echange:x.id,fondement:x.type==="demande-uelnamonienne"?"Demande Uelnamonienne":x.type==="demande-supreme"?"Demande Suprême":null});return}}

  /* ===== Séances rhétoriques ===== */
  function dessS(V){arrete();if(sel){const s=SE.find(x=>x.id===sel);if(s)return dessSeance(V,s);sel=null}
    const o=ouverte(),C=SE.filter(s=>s.statut==="convoquee").sort((a,b)=>new Date(a.le)-new Date(b.le)),F=SE.filter(s=>s.statut==="close");
    V.innerHTML=`<div class="ges-barre"><p class="ges-n">Séances rhétoriques : les discours se succèdent, le président consigne la pensée commune.</p>${agit()?`<button type="button" class="btn p" data-a="convoquer-s">Convoquer une séance</button>`:""}</div><div id="vie-sf"></div>
      ${o?`<button type="button" class="vie-live cadre" data-a="voir" data-id="${o.id}"><span class="pulse"></span><b>En séance</b>${esc(o.titre)}<i>Rejoindre la séance →</i></button>`:""}
      <h3 class="vie-h">Séances convoquées</h3><div class="vie-l">${C.length?C.map(carteS).join(""):`<p class="ges-vide">Aucune séance convoquée.</p>`}</div>
      <h3 class="vie-h">Séances closes</h3><div class="vie-l">${F.length?F.map(carteS).join(""):`<p class="ges-vide">Aucune séance close pour le moment.</p>`}</div>`}
  function carteS(s){const d=new Date(s.le),pres=(s.presents||[]).length,pts=(s.ordre_du_jour||[]).length;
    return`<article class="vie-s cadre" data-id="${s.id}"><div class="ech-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString("fr-FR",{month:"short"})}</span><small>${d.getFullYear()}</small></div><div><h4>${esc(s.titre)}</h4><p class="ech-meta"><span class="statut">${esc(s.nature)}</span><span>${d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</span><span>${s.mode==="distance"?"À distance":"En salle"}${s.lieu?" · "+esc(s.lieu):""}</span><span>${pts} point${pts>1?"s":""} à l'ordre du jour</span>${s.statut!=="close"?`<span>${pres} présent${pres>1?"s":""} annoncé${pres>1?"s":""}</span>`:""}</p>
      ${s.statut==="close"&&s.pensee?`<p class="vie-pc">${esc(Object.values(s.pensee).filter(Boolean)[0]||"").slice(0,220)}${(Object.values(s.pensee).join("").length>220)?"…":""}</p>`:""}
      <div class="ges-actions"><button class="btn${s.statut==="convoquee"?"":" p"}" data-a="voir" data-id="${s.id}">${s.statut==="close"?"Lire la séance":"Voir la séance"}</button></div></div></article>`}
  function formSeance(V,p){p=p||{};const z=V.querySelector("#vie-sf")||V;const n=natsDe(E),dm=new Date(Date.now()+864e5);dm.setMinutes(0);const v=`${dm.getFullYear()}-${String(dm.getMonth()+1).padStart(2,"0")}-${String(dm.getDate()).padStart(2,"0")}T18:00`;
    z.innerHTML=`<form class="cadre ges-form vie-f"><label class="large">Intitulé<input name="titre" maxlength="200" required value="${esc(p.titre||"")}"></label>
      <label>Nature<select name="nature">${n.map(x=>`<option${x===p.nature?" selected":""}>${esc(x)}</option>`).join("")}</select></label>
      ${E===CP?`<label>Fondement (art. 61|3)<select name="fondement">${FOND.map(x=>`<option${x===p.fondement?" selected":""}>${esc(x)}</option>`).join("")}</select></label><label>Le Conseil Populaire est convoqué<select name="partie"><option>dans son entièreté</option><option>partiellement</option></select></label>`:""}
      ${E===AP?`<label>Section<select name="section"><option value="">Assemblée pleine</option>${SECT_AP.map(x=>`<option>${esc(x)}</option>`).join("")}</select></label>`:""}
      <label>Date et heure<input type="datetime-local" name="le" required value="${v}"></label>
      <label>Déroulement<select name="mode"><option value="salle">En salle</option><option value="distance">À distance (discours déposés)</option></select></label>
      <label>Lieu<input name="lieu" maxlength="200" placeholder="Bratu-Labaros…"></label>
      <label>Temps de parole par discours (minutes, facultatif)<input type="number" name="tp" min="1" max="240"></label>
      <label class="large">Ordre du jour (un point par ligne)<textarea name="odj" rows="4" required></textarea></label>
      ${E===CC?`<div class="large">${artBloc("49")}</div>`:""}
      <div class="ges-actions large"><button class="btn p" type="submit">Convoquer</button><button class="btn" type="button" data-x="1">Annuler</button></div><p class="ges-msg large"></p></form>`;
    const f=z.querySelector("form");f.querySelector("[data-x]").onclick=()=>z.innerHTML="";f.titre.focus();
    f.onsubmit=async ev=>{ev.preventDefault();const m=f.querySelector(".ges-msg"),b=f.querySelector("button[type=submit]");const odj=f.odj.value.split("\n").map(t=>t.trim()).filter(Boolean).map(t=>({titre:t}));if(!odj.length){m.textContent="Indiquez au moins un point à l'ordre du jour.";return}
      b.disabled=true;m.textContent="Convocation…";const don={};if(p.echange)don.echange=p.echange;if(f.fondement){don.fondement=f.fondement.value;don.partie=f.partie.value}
      try{const[s]=await PGRA.rest("/rest/v1/seances",{m:"POST",h:{Prefer:"return=representation"},b:{espace:E,titre:f.titre.value.trim(),nature:f.nature.value,le:new Date(f.le.value).toISOString(),lieu:f.lieu.value.trim()||null,mode:f.mode.value,temps_parole:f.tp.value?+f.tp.value:null,ordre_du_jour:odj,section:f.section&&f.section.value||null,donnees:don}});
        if(p.echange)await PGRA.rest("/rest/v1/rpc/echange_repond",{m:"POST",b:{p_id:p.echange,p_statut:"repondue",p_reponse:"Séance convoquée le "+qd(s.le)+"."}});
        sel=s.id;await rafraichit()}catch(er){b.disabled=false;m.textContent=ERR(er)}}}
  async function chargeSeance(id){const[s]=await PGRA.rest(`/rest/v1/seances?id=eq.${id}`);const d=await PGRA.rest(`/rest/v1/discours?seance=eq.${id}&order=point.asc,rang.asc,cree_le.asc`);const i=SE.findIndex(x=>x.id===id);if(s){if(i>=0)SE[i]=s;else SE.unshift(s)}DIS=d||[];return s}
  const preside=s=>agit()||s.president===moi();
  function quorum(s){if(E!==CC)return"";const P=MBR.filter(m=>(m.section||"")==="Conseiller choisi de Prestige").map(m=>m.membre),pr=s.presents||[],pp=pr.filter(x=>P.includes(x)).length,req=Math.ceil(P.length*2/3),ok=pr.length>=4&&pp>=req;
    return`<p class="vie-quorum ${ok?"ok":"non"}">Quorum (art. 49) : ${pp} / ${req} Conseillers de Prestige requis · ${pr.length} présents sur 4 au moins · ${ok?"atteint":"non atteint"}</p>`}
  function dessSeance(V,s){const pts=s.ordre_du_jour||[],P=s.point||0,cur=DIS.find(d=>d.id===s.parole),file=DIS.filter(d=>d.point===P&&d.statut==="inscrit").sort((a,b)=>a.rang-b.rang),dits=DIS.filter(d=>d.statut==="prononce"||d.statut==="depose"),moiPresent=(s.presents||[]).includes(moi()),pres=preside(s),ouv=s.statut==="ouverte",close=s.statut==="close",dist=s.mode==="distance";
    const moiInscrit=DIS.find(d=>d.orateur===moi()&&d.point===P&&d.statut==="inscrit");
    V.innerHTML=`<div class="ges-barre"><button type="button" class="btn" data-a="liste">← Toutes les séances</button><p class="ges-n">${esc(s.nature)}${s.section?" · "+esc(s.section):""}${s.donnees&&s.donnees.fondement?" · "+esc(s.donnees.fondement)+(s.donnees.partie?" ("+esc(s.donnees.partie)+")":""):""}</p></div>
    <div class="vie-seance cadre ${ouv?"ouv":""}">
      <div class="vs-tete"><h3>${esc(s.titre)}</h3><p>${qd(s.le)} · ${dist?"À distance":"En salle"}${s.lieu?" · "+esc(s.lieu):""}${s.temps_parole?` · ${s.temps_parole} min de parole par discours`:""}</p>
        <p class="vs-etat">${close?"Séance close":ouv?`<span class="pulse"></span>En séance`:"Séance convoquée"} · ${(s.presents||[]).length} présent${(s.presents||[]).length>1?"s":""}</p>${quorum(s)}</div>
      <ol class="vs-odj">${pts.map((p,i)=>`<li class="${i<P||close?"fait":i===P&&ouv?"en":""}"><b>${["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][i]||i+1}</b><span>${esc(p.titre)}</span></li>`).join("")}</ol>
      ${ouv?`<div class="vs-tribune"><p class="vs-lbl">À la tribune · Point ${P+1}</p>${cur?`<div class="vs-orateur"><svg class="vs-anneau" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg><div><b>${esc(nomDe(cur.orateur))}</b><span class="vs-temps" data-depuis="${s.parole_depuis||""}" data-max="${(s.temps_parole||0)*60}">0:00</span></div></div>
        ${dist?(cur.orateur===moi()?`<form class="vs-depot"><label>Votre discours<textarea name="t" rows="8" maxlength="60000">${esc(cur.texte||"")}</textarea></label><button class="btn p" type="submit">Déposer mon discours</button></form>`:`<p class="vs-note">${esc(nomDe(cur.orateur))} rédige son discours.</p>`):""}`:`<p class="vs-note">La tribune est libre.</p>`}</div>`:""}
      ${!close?`<div class="vs-file"><h4>Orateurs inscrits${ouv?" sur ce point":""}</h4>${file.length?`<ol>${file.map((d,i)=>`<li><span>${esc(nomDe(d.orateur))}</span>${pres?`<button class="mini" data-a="haut" data-id="${d.id}" ${i===0?"disabled":""} aria-label="Monter">↑</button><button class="mini" data-a="bas" data-id="${d.id}" ${i===file.length-1?"disabled":""} aria-label="Descendre">↓</button>`:""}${pres||d.orateur===moi()?`<button class="mini" data-a="retirer" data-id="${d.id}" aria-label="Retirer">×</button>`:""}</li>`).join("")}</ol>`:`<p class="vs-note">Aucun orateur inscrit.</p>`}</div>`:""}
      <div class="vs-act">
        ${!close?`<button class="btn" data-a="presence">${moiPresent?"Je ne serai pas présent":"Je suis présent"}</button>`:""}
        ${!close&&!moiInscrit?`<button class="btn" data-a="parole">Demander la parole</button>`:""}
        ${pres&&s.statut==="convoquee"?`<button class="btn p" data-a="ouvrir">Ouvrir la séance</button><button class="btn" data-a="annuler-s">Annuler la séance</button>`:""}
        ${pres&&ouv?`<button class="btn p" data-a="suivant">${cur?"Discours suivant":"Donner la parole"}</button>`:""}
      </div>
      ${pres&&ouv?`<form class="vs-pensee"><label>Pensée commune sur le point ${P+1} : ${esc((pts[P]||{}).titre||"")}<textarea name="p" rows="4" maxlength="20000">${esc((s.pensee||{})[P]||"")}</textarea></label><div class="ges-actions"><button class="btn" type="submit" name="x" value="garder">Consigner</button>${P<pts.length-1?`<button class="btn p" type="submit" name="x" value="point">Consigner et passer au point suivant</button>`:`<button class="btn p" type="submit" name="x" value="clore">Consigner et clore la séance</button>`}</div><p class="ges-msg"></p></form>`:""}
      ${dits.length?`<div class="vs-dits"><h4>Discours ${close?"de la séance":"prononcés"}</h4>${dits.map(d=>`<article><p><b>${esc(nomDe(d.orateur))}</b> · Point ${d.point+1}${d.debut&&d.fin?` · ${Math.max(1,Math.round((new Date(d.fin)-new Date(d.debut))/6e4))} min`:""}</p>${d.texte?`<div class="vie-txt">${esc(d.texte).replace(/\n/g,"<br>")}</div>`:""}</article>`).join("")}</div>`:""}
      ${close?`<div class="vs-pc"><h4>Pensée commune consignée</h4>${pts.map((p,i)=>`<p><b>${i+1}. ${esc(p.titre)}</b><br>${esc((s.pensee||{})[i]||"—").replace(/\n/g,"<br>")}</p>`).join("")}</div>${suites(s)}`:""}
      <p class="ges-msg vs-msg"></p></div>`;
    lanceMinuteur(V);if(ouv)sondage=setTimeout(async()=>{if(sel!==s.id||ESP.vueCourante()!=="seances")return;try{await chargeSeance(s.id);if(sel===s.id&&!V.querySelector("textarea:focus"))dessSeance(V,SE.find(x=>x.id===s.id))}catch(e){}},4000)}
  function suites(s){const t=(s.ordre_du_jour||[]).map((p,i)=>`${i+1}. ${p.titre}\n${(s.pensee||{})[i]||""}`).join("\n\n");let b="";
    if(E===CC&&/Réunion (mensuelle|annuelle)/.test(s.nature))b=`<button class="btn p" data-a="suite" data-t="rapport-detaille">Adresser le Rapport Détaillé (art. 50)</button>`;
    if(E===CRII&&s.nature==="Réunion trimestrielle")b=`<button class="btn p" data-a="suite" data-t="rapport-ideologique">Adresser le Rapport Idéologique (art. 31)</button>`;
    if(E===AP&&s.section)b=`<button class="btn p" data-a="suite" data-t="rapport-debats">Adresser le rapport des débats au Conseil Choisi (art. 56|5)</button>`;
    if(E===CP&&s.donnees&&s.donnees.echange){const x=EX.find(y=>y.id===s.donnees.echange);if(x&&x.de)b=`<button class="btn p" data-a="suite" data-t="compte-rendu" data-v="${x.de}">Rendre compte au demandeur et au Conseil Choisi (art. 61|3)</button>`}
    return b&&agit()?`<div class="vs-suite" data-texte="${esc(t)}">${b}</div>`:""}
  function arrete(){if(minuteur){clearInterval(minuteur);minuteur=null}if(sondage){clearTimeout(sondage);sondage=null}}
  function lanceMinuteur(V){const el=V.querySelector(".vs-temps");if(!el||!el.dataset.depuis)return;const dep=new Date(el.dataset.depuis),max=+el.dataset.max,anneau=V.querySelector(".vs-anneau .v");
    const tic=()=>{const s=Math.max(0,Math.floor((Date.now()-dep)/1e3));el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(max&&anneau){const r=Math.min(1,s/max);anneau.style.strokeDashoffset=String(326.7*(1-r));anneau.classList.toggle("depasse",s>max);el.classList.toggle("depasse",s>max)}else if(anneau){anneau.style.strokeDashoffset=String(326.7*(1-((s%60)/60)))}};tic();minuteur=setInterval(tic,1000)}
  async function actS(a,id,V,el){const s=SE.find(x=>x.id===sel),msg=V.querySelector(".vs-msg");
    const maj=async b=>{await PGRA.rest(`/rest/v1/seances?id=eq.${s.id}`,{m:"PATCH",b});await chargeSeance(s.id);dessSeance(V,SE.find(x=>x.id===s.id))};
    try{
      if(a==="convoquer-s")return formSeance(V);
      if(a==="voir"){sel=id;await chargeSeance(id);return dessSeance(V,SE.find(x=>x.id===id))}
      if(a==="liste"){sel=null;return dessS(V)}
      if(a==="presence"){await PGRA.rest("/rest/v1/rpc/seance_presence",{m:"POST",b:{s:s.id,present:!(s.presents||[]).includes(moi())}});await chargeSeance(s.id);return dessSeance(V,SE.find(x=>x.id===s.id))}
      if(a==="parole"){const P=s.point||0,r=Math.max(0,...DIS.filter(d=>d.point===P).map(d=>d.rang))+1;await PGRA.rest("/rest/v1/discours",{m:"POST",b:{seance:s.id,point:P,rang:r,orateur:moi()}});await chargeSeance(s.id);return dessSeance(V,SE.find(x=>x.id===s.id))}
      if(a==="retirer"){await PGRA.rest(`/rest/v1/discours?id=eq.${id}`,{m:"DELETE"});await chargeSeance(s.id);return dessSeance(V,SE.find(x=>x.id===s.id))}
      if(a==="haut"||a==="bas"){const P=s.point||0,f=DIS.filter(d=>d.point===P&&d.statut==="inscrit").sort((x,y)=>x.rang-y.rang),i=f.findIndex(d=>d.id===id),j=a==="haut"?i-1:i+1;if(j<0||j>=f.length)return;
        await PGRA.rest(`/rest/v1/discours?id=eq.${f[i].id}`,{m:"PATCH",b:{rang:f[j].rang}});await PGRA.rest(`/rest/v1/discours?id=eq.${f[j].id}`,{m:"PATCH",b:{rang:f[i].rang}});await chargeSeance(s.id);return dessSeance(V,SE.find(x=>x.id===s.id))}
      if(a==="ouvrir")return maj({statut:"ouverte",point:0});
      if(a==="annuler-s")return maj({statut:"annulee"});
      if(a==="suivant"){const P=s.point||0,now=new Date().toISOString(),cur=DIS.find(d=>d.id===s.parole);
        if(cur&&cur.statut==="inscrit")await PGRA.rest(`/rest/v1/discours?id=eq.${cur.id}`,{m:"PATCH",b:{statut:s.mode==="distance"&&cur.texte?"depose":"prononce",fin:now}});
        const nx=DIS.filter(d=>d.point===P&&d.statut==="inscrit"&&d.id!==(cur&&cur.id)).sort((x,y)=>x.rang-y.rang)[0];
        if(nx)await PGRA.rest(`/rest/v1/discours?id=eq.${nx.id}`,{m:"PATCH",b:{debut:now}});
        return maj({parole:nx?nx.id:null,parole_depuis:nx?now:null})}
      if(a==="suite"){const z=el.closest(".vs-suite"),t=el.dataset.t;brouillon={type:t,objet:s.titre,contenu:z.dataset.texte,vers:el.dataset.v||null};ESP.montre("echanges");return}
    }catch(er){if(msg)msg.textContent=ERR(er)}}
  async function soumetS(f,V,ev){const s=SE.find(x=>x.id===sel);if(!s)return;const m=f.querySelector(".ges-msg");
    try{if(f.classList.contains("vs-depot")){const cur=DIS.find(d=>d.id===s.parole);await PGRA.rest(`/rest/v1/discours?id=eq.${cur.id}`,{m:"PATCH",b:{texte:f.t.value,statut:"depose",fin:new Date().toISOString()}});await chargeSeance(s.id);return dessSeance(V,SE.find(x=>x.id===s.id))}
      if(f.classList.contains("vs-pensee")){const x=(ev.submitter&&ev.submitter.value)||"garder",P=s.point||0,pe=Object.assign({},s.pensee||{},{[P]:f.p.value});
        if(x!=="garder"&&!f.p.value.trim()){m.textContent="Consignez d'abord la pensée commune sur ce point.";return}
        const b={pensee:pe};if(x!=="garder"){const cur=DIS.find(d=>d.id===s.parole);if(cur&&cur.statut==="inscrit")await PGRA.rest(`/rest/v1/discours?id=eq.${cur.id}`,{m:"PATCH",b:{statut:s.mode==="distance"&&cur.texte?"depose":"prononce",fin:new Date().toISOString()}})}if(x==="point"){b.point=P+1;b.parole=null;b.parole_depuis=null}if(x==="clore")b.statut="close";
        await PGRA.rest(`/rest/v1/seances?id=eq.${s.id}`,{m:"PATCH",b});await chargeSeance(s.id);if(x==="clore")await rafraichit();else dessSeance(V,SE.find(y=>y.id===s.id))}}
    catch(er){if(m)m.textContent=ERR(er)}}

  /* ===== Registre ===== */
  function dessR(V){V.innerHTML=`<div class="ges-barre"><p class="ges-n">Tout ce qui est délibéré, adressé ou reçu s'y inscrit de lui-même (art. 8). Rien ne s'y efface.</p></div>${artBloc("8")}
    ${REG.length?`<ol class="vie-reg">${REG.map(r=>`<li><time>${qd(r.quand)}</time><span class="statut">${esc(r.nature)}</span><b>${esc(r.titre)}</b>${r.detail?`<div class="vie-txt">${esc(STE[r.detail]||r.detail).replace(/\n/g,"<br>")}</div>`:""}${r.par?`<small>${esc(nomDe(r.par))}</small>`:""}</li>`).join("")}</ol>`:`<p class="ges-vide">Le registre est encore vierge.</p>`}`}

  function brancher(V){if(V.dataset.vie)return;V.dataset.vie="1";
    V.addEventListener("click",ev=>{const b=ev.target.closest("[data-a]");if(!b||b.closest("form.vie-f")||b.closest("form.vie-mini"))return;const a=b.dataset.a,id=b.dataset.id;
      if(V.id==="esp-echanges")actX(a,id,V);else if(V.id==="esp-seances")actS(a,id,V,b)});
    V.addEventListener("submit",ev=>{const f=ev.target;if(V.id==="esp-seances"&&(f.classList.contains("vs-pensee")||f.classList.contains("vs-depot"))){ev.preventDefault();soumetS(f,V,ev)}})}
  return{charge,dessX:V=>{brancher(V);dessX(V)},dessS:V=>{brancher(V);dessS(V)},dessR,avecSeances,aTraiter,ouverte,arrete};
})();

var ESP=(()=>{
  const ORG={"conseil-choisi":"choisi","conseil-supreme":"supreme","conseil-du-respect-de-l-ideal-ideologique":"respect","conseil-de-propositions-de-lois-et-propositions-politiques":"parlement","assemblee-partisane":"parlement","conseil-de-validation-des-lois-et-propositions-politiques":"parlement","concilium-des-relations-internationales":"ri","conseil-des-finances-et-des-fonds":"finances","conseil-de-l-effort-patriotique":"effort","conseil-de-defense":"defense","conseil-de-la-propagande-et-de-la-communication":"propagation","conseil-populaire":"populaires","conseils-par-branches-sociales":"branches"};
  const PRV={"province-franc":"franc","province-gauloise":"gauloise","province-transalpine":"transalpine","province-corse":"corse","province-aquitaine":"aquitaine","province-bretonne":"bretonne"};
  const NAT={obligation:"Obligation constitutionnelle",seance:"Séance",autre:"Autre"};
  const RY=[[0,"Une seule fois"],[1,"Chaque mois"],[2,"Tous les deux mois"],[3,"Tous les trois mois"],[6,"Tous les six mois"],[12,"Chaque année"],[24,"Tous les deux ans"],[30,"Tous les deux ans et six mois"],[36,"Tous les trois ans"],[48,"Tous les quatre ans"],[60,"Tous les cinq ans"],[120,"Tous les dix ans"],[144,"Tous les douze ans"]];
  const ryT=n=>(RY.find(r=>r[0]===n)||[0,n?`Tous les ${n} mois`:""])[1];
  const MO=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
  const jour=d=>{const[y,m,j]=d.split("-").map(Number);return new Date(y,m-1,j)};
  const iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`;
  const plusMois=(d,n)=>{const x=jour(d),j=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+n);const fin=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(j,fin));return iso(x)};
  const longue=d=>jour(d).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const compte=d=>{const a=new Date();a.setHours(0,0,0,0);const n=Math.round((jour(d)-a)/864e5);
    if(n===0)return["Aujourd'hui",false];if(n===1)return["Demain",false];if(n<0)return[`En retard de ${-n} jour${n<-1?"s":""}`,true];
    if(n<62)return[`Dans ${n} jours`,false];const m=Math.round(n/30.44);return[m<24?`Dans ${m} mois`:`Dans ${Math.round(m/12)} ans`,false]};
  const to=o=>o<1e6?Math.max(1,Math.round(o/1e3))+" Ko":(o/1e6).toFixed(1).replace(".",",")+" Mo";
  const dt=x=>x?new Date(x).toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}):"—";
  const ERR=e=>({connexion_requise:"Votre connexion a expiré : reconnectez-vous depuis l'Espace membre."})[e&&e.code]||"L'opération n'a pas abouti. Merci de réessayer.";
  const V={accueil:$("esp-accueil"),echanges:$("esp-echanges"),seances:$("esp-seances"),echeances:$("esp-echeances"),membres:$("esp-membres"),documents:$("esp-documents"),registre:$("esp-registre"),fiche:$("esp-fiche")};
  let E=null,vue="echeances",ECH=[],OBL=[],MBR=[],DOC=[],edit=null;
  $("esp-onglets").addEventListener("click",ev=>{const b=ev.target.closest("button[data-v]");if(b)montre(b.dataset.v)});
  function montre(v){if(v!=="seances"&&window.VIE)VIE.arrete();vue=v;$("esp-onglets").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));Object.entries(V).forEach(([k,el])=>el.hidden=k!==v);({echanges:()=>VIE.dessX(V.echanges),seances:()=>VIE.dessS(V.seances),registre:()=>VIE.dessR(V.registre),echeances:dessE,membres:dessM,documents:dessD,fiche:dessF,accueil:dessA})[v]()}
  const nomDe=id=>{const m=MBR.find(x=>x.membre===id);return m?[m.nom,m.prenom].filter(Boolean).join(" "):""};
  async function ouvre(slug){const neuf=E!==slug;if(neuf){E=slug;edit=null;vue="accueil";ECH=OBL=MBR=DOC=[]}$("esp-onglets").querySelector('[data-v="seances"]').hidden=!VIE.avecSeances(slug);
    const oid=ORG[slug],pv=PRV[slug],carte=oid&&document.getElementById("o-"+oid),dr=carte&&carte.querySelector(".dr img"),p=pv&&PROV.find(x=>x.id===pv);
    $("esp-emb").innerHTML=dr?`<img class="drap" src="${dr.getAttribute("src")}" alt="">`:p?`<img class="emb" src="img/embleme-${p.emb}.png" alt="">`:`<img class="sceau" src="img/logo.png" alt="">`;
    $("esp-sous").textContent="";V[vue].innerHTML=`<p class="ges-vide">Chargement…</p>`;montre(vue);
    try{const[e,o,m,d]=await Promise.all([PGRA.rest(`/rest/v1/echeances?espace=eq.${slug}&order=le.asc,heure.asc.nullsfirst`),PGRA.rest(`/rest/v1/obligations_constitutionnelles?espace=eq.${slug}&order=ordre.asc`),PGRA.rest("/rest/v1/rpc/membres_espace",{m:"POST",b:{e:slug}}),PGRA.rest(`/rest/v1/documents_espace?espace=eq.${slug}&order=depose_le.desc`)]);
      if(E!==slug)return;ECH=e;OBL=o;MBR=m;DOC=d;await VIE.charge(slug,m);if(E!==slug)return;if(neuf)vue="accueil";sous();montre(vue)}catch(er){V[vue].innerHTML=`<p class="ges-vide">${ERR(er)}</p>`}}
  function sous(){const a=ECH.filter(x=>!x.accomplie_le),p=a[0];
    $("esp-sous").textContent=`${MBR.length} membre${MBR.length>1?"s":""} · `+(p?`Prochaine échéance : ${p.titre}, le ${jour(p.le).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}`:"Aucune échéance à venir")}

  /* échéances */
  const carteE=x=>{const d=jour(x.le),[c,r]=compte(x.le),faite=!!x.accomplie_le;
    return`<article class="echc cadre${!faite&&r?" retard":""}${faite?" faite":""}" data-id="${x.id}"><div class="ech-date"><b>${d.getDate()}</b><span>${MO[d.getMonth()]}</span><small>${d.getFullYear()}</small></div>
    <div><h4>${esc(x.titre)}</h4><p class="ech-meta"><span class="statut ${x.nature}">${NAT[x.nature]}</span>${x.article?`<span>${esc(x.article)}</span>`:""}${x.rythme_mois?`<span>${ryT(x.rythme_mois)}</span>`:""}${x.heure?`<span>${x.heure.slice(0,5).replace(":"," h ")}</span>`:""}</p>
    <p class="ech-compte">${faite?`Accomplie le ${dt(x.accomplie_le)}${x.accomplie_par&&nomDe(x.accomplie_par)?" par "+esc(nomDe(x.accomplie_par)):""}`:`${c} · ${longue(x.le)}`}</p>${x.precisions?`<p class="ech-prec">${esc(x.precisions)}</p>`:""}
    <div class="ges-actions">${faite?`<button type="button" class="btn" data-a="rouvrir">Rouvrir</button>`:`<button type="button" class="btn p" data-a="faite">Marquer comme accomplie</button><button type="button" class="btn" data-a="modif">Modifier</button>`}<button type="button" class="btn" data-a="suppr">Supprimer</button><span class="ges-msg"></span></div></div></article>`};
  const formE=x=>`<form class="ges-form cadre" id="esp-form" novalidate><h4 style="margin:0;font:400 20px Staatliches,Impact,sans-serif;letter-spacing:.06em">${x&&x.id?"Modifier l'échéance":"Nouvelle échéance"}</h4>
    <label class="ges-champ" style="display:grid;gap:6px"><span>Intitulé</span><input name="titre" value="${esc(x&&x.titre||"")}" autocomplete="off"></label>
    <div class="ges-deux"><label class="ges-champ" style="display:grid;gap:6px"><span>Date</span><input name="le" type="date" value="${x&&x.le||""}"></label><label class="ges-champ" style="display:grid;gap:6px"><span>Heure (facultatif)</span><input name="heure" type="time" value="${x&&x.heure?x.heure.slice(0,5):""}"></label></div>
    <div class="ges-deux"><label class="ges-champ" style="display:grid;gap:6px"><span>Nature</span><select name="nature">${Object.entries(NAT).map(([k,t])=>`<option value="${k}"${(x&&x.nature||"seance")===k?" selected":""}>${t}</option>`).join("")}</select></label>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Rythme</span><select name="rythme">${RY.map(([n,t])=>`<option value="${n}"${(x&&x.rythme_mois||0)===n?" selected":""}>${t}</option>`).join("")}</select></label></div>
    <label class="ges-champ" style="display:grid;gap:6px"><span>Référence constitutionnelle (facultatif)</span><input name="article" list="esp-arts" value="${esc(x&&x.article||"")}" autocomplete="off"><datalist id="esp-arts">${[...new Set(OBL.map(o=>o.article))].map(a=>`<option value="${esc(a)}">`).join("")}</datalist></label>
    <label class="ges-champ" style="display:grid;gap:6px"><span>Précisions (facultatif)</span><textarea name="precisions">${esc(x&&x.precisions||"")}</textarea></label>
    <div class="ges-actions"><button class="btn p" type="submit">Enregistrer</button><button class="btn" type="button" data-a="annule">Annuler</button></div><div class="ges-retour"></div></form>`;
  function dessE(){const a=ECH.filter(x=>!x.accomplie_le),f=ECH.filter(x=>x.accomplie_le).sort((x,y)=>y.le.localeCompare(x.le));
    V.echeances.innerHTML=(edit?formE(edit):"")+`<div class="ges-barre"><button type="button" class="btn p" data-a="nouv"${edit?" hidden":""}>Nouvelle échéance</button><span class="ges-msg">${a.length} à venir</span></div>
      ${a.length?`<div class="ech-liste">${a.map(carteE).join("")}</div>`:`<p class="ges-vide">Aucune échéance à venir.</p>`}
      ${f.length?`<details class="ech-faites"><summary>Échéances accomplies (${f.length})</summary><div class="ech-liste">${f.map(carteE).join("")}</div></details>`:""}
      ${OBL.length?`<details class="esp-oblig" open><summary>Dispositions de la Constitution à suivre (${OBL.length})</summary><div class="oblig-l">${OBL.map((o,i)=>`<div class="oblig cadre"><span class="art">${esc(o.article)}</span><blockquote>${esc(o.texte)}</blockquote><button type="button" class="btn" data-a="oblig" data-i="${i}">En faire une échéance</button></div>`).join("")}</div></details>`:""}`;
    if(edit){const t=V.echeances.querySelector('#esp-form [name="titre"]');t.focus();V.echeances.querySelector("#esp-form").scrollIntoView({block:"center"})}}
  V.echeances.addEventListener("click",async ev=>{const b=ev.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,card=b.closest(".echc"),x=card&&ECH.find(y=>y.id===card.dataset.id),m=card&&card.querySelector(".ges-msg");
    if(a==="nouv"){edit={};return dessE()}if(a==="annule"){edit=null;return dessE()}
    if(a==="oblig"){const o=OBL[+b.dataset.i];edit={nature:"obligation",article:o.article};return dessE()}
    if(a==="modif"){edit=Object.assign({},x);return dessE()}
    if(a==="suppr"&&b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer la suppression";return}
    b.disabled=true;
    try{if(a==="faite"){const n={accomplie_le:new Date().toISOString(),accomplie_par:PGRA.uid()};await PGRA.rest("/rest/v1/echeances?id=eq."+x.id,{m:"PATCH",b:n});Object.assign(x,n);
          if(x.rythme_mois){const[s]=await PGRA.rest("/rest/v1/echeances?select=*",{m:"POST",b:{espace:E,titre:x.titre,le:plusMois(x.le,x.rythme_mois),heure:x.heure,nature:x.nature,article:x.article,rythme_mois:x.rythme_mois,precisions:x.precisions},h:{Prefer:"return=representation"}});ECH.push(s);ECH.sort((p,q)=>p.le.localeCompare(q.le))}}
        if(a==="rouvrir"){await PGRA.rest("/rest/v1/echeances?id=eq."+x.id,{m:"PATCH",b:{accomplie_le:null,accomplie_par:null}});x.accomplie_le=x.accomplie_par=null}
        if(a==="suppr"){await PGRA.rest("/rest/v1/echeances?id=eq."+x.id,{m:"DELETE"});ECH=ECH.filter(y=>y.id!==x.id)}
        sous();dessE()}catch(er){if(m)m.textContent=ERR(er);b.disabled=false}});
  V.echeances.addEventListener("submit",async ev=>{ev.preventDefault();const f=ev.target,r=f.querySelector(".ges-retour"),b=f.querySelector('button[type="submit"]');
    const d={titre:f.titre.value.trim(),le:f.le.value,heure:f.heure.value||null,nature:f.nature.value,rythme_mois:+f.rythme.value||null,article:f.article.value.trim()||null,precisions:f.precisions.value.trim()||null};
    if(!d.titre){r.innerHTML=`<p class="ges-msg err">Indiquez l'intitulé de l'échéance.</p>`;return}if(!d.le){r.innerHTML=`<p class="ges-msg err">Indiquez la date de l'échéance.</p>`;return}
    b.disabled=true;try{if(edit&&edit.id){await PGRA.rest("/rest/v1/echeances?id=eq."+edit.id,{m:"PATCH",b:d});Object.assign(ECH.find(y=>y.id===edit.id),d)}
      else{const[s]=await PGRA.rest("/rest/v1/echeances?select=*",{m:"POST",b:Object.assign({espace:E},d),h:{Prefer:"return=representation"}});ECH.push(s)}
      ECH.sort((p,q)=>p.le.localeCompare(q.le)||(p.heure||"").localeCompare(q.heure||""));edit=null;sous();dessE()}catch(er){r.innerHTML=`<p class="ges-msg err">${ERR(er)}</p>`;b.disabled=false}});

  /* membres */
  function dessM(){V.membres.innerHTML=MBR.length?`<div class="membres-l">${MBR.map((x,i)=>`<div class="membre cadre${x.bannierette?" avec-bn":""}" data-id="${x.membre}">${x.bannierette?`<button type="button" class="mb-bn" data-i="${i}" aria-label="Voir la Banniérette de ${esc([x.nom,x.prenom].filter(Boolean).join(" ")||"ce membre")}"><img alt=""></button>`:""}<b>${esc([x.nom,x.prenom].filter(Boolean).join(" ")||"Membre")}</b>${x.fonction?`<span class="fct">${esc(x.fonction)}</span>`:""}${x.responsable?`<span class="statut en_examen resp">Responsable</span>`:""}
      ${ESTADMIN?`<form novalidate><input type="text" name="fonction" value="${esc(x.fonction||"")}" placeholder="Fonction" aria-label="Fonction"><label><input type="checkbox" name="responsable"${x.responsable?" checked":""}>Responsable de l'espace</label><div class="ges-actions"><button class="btn" type="submit">Enregistrer</button><span class="ges-msg"></span></div></form>`:""}</div>`).join("")}</div>`:`<p class="ges-vide">Aucun membre.</p>`;V.membres.querySelectorAll(".mb-bn").forEach(b=>BNV.rend(b.querySelector("img"),MBR[+b.dataset.i].bannierette,150))}
  V.membres.addEventListener("click",ev=>{const b=ev.target.closest(".mb-bn");if(!b)return;const x=MBR[+b.dataset.i];BNV.ouvre(x.bannierette,[x.nom,x.prenom].filter(Boolean).join(" "),x.fonction||"")});
  V.membres.addEventListener("submit",async ev=>{ev.preventDefault();const f=ev.target,c=f.closest(".membre"),x=MBR.find(y=>y.membre===c.dataset.id),m=f.querySelector(".ges-msg"),d={fonction:f.fonction.value.trim()||null,responsable:f.responsable.checked};
    try{await PGRA.rest(`/rest/v1/acces_espaces?membre=eq.${x.membre}&espace=eq.${E}`,{m:"PATCH",b:d});Object.assign(x,d);dessM()}catch(er){m.textContent=ERR(er)}});

  /* documents */
  function dessD(){V.documents.innerHTML=`<form class="ges-form cadre" id="esp-doc" novalidate><h4 style="margin:0;font:400 20px Staatliches,Impact,sans-serif;letter-spacing:.06em">Déposer un document</h4>
      <div class="ges-deux"><label class="ges-champ" style="display:grid;gap:6px"><span>Titre</span><input name="titre" autocomplete="off"></label><label class="ges-champ" style="display:grid;gap:6px"><span>Échéance liée (facultatif)</span><select name="echeance"><option value="">Aucune</option>${ECH.map(x=>`<option value="${x.id}">${esc(x.titre)} · ${dt(x.le)}</option>`).join("")}</select></label></div>
      <label class="ges-champ" style="display:grid;gap:6px"><span>Fichier</span><input name="fichier" type="file"></label>
      <div class="ges-actions"><button class="btn p" type="submit">Déposer</button></div><div class="ges-retour"></div></form>
    ${DOC.length?`<table class="ges-table"><thead><tr><th>Titre</th><th>Fichier</th><th>Échéance</th><th>Déposé le</th><th></th></tr></thead><tbody>${DOC.map(d=>{const e=ECH.find(x=>x.id===d.echeance);return`<tr data-id="${d.id}"><td>${esc(d.titre)}</td><td>${esc(d.nom||"")} <span class="ges-msg">${to(d.taille||0)}</span></td><td>${e?esc(e.titre):"—"}</td><td>${dt(d.depose_le)}${nomDe(d.depose_par)?" · "+esc(nomDe(d.depose_par)):""}</td><td><div class="ges-actions"><button type="button" class="btn" data-a="ouvrir">Ouvrir</button><button type="button" class="btn" data-a="suppr">Supprimer</button></div></td></tr>`}).join("")}</tbody></table>`:`<p class="ges-vide">Aucun document pour l'instant.</p>`}`}
  V.documents.addEventListener("submit",async ev=>{ev.preventDefault();const f=ev.target,r=f.querySelector(".ges-retour"),b=f.querySelector('button[type="submit"]'),x=f.fichier.files[0],t=f.titre.value.trim()||(x&&x.name)||"";
    if(!x){r.innerHTML=`<p class="ges-msg err">Choisissez un fichier.</p>`;return}if(x.size>52428800){r.innerHTML=`<p class="ges-msg err">Le fichier doit faire moins de 50 Mo.</p>`;return}
    b.disabled=true;r.innerHTML=`<p class="ges-msg">Dépôt…</p>`;
    try{const id=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)),nom=(x.name||"document").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w.\-]+/g,"_").slice(-80),ch=`${E}/${id}/${nom}`;
      await PGRA.televerse("espaces",ch,x);const[d]=await PGRA.rest("/rest/v1/documents_espace?select=*",{m:"POST",b:{espace:E,titre:t,chemin:ch,nom:x.name,taille:x.size,type:x.type||null,echeance:f.echeance.value||null},h:{Prefer:"return=representation"}});
      DOC.unshift(d);dessD()}catch(er){r.innerHTML=`<p class="ges-msg err">${ERR(er)}</p>`;b.disabled=false}});
  V.documents.addEventListener("click",async ev=>{const b=ev.target.closest("[data-a]");if(!b)return;const tr=b.closest("tr"),d=DOC.find(y=>y.id===tr.dataset.id);
    if(b.dataset.a==="ouvrir"){const w=window.open("","_blank");try{const[u]=await PGRA.signe("espaces",[d.chemin],600);if(w)w.location=u;else location.href=u}catch(er){if(w)w.close()}return}
    if(b.dataset.ok!=="1"){b.dataset.ok="1";b.textContent="Confirmer";return}
    b.disabled=true;try{await PGRA.efface("espaces",[d.chemin]);await PGRA.rest("/rest/v1/documents_espace?id=eq."+d.id,{m:"DELETE"});DOC=DOC.filter(y=>y.id!==d.id);dessD()}catch(er){b.disabled=false}});

  /* fiche de l'institution (reprise telle quelle de la page Institutions) */
  /* Accueil de l'espace : l'essentiel d'un coup d'œil */
  function dessA(){const T=VIE.aTraiter(),ouv=VIE.ouverte(),A=ECH.filter(x=>!x.accomplie_le),r=MBR.filter(m=>m.responsable);
    const carte=(ic,t,corps,v,bt,cls)=>`<article class="esp-c cadre${cls?" "+cls:""}"><div class="esp-ch"><span class="esp-ic">${ic}</span><h4>${t}</h4></div><div class="esp-cc">${corps}</div>${v?`<button type="button" class="btn${cls==="urgent"?" p":""}" data-va="${v}">${bt}</button>`:""}</article>`;
    const I={tr:'<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',se:'<svg viewBox="0 0 24 24"><path d="M12 3l9 5H3zM5 10h2v7H5zm6 0h2v7h-2zm6 0h2v7h-2zM3 19h18v2H3z" fill="currentColor"/></svg>',ec:'<svg viewBox="0 0 24 24"><path d="M4 5h16v15H4zM4 9h16M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',mb:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 5.5a3 3 0 1 1 0 5.6M17 14c2.4.6 4 2.8 4 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',dc:'<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z M14 3v4h4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',pp:'<svg viewBox="0 0 24 24"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',co:'<svg viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 9h8M8 13h8M8 17h5" stroke="currentColor" stroke-width="1.6"/></svg>'};
    let h=`<div class="esp-acc">`;
    if(ouv)h+=carte(I.se,"Séance en cours",`<p class="esp-big">${esc(ouv.titre||"Séance")}</p><p>La séance est ouverte : vous pouvez la rejoindre.</p>`,"seances","Rejoindre la séance","urgent large");
    h+=carte(I.tr,"À traiter",T.length?`<p class="esp-big">${T.length}</p><ul>${T.slice(0,3).map(x=>`<li>${esc(x.objet)}</li>`).join("")}</ul>`:`<p class="esp-big">0</p><p>Rien à traiter pour le moment.</p>`,"echanges",T.length?"Traiter les demandes":"Demandes et rapports",T.length?"urgent":"");
    h+=carte(I.ec,"Prochaines échéances",A.length?`<ul class="esp-ech">${A.slice(0,3).map(x=>{const[c,rt]=compte(x.le);return`<li${rt?' class="retard"':""}><b>${esc(x.titre)}</b><span>${c}</span></li>`}).join("")}</ul>`:`<p>Aucune échéance à venir.</p>`,"echeances","Toutes les échéances");
    if(VIE.avecSeances(E)&&!ouv)h+=carte(I.se,"Séances","<p>Préparer une séance, son ordre du jour et ses temps de parole.</p>","seances","Les séances");
    h+=carte(I.mb,"Membres",`<p class="esp-big">${MBR.length}</p>${r.length?`<p>Responsable : ${esc(r.map(m=>[m.nom,m.prenom].filter(Boolean).join(" ")).join(", "))}</p>`:""}`,"membres","Voir les membres");
    h+=carte(I.dc,"Documents",DOC.length?`<ul>${DOC.slice(0,3).map(d=>`<li>${esc(d.titre||d.nom)}</li>`).join("")}</ul>`:"<p>Aucun document déposé.</p>","documents","Les documents");
    if(!PRV[E])h+=carte(I.pp,"Page publique","<p>Publier une actualité ou un texte sur la page publique de l'institution.</p>","fiche","Publier");
    if(OBL.length)h+=`<details class="esp-c esp-obl cadre large"><summary><span class="esp-ic">${I.co}</span><h4>Ce que la Constitution vous demande (${OBL.length})</h4></summary><ul>${OBL.map(o=>`<li><b>${esc(o.article)}</b> ${esc(o.texte)}</li>`).join("")}</ul></details>`;
    V.accueil.innerHTML=h+`</div>`}
  V.accueil.addEventListener("click",ev=>{const b=ev.target.closest("[data-va]");if(b)montre(b.dataset.va)});
  function dessF(){const r=MBR.filter(m=>m.responsable),moi=PGRA.uid(),peut=MBR.some(m=>m.membre===moi)&&(!r.length||r.some(m=>m.membre===moi));
    if(window.PUB)PUB.interne(E,V.fiche,peut)}
  return{ouvre,montre,vue:k=>V[k],vueCourante:()=>vue,redessine:()=>montre(vue)}})();


$("saut").addEventListener("click",e=>{e.preventDefault();const h=document.querySelector(".page.vue h1")||$("pages");h.setAttribute("tabindex","-1");h.focus({preventScroll:true});h.scrollIntoView({block:"center"})});

/* ---------- discours (exemple) ---------- */
const toast=t=>{const e=$("toast");e.textContent=t;e.classList.add("vu");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("vu"),2400)};
$("lire-d").addEventListener("click",()=>toast("La vidéo du discours sera lue ici."));
$("partage-d").addEventListener("click",()=>{const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Lien du discours copié."),()=>toast(u))});
$("texte-d").addEventListener("click",()=>toast("Le texte en PDF sera téléchargeable ici."));
document.querySelectorAll(".chap button").forEach((b,i)=>b.addEventListener("click",()=>{document.querySelector(".barre .pist b").style.width=[0,24,52,78][i]+"%";document.querySelectorAll(".chap button").forEach(x=>x.classList.toggle("on",x===b))}));

/* ---------- lancement : musique au démarrage ---------- */
const ecran=$("lancement"),son=$("son");
/* l'ouverture se joue une fois par visite (onglet) : ensuite, les pages s'ouvrent directement */
const dejaVu=document.documentElement.classList.contains("lance-vu");try{sessionStorage.setItem("pgr_lance","1")}catch(e){}
if(dejaVu){ecran.classList.add("part","fini");document.body.classList.add("ouvert")}else{
let ctxA=null,buf=null,etat=0,echec=false;
const fin=()=>{removeEventListener("pointerdown",reveil);removeEventListener("keydown",reveil)};
const parHtml=()=>{if(etat)return;etat=1;try{son.currentTime=0;const pr=son.play();if(pr&&pr.then)pr.then(()=>{etat=2;fin()}).catch(()=>{etat=0});else{etat=2;fin()}}catch(e){etat=0}};
const jouer=()=>{if(etat)return;if(!ctxA||echec)return parHtml();if(!buf||ctxA.state!=="running")return;etat=2;fin();try{const s=ctxA.createBufferSource();s.buffer=buf;s.connect(ctxA.destination);s.start(0)}catch(e){etat=0;echec=true;parHtml()}};
const reveil=()=>{if(etat===2)return fin();if(ctxA&&!echec&&ctxA.state!=="running")ctxA.resume().then(jouer).catch(()=>{});else jouer()};
try{ctxA=new (window.AudioContext||window.webkitAudioContext)();fetch("lancement.mp3").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ctxA.decodeAudioData(b,d=>{buf=d;jouer()},()=>{echec=true;jouer()})).catch(()=>{echec=true;jouer()})}catch(e){ctxA=null}
addEventListener("pointerdown",reveil);addEventListener("keydown",reveil);
jouer();
setTimeout(()=>{ecran.classList.add("part");document.body.classList.add("ouvert");setTimeout(()=>ecran.classList.add("fini"),1400)},2600);}
}

/* Partager ma Banniérette : image officielle (banniérette, nom, rang, fonctions) + lien du site */
(function(){const B=document.getElementById("moi-bn-part");if(!B)return;const msg=t=>{document.getElementById("moi-bn-msg").textContent=t||""};
 const nomMoi=()=>(document.getElementById("co-nom")||{}).textContent||"";const charge=u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=u});
 const lignes=(x,t,max)=>{const w=t.split(" "),L=[];let c="";for(const m of w){const e=c?c+" "+m:m;if(x.measureText(e).width>max&&c){L.push(c);c=m}else c=e}if(c)L.push(c);return L};
 async function image(){const z=document.getElementById("moi-bn");const etat=window.MOI&&MOI.maBanniere?MOI.maBanniere():null;if(!etat||!window.BN)throw new Error("pas_de_banniere");
  const L=BN.libelle(etat),nom=nomMoi(),W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  try{await document.fonts.load("400 40px Staatliches");await document.fonts.load("400 40px Gelasio")}catch(e){}
  /* fond : écrin bleu nuit */
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0d1a52");g.addColorStop(.55,"#000931");g.addColorStop(1,"#00041a");x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(W/2,470,40,W/2,470,520);g.addColorStop(0,"rgba(214,176,92,.30)");g.addColorStop(1,"rgba(214,176,92,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="rgba(217,196,140,.75)";x.lineWidth=2;x.strokeRect(26,26,W-52,H-52);x.strokeStyle="rgba(217,196,140,.3)";x.strokeRect(38,38,W-76,H-76);
  x.fillStyle="#d9c48c";for(const[px,py]of[[32,32],[W-32,32],[32,H-32],[W-32,H-32]]){x.save();x.translate(px,py);x.rotate(Math.PI/4);x.fillRect(-7,-7,14,14);x.restore()}
  /* la banniérette, telle quelle */
  const u=await BN.vignette(etat,520),bi=await charge(u),bh=640,bw=bh*bi.width/bi.height;x.save();x.shadowColor="rgba(0,0,0,.6)";x.shadowBlur=40;x.shadowOffsetY=24;x.drawImage(bi,(W-bw)/2,80,bw,bh);x.restore();
  /* textes */
  x.textAlign="center";x.fillStyle="#fffcf5";x.font="400 60px Gelasio, Georgia, serif";let y=820;for(const l of lignes(x,nom,W-160)){x.fillText(l,W/2,y);y+=68}
  y+=18;x.font="400 34px Staatliches, Impact, sans-serif";const a="RANG "+L.rang,b=L.nom.toUpperCase();const wa=x.measureText(a).width+60,wb=x.measureText(b).width+60,tw=wa+wb,x0=(W-tw)/2;
  x.fillStyle="#000931";x.fillRect(x0,y-46,tw,66);x.strokeStyle="#d9c48c";x.lineWidth=2;x.strokeRect(x0-5,y-51,tw+10,76);x.fillStyle="rgba(217,196,140,.6)";x.fillRect(x0+wa,y-40,1.5,54);
  x.fillStyle="#d9c48c";x.fillText(a,x0+wa/2,y);x.fillStyle="#fff3cf";x.fillText(b,x0+wa+wb/2,y);
  y+=74;x.font="italic 32px Gelasio, Georgia, serif";x.fillStyle="#d9c48c";x.fillText("« "+L.appellation+" »",W/2,y);
  y+=60;x.font="400 30px Gelasio, Georgia, serif";x.fillStyle="#efe6d3";for(const f of L.fonctions){for(const l of lignes(x,f,W-180)){x.fillText(l,W/2,y);y+=40}y+=8}
  x.font="400 26px Staatliches, Impact, sans-serif";x.fillStyle="rgba(217,196,140,.85)";x.fillText("PARTI GLORIEUX ROCHERÉRISTE  ·  PARTI-GLORIEUX-ROCHERERISTE.FR",W/2,H-70);
  return await new Promise(ok=>c.toBlob(ok,"image/png"))}
 B.addEventListener("click",async()=>{B.disabled=true;msg("Préparation de l'image…");
  try{const bl=await image(),nom=(nomMoi()||"banniérette").replace(/[^A-Za-zÀ-ÿ0-9 -]/g,"").trim(),f=new File([bl],"Banniérette "+nom+".png",{type:"image/png"});
   const lien=location.origin.includes("parti-glorieux-rochereriste")?location.origin+"/":"https://parti-glorieux-rochereriste.fr/";
   if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:"Parti Glorieux Rocherériste",text:"Ma Banniérette du Parti Glorieux Rocherériste — "+lien});msg("")}
   else{const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
     try{await navigator.clipboard.writeText(lien)}catch(e){}msg("L'image est téléchargée, et le lien du site est copié : vous pouvez les envoyer ensemble.")}}
  catch(e){if(e&&e.name==="AbortError")msg("");else{console.warn("partage",e);msg("Le partage n'a pas pu se faire. Réessayez.")}}
  finally{B.disabled=false}})})();
