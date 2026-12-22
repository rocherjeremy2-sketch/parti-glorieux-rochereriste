// fabriqué par outils/donnees.py : ne pas modifier à la main
export default {
 "version": "2026-12-22",
 "themes": [
  {
   "id": "heritage",
   "questionnaire": "philosophie",
   "nom": "L’héritage et la réinvention",
   "situation": "La halle du marché a deux cents ans. Elle menace de s’effondrer.",
   "demande": "Que faut-il en faire ?",
   "visions": [
    {
     "id": "reinventer",
     "nom": "Réinventer",
     "phrase": "Chaque génération a le droit de tout repenser : l’avenir ne doit rien aux habitudes du passé.",
     "reponse": "La remplacer par un lieu neuf, pensé pour la vie d’aujourd’hui.",
     "valeur": 0.0,
     "motif": "une flèche vers le ciel"
    },
    {
     "id": "reformer",
     "nom": "Réformer",
     "phrase": "On garde ce qui marche, on change ce qui ne marche plus : le progrès se fait pas à pas.",
     "reponse": "La consolider, et changer seulement ce qui ne sert plus.",
     "valeur": 0.3333,
     "motif": "un escalier"
    },
    {
     "id": "transmettre",
     "nom": "Transmettre",
     "phrase": "Ce que nous avons reçu des générations passées, nous le devons aux générations futures : nous en sommes les gardiens.",
     "reponse": "La réparer sans rien y changer, pour ceux qui viendront après nous.",
     "valeur": 0.6667,
     "motif": "un flambeau"
    },
    {
     "id": "restaurer",
     "nom": "Restaurer",
     "phrase": "Le pays a perdu en chemin ce qui faisait sa grandeur : il faut le retrouver et le relever.",
     "reponse": "Lui rendre sa splendeur d’origine, que le temps lui a fait perdre.",
     "valeur": 1.0,
     "motif": "un fût brisé que l’on relève"
    },
    {
     "id": "heriter_refonder",
     "nom": "Hériter pour refonder",
     "phrase": "Nous sommes les héritiers d’une longue histoire et de nos ancêtres ; c’est sur cet héritage que nous refondons entièrement l’État et la société.",
     "reponse": "Garder ses pierres et son nom, pour y fonder tout autre chose.",
     "valeur": 0.3333,
     "double": [
      "transmettre",
      "reinventer"
     ],
     "motif": "le flambeau et la flèche, tour à tour"
    }
   ],
   "prox": {
    "reinventer": {
     "reinventer": 100,
     "reformer": 50,
     "transmettre": 10,
     "restaurer": 0,
     "heriter_refonder": 55
    },
    "reformer": {
     "reinventer": 50,
     "reformer": 100,
     "transmettre": 55,
     "restaurer": 25,
     "heriter_refonder": 52.5
    },
    "transmettre": {
     "reinventer": 10,
     "reformer": 55,
     "transmettre": 100,
     "restaurer": 70,
     "heriter_refonder": 55
    },
    "restaurer": {
     "reinventer": 0,
     "reformer": 25,
     "transmettre": 70,
     "restaurer": 100,
     "heriter_refonder": 35
    },
    "heriter_refonder": {
     "reinventer": 55,
     "reformer": 52.5,
     "transmettre": 55,
     "restaurer": 35,
     "heriter_refonder": 100
    }
   },
   "parti": "heriter_refonder"
  },
  {
   "id": "nation_monde",
   "questionnaire": "philosophie",
   "nom": "La nation et le monde",
   "situation": "Des savants découvrent une source d’énergie sans fin. Toutes les nations la veulent.",
   "demande": "Que doit faire le pays ?",
   "visions": [
    {
     "id": "monde",
     "nom": "Le monde",
     "phrase": "Nous sommes d’abord des êtres humains : les grands défis se relèvent ensemble, au-delà des frontières.",
     "reponse": "La partager : elle doit profiter à l’humanité entière.",
     "valeur": 0.0,
     "motif": "un globe"
    },
    {
     "id": "union",
     "nom": "L’union des peuples",
     "phrase": "Les nations voisines sont plus fortes unies : elles mettent en commun une part de leur souveraineté pour peser ensemble.",
     "reponse": "S’allier à ses voisins pour la maîtriser ensemble.",
     "valeur": 0.25,
     "motif": "deux anneaux unis"
    },
    {
     "id": "nation",
     "nom": "La nation",
     "phrase": "La nation est notre maison commune : un pays doit rester maître de son destin.",
     "reponse": "La développer chez lui, et ne dépendre de personne.",
     "valeur": 0.5,
     "motif": "l’hexagone"
    },
    {
     "id": "neutralite",
     "nom": "La neutralité",
     "phrase": "Un pays sage reste à l’écart des querelles du monde : il commerce avec tous, ne s’allie à personne et se défend lui-même.",
     "reponse": "Commercer avec tous, et rester à l’écart de la querelle.",
     "valeur": 0.75,
     "motif": "un cercle fermé"
    },
    {
     "id": "imperiale",
     "nom": "La vision impériale",
     "phrase": "Tout pour la nation : elle doit être la première, imposer son rang et étendre son ordre au-delà de ses frontières, comme Rome en son temps.",
     "reponse": "La maîtriser le premier, et fixer les règles du monde.",
     "valeur": 1.0,
     "motif": "l’aigle aux ailes ouvertes"
    }
   ],
   "prox": {
    "monde": {
     "monde": 100,
     "union": 65,
     "nation": 15,
     "neutralite": 15,
     "imperiale": 10
    },
    "union": {
     "monde": 65,
     "union": 100,
     "nation": 35,
     "neutralite": 20,
     "imperiale": 20
    },
    "nation": {
     "monde": 15,
     "union": 35,
     "nation": 100,
     "neutralite": 60,
     "imperiale": 65
    },
    "neutralite": {
     "monde": 15,
     "union": 20,
     "nation": 60,
     "neutralite": 100,
     "imperiale": 25
    },
    "imperiale": {
     "monde": 10,
     "union": 20,
     "nation": 65,
     "neutralite": 25,
     "imperiale": 100
    }
   },
   "parti": "imperiale"
  },
  {
   "id": "unite_territoires",
   "questionnaire": "philosophie",
   "nom": "L’unité et les territoires",
   "situation": "En montagne, la neige ferme parfois les écoles. Des parents demandent un autre calendrier.",
   "demande": "Qui doit en décider ?",
   "visions": [
    {
     "id": "unite",
     "nom": "L’unité",
     "phrase": "Une nation, une loi : les mêmes règles partout garantissent l’égalité et la cohésion du pays.",
     "reponse": "Le pays, avec le même calendrier pour tous ses enfants.",
     "valeur": 0.0,
     "motif": "un seul bloc"
    },
    {
     "id": "decentralisation",
     "nom": "La décentralisation",
     "phrase": "Le pays reste un, mais confie aux régions et aux communes ce qu’elles font mieux de près.",
     "reponse": "Le pays pour la règle, et la région pour l’adapter à ses hivers.",
     "valeur": 0.3333,
     "motif": "un centre et ses six relais"
    },
    {
     "id": "territoires",
     "nom": "Les territoires",
     "phrase": "Chaque territoire a son caractère : il doit décider largement de ce qui le concerne.",
     "reponse": "Chaque territoire, selon ses saisons et ses habitants.",
     "valeur": 0.6667,
     "motif": "une mosaïque de pierres"
    },
    {
     "id": "federation",
     "nom": "La fédération",
     "phrase": "Les territoires sont maîtres chez eux et s’unissent librement pour ce qu’ils font mieux ensemble.",
     "reponse": "Chaque province, par ses propres lois : le pays ne s’en mêle pas.",
     "valeur": 1.0,
     "motif": "quatre pierres liées"
    },
    {
     "id": "unite_provinces",
     "nom": "L’unité et les provinces",
     "phrase": "Le pays est un seul corps, tenu par une seule tête ; ses provinces gardent leur caractère et décident de ce qui les touche.",
     "reponse": "La province pour ses écoles, et une seule tête pour le pays.",
     "valeur": 0.3333,
     "double": [
      "unite",
      "territoires"
     ],
     "motif": "le bloc et la mosaïque, tour à tour"
    }
   ],
   "prox": {
    "unite": {
     "unite": 100,
     "decentralisation": 55,
     "territoires": 20,
     "federation": 5,
     "unite_provinces": 60
    },
    "decentralisation": {
     "unite": 55,
     "decentralisation": 100,
     "territoires": 60,
     "federation": 30,
     "unite_provinces": 57.5
    },
    "territoires": {
     "unite": 20,
     "decentralisation": 60,
     "territoires": 100,
     "federation": 70,
     "unite_provinces": 60
    },
    "federation": {
     "unite": 5,
     "decentralisation": 30,
     "territoires": 70,
     "federation": 100,
     "unite_provinces": 37.5
    },
    "unite_provinces": {
     "unite": 60,
     "decentralisation": 57.5,
     "territoires": 60,
     "federation": 37.5,
     "unite_provinces": 100
    }
   },
   "parti": "unite_provinces"
  },
  {
   "id": "etat",
   "questionnaire": "philosophie",
   "nom": "La place de l’État",
   "situation": "L’usine de la vallée va fermer. Un concurrent veut racheter ses machines.",
   "demande": "Que doit faire l’État ?",
   "visions": [
    {
     "id": "autonome",
     "nom": "La société autonome",
     "phrase": "Les gens savent s’organiser : familles, associations, coopératives et communes font vivre le pays mieux qu’un bureau lointain.",
     "reponse": "S’effacer : les ouvriers et les habitants la reprendront ensemble.",
     "valeur": 0.0,
     "motif": "trois alvéoles serrées"
    },
    {
     "id": "gardien",
     "nom": "L’État gardien",
     "phrase": "L’État protège nos vies, nos biens et nos frontières ; pour le reste, il laisse chacun libre d’entreprendre et de vivre.",
     "reponse": "Faire respecter la loi, et rien de plus : chacun reste libre.",
     "valeur": 0.2,
     "motif": "une tour de garde"
    },
    {
     "id": "regulateur",
     "nom": "L’État régulateur",
     "phrase": "Le marché crée la richesse ; l’État fixe des règles justes et veille à ce que personne ne triche.",
     "reponse": "Vérifier que la vente est honnête, puis laisser jouer la concurrence.",
     "valeur": 0.4,
     "motif": "une balance"
    },
    {
     "id": "protecteur",
     "nom": "L’État protecteur",
     "phrase": "Personne ne doit rester seul face à la maladie, au chômage ou à la vieillesse : l’État garantit à chacun l’essentiel.",
     "reponse": "Protéger chaque ouvrier : un revenu, des soins, une formation.",
     "valeur": 0.6,
     "motif": "un toit au-dessus d’un foyer"
    },
    {
     "id": "organisateur",
     "nom": "L’État organisateur",
     "phrase": "L’État trace le plan : il dirige les grandes industries et oriente l’économie vers le bien de tous.",
     "reponse": "La reprendre, et la diriger selon un plan, pour le bien de tous.",
     "valeur": 0.8,
     "motif": "neuf blocs bien rangés"
    },
    {
     "id": "puissance",
     "nom": "L’État puissance",
     "phrase": "Un État fort ne se contente pas de distribuer : il tient les secteurs stratégiques et les fonctions souveraines, et s’en sert pour rendre le pays plus grand.",
     "reponse": "La reprendre, et s’en servir pour rendre le pays plus puissant.",
     "valeur": 1.0,
     "motif": "la foudre"
    }
   ],
   "prox": {
    "autonome": {
     "autonome": 100,
     "gardien": 75,
     "regulateur": 45,
     "protecteur": 20,
     "organisateur": 5,
     "puissance": 0
    },
    "gardien": {
     "autonome": 75,
     "gardien": 100,
     "regulateur": 65,
     "protecteur": 25,
     "organisateur": 10,
     "puissance": 15
    },
    "regulateur": {
     "autonome": 45,
     "gardien": 65,
     "regulateur": 100,
     "protecteur": 65,
     "organisateur": 40,
     "puissance": 30
    },
    "protecteur": {
     "autonome": 20,
     "gardien": 25,
     "regulateur": 65,
     "protecteur": 100,
     "organisateur": 65,
     "puissance": 30
    },
    "organisateur": {
     "autonome": 5,
     "gardien": 10,
     "regulateur": 40,
     "protecteur": 65,
     "organisateur": 100,
     "puissance": 70
    },
    "puissance": {
     "autonome": 0,
     "gardien": 15,
     "regulateur": 30,
     "protecteur": 30,
     "organisateur": 70,
     "puissance": 100
    }
   },
   "parti": "puissance"
  },
  {
   "id": "decision",
   "questionnaire": "philosophie",
   "nom": "Qui décide ?",
   "situation": "Ouvrir une école, fixer un impôt, signer la paix : chaque jour, un pays doit choisir.",
   "demande": "Qui doit trancher ?",
   "visions": [
    {
     "id": "directe",
     "nom": "La démocratie directe",
     "phrase": "Le pouvoir appartient au peuple : il ne le prête pas, il l’exerce lui-même.",
     "reponse": "Les citoyens eux-mêmes : ils votent, et leur vote fait la loi.",
     "valeur": 0.0,
     "motif": "une assemblée de citoyens"
    },
    {
     "id": "representative",
     "nom": "La démocratie représentative",
     "phrase": "Les citoyens choisissent des représentants, qui prennent le temps d’étudier, de débattre et de décider en leur nom.",
     "reponse": "Des élus, qui prennent le temps d’étudier, de débattre et de voter.",
     "valeur": 0.25,
     "motif": "un hémicycle"
    },
    {
     "id": "thymocratie",
     "nom": "La Thymocratie",
     "phrase": "Le pouvoir revient aux plus méritants : à ceux qui ont prouvé leur valeur, leur courage et leur sens de l’honneur.",
     "reponse": "Ceux qui ont prouvé leur valeur et leur sens de l’honneur.",
     "valeur": 0.5,
     "motif": "une palme"
    },
    {
     "id": "autorite",
     "nom": "L’autorité d’un dirigeant",
     "phrase": "Un pays a besoin d’une tête : un dirigeant, choisi pour sa valeur, reçoit l’autorité, décide et répond de ses choix.",
     "reponse": "Un seul chef, qui décide, commande et répond de ses choix.",
     "valeur": 0.75,
     "motif": "un bâton de commandement",
     "en2027": {
      "nom": "L’autorité d’un chef",
      "phrase": "Un pays a besoin d’une tête : un chef, choisi pour sa valeur, reçoit l’autorité, décide et répond de ses choix."
     }
    },
    {
     "id": "dynastie",
     "nom": "La dynastie",
     "phrase": "Le pouvoir se transmet dans une lignée, élevée pour servir le pays au-delà des querelles et du temps d’une vie.",
     "reponse": "Un souverain, préparé dès l’enfance, puis son héritier après lui.",
     "valeur": 1.0,
     "motif": "une couronne"
    },
    {
     "id": "diarchie",
     "nom": "La diarchie",
     "phrase": "Au peuple ce qui touche sa vie, au dirigeant dynastique la défense et le rang du pays : deux pouvoirs, chacun à sa place.",
     "reponse": "Le peuple pour ce qui touche sa vie, une dynastie pour la défense.",
     "valeur": 0.5,
     "double": [
      "directe",
      "dynastie"
     ],
     "motif": "l’assemblée et la couronne, tour à tour",
     "en2027": {
      "phrase": "Au peuple ce qui touche sa vie, à une dynastie la défense et le rang du pays : deux pouvoirs, chacun à sa place."
     }
    }
   ],
   "prox": {
    "directe": {
     "directe": 100,
     "representative": 55,
     "thymocratie": 20,
     "autorite": 15,
     "dynastie": 5,
     "diarchie": 52.5
    },
    "representative": {
     "directe": 55,
     "representative": 100,
     "thymocratie": 45,
     "autorite": 25,
     "dynastie": 15,
     "diarchie": 35
    },
    "thymocratie": {
     "directe": 20,
     "representative": 45,
     "thymocratie": 100,
     "autorite": 50,
     "dynastie": 40,
     "diarchie": 30
    },
    "autorite": {
     "directe": 15,
     "representative": 25,
     "thymocratie": 50,
     "autorite": 100,
     "dynastie": 70,
     "diarchie": 42.5
    },
    "dynastie": {
     "directe": 5,
     "representative": 15,
     "thymocratie": 40,
     "autorite": 70,
     "dynastie": 100,
     "diarchie": 52.5
    },
    "diarchie": {
     "directe": 52.5,
     "representative": 35,
     "thymocratie": 30,
     "autorite": 42.5,
     "dynastie": 52.5,
     "diarchie": 100
    }
   },
   "parti": "diarchie"
  },
  {
   "id": "individu_communaute",
   "questionnaire": "philosophie",
   "nom": "L’individu et la communauté",
   "situation": "Un jeune homme hésite entre partir vivre loin et reprendre l’atelier de ses parents.",
   "demande": "Que lui dites-vous ?",
   "visions": [
    {
     "id": "individu",
     "nom": "L’individu souverain",
     "phrase": "Chaque personne est maîtresse de sa vie : aucun groupe n’a le droit de choisir à sa place.",
     "reponse": "Fais ce que tu veux : ta vie n’appartient qu’à toi.",
     "valeur": 0.0,
     "motif": "une pierre seule, polie"
    },
    {
     "id": "personne",
     "nom": "La personne",
     "phrase": "Chacun est unique, et chacun ne s’accomplit qu’avec les autres : ses liens, il les choisit et les honore.",
     "reponse": "Choisis librement, et garde les liens qui comptent pour toi.",
     "valeur": 0.25,
     "motif": "une personne dans le cercle des siens"
    },
    {
     "id": "citoyen",
     "nom": "Le citoyen",
     "phrase": "Au-dessus de nos origines et de nos appartenances, nous sommes tous citoyens, égaux devant la même loi et liés par les mêmes devoirs.",
     "reponse": "Où que tu vives, tu es citoyen : mêmes droits, mêmes devoirs.",
     "valeur": 0.5,
     "motif": "une porte ouverte sur la cité"
    },
    {
     "id": "communaute",
     "nom": "La communauté d’abord",
     "phrase": "On se construit dans sa famille, son métier, son pays, envers lesquels on a des devoirs.",
     "reponse": "Reste auprès des tiens : c’est à eux qu’on se doit d’abord.",
     "valeur": 0.75,
     "motif": "trois anneaux noués"
    },
    {
     "id": "collectif",
     "nom": "Le collectif",
     "phrase": "Seul, on ne peut rien ; à plusieurs, on peut tout : le bien de tous passe avant la réussite de quelques-uns.",
     "reponse": "Mets l’atelier en commun : à plusieurs, rien n’est trop lourd.",
     "valeur": 1.0,
     "motif": "un mur de briques"
    }
   ],
   "prox": {
    "individu": {
     "individu": 100,
     "personne": 65,
     "citoyen": 45,
     "communaute": 15,
     "collectif": 5
    },
    "personne": {
     "individu": 65,
     "personne": 100,
     "citoyen": 50,
     "communaute": 55,
     "collectif": 25
    },
    "citoyen": {
     "individu": 45,
     "personne": 50,
     "citoyen": 100,
     "communaute": 45,
     "collectif": 50
    },
    "communaute": {
     "individu": 15,
     "personne": 55,
     "citoyen": 45,
     "communaute": 100,
     "collectif": 50
    },
    "collectif": {
     "individu": 5,
     "personne": 25,
     "citoyen": 50,
     "communaute": 50,
     "collectif": 100
    }
   },
   "parti": "communaute"
  },
  {
   "id": "merite_egalite",
   "questionnaire": "philosophie",
   "nom": "Le mérite et l’égalité",
   "situation": "C’est la fin de l’année : l’entreprise a gagné bien plus que prévu.",
   "demande": "À qui doit revenir ce gain ?",
   "visions": [
    {
     "id": "egalite",
     "nom": "L’égalité",
     "phrase": "Une société juste garde des conditions de vie proches : nul ne manque de rien, nul n’a trop.",
     "reponse": "À tous, à parts égales : chacun a mis la main à la pâte.",
     "valeur": 0.0,
     "motif": "trois piliers de même hauteur"
    },
    {
     "id": "equite",
     "nom": "L’équité",
     "phrase": "Des écarts, oui, s’ils profitent aussi aux plus modestes : la réussite des uns doit élever tout le monde.",
     "reponse": "À tous, avec des écarts, si les plus modestes y gagnent aussi.",
     "valeur": 0.25,
     "motif": "trois mesures sous une même poutre"
    },
    {
     "id": "merite",
     "nom": "Le mérite",
     "phrase": "La carrière ouverte aux talents : chacun a les mêmes chances de prouver sa valeur, et la nation honore ceux qui l’ont prouvée.",
     "reponse": "À ceux qui l’ont mérité, si tous ont eu les mêmes chances.",
     "valeur": 0.5,
     "motif": "une couronne de laurier"
    },
    {
     "id": "reussite",
     "nom": "La libre réussite",
     "phrase": "Chacun garde le fruit de son travail et de ses risques : c’est la liberté d’entreprendre qui crée la richesse.",
     "reponse": "À ceux qui ont pris les risques : sans eux, il n’y aurait rien.",
     "valeur": 0.75,
     "motif": "trois piliers qui montent"
    },
    {
     "id": "rang",
     "nom": "Le rang",
     "phrase": "Chacun a sa place, et plus on est haut, plus on doit : une société tient quand chacun sert dignement à son rang.",
     "reponse": "À chacun selon son rang : plus on est haut, plus on doit.",
     "valeur": 1.0,
     "motif": "trois chevrons"
    }
   ],
   "prox": {
    "egalite": {
     "egalite": 100,
     "equite": 65,
     "merite": 25,
     "reussite": 5,
     "rang": 5
    },
    "equite": {
     "egalite": 65,
     "equite": 100,
     "merite": 50,
     "reussite": 30,
     "rang": 10
    },
    "merite": {
     "egalite": 25,
     "equite": 50,
     "merite": 100,
     "reussite": 60,
     "rang": 30
    },
    "reussite": {
     "egalite": 5,
     "equite": 30,
     "merite": 60,
     "reussite": 100,
     "rang": 15
    },
    "rang": {
     "egalite": 5,
     "equite": 10,
     "merite": 30,
     "reussite": 15,
     "rang": 100
    }
   },
   "parti": "merite"
  },
  {
   "id": "liberte_ordre",
   "questionnaire": "philosophie",
   "nom": "La liberté et l’ordre",
   "situation": "Chaque soir d’été, on fait la fête au bord de la rivière. Des voisins n’en dorment plus.",
   "demande": "Que faut-il faire ?",
   "visions": [
    {
     "id": "liberte",
     "nom": "La liberté",
     "phrase": "Mieux vaut un peu de désordre qu’une vie sous surveillance : la liberté ne se négocie pas.",
     "reponse": "Laisser vivre la fête : mieux vaut un peu de bruit qu’une ville muette.",
     "valeur": 0.0,
     "motif": "un chemin qui file"
    },
    {
     "id": "droit",
     "nom": "L’État de droit",
     "phrase": "Ma liberté s’arrête où commence celle des autres, et la loi, la même pour tous, en trace la limite.",
     "reponse": "Appliquer la loi, la même pour tous, et laisser un juge trancher.",
     "valeur": 0.25,
     "motif": "un code ouvert"
    },
    {
     "id": "moeurs",
     "nom": "Les mœurs",
     "phrase": "Un peuple qui a des mœurs n’a guère besoin de gendarmes : l’ordre naît des familles, de l’éducation et de la conscience.",
     "reponse": "Se parler entre voisins : le respect s’apprend, il ne se décrète pas.",
     "valeur": 0.5,
     "motif": "la flamme du foyer"
    },
    {
     "id": "ordre_fr",
     "nom": "L’ordre à la française",
     "phrase": "L’ordre, mais à la française : des règles claires que chacun respecte, une autorité qui tient, et l’esprit du pays qui demeure.",
     "reponse": "Garder la fête, avec une règle claire et une autorité qui tient.",
     "valeur": 0.75,
     "motif": "un jardin à la française"
    },
    {
     "id": "discipline",
     "nom": "La discipline",
     "phrase": "Des règles fermes, appliquées sans faiblesse : c’est la discipline qui rend un peuple fort et paisible.",
     "reponse": "Fixer une heure, et une amende pour tous ceux qui la dépassent.",
     "valeur": 1.0,
     "motif": "cinq barres droites"
    }
   ],
   "prox": {
    "liberte": {
     "liberte": 100,
     "droit": 65,
     "moeurs": 25,
     "ordre_fr": 20,
     "discipline": 5
    },
    "droit": {
     "liberte": 65,
     "droit": 100,
     "moeurs": 40,
     "ordre_fr": 40,
     "discipline": 25
    },
    "moeurs": {
     "liberte": 25,
     "droit": 40,
     "moeurs": 100,
     "ordre_fr": 55,
     "discipline": 45
    },
    "ordre_fr": {
     "liberte": 20,
     "droit": 40,
     "moeurs": 55,
     "ordre_fr": 100,
     "discipline": 70
    },
    "discipline": {
     "liberte": 5,
     "droit": 25,
     "moeurs": 45,
     "ordre_fr": 70,
     "discipline": 100
    }
   },
   "parti": "ordre_fr"
  },
  {
   "id": "role",
   "questionnaire": "president",
   "nom": "Son rôle",
   "situation": "Le nouveau président prend ses fonctions.",
   "demande": "Quel est son premier devoir ?",
   "visions": [
    {
     "id": "arbitre",
     "nom": "L’arbitre",
     "phrase": "Au-dessus des partis, il veille au respect des règles et à la continuité des institutions, et laisse le gouvernement gouverner.",
     "reponse": "Veiller aux règles, et laisser le gouvernement gouverner.",
     "valeur": 0.0
    },
    {
     "id": "serviteur",
     "nom": "Le serviteur",
     "phrase": "Le dirigeant est le premier serviteur du peuple : il fait ce que les citoyens ont décidé, ni plus ni moins.",
     "reponse": "Faire ce que les citoyens ont voté, ni plus ni moins.",
     "valeur": 0.25
    },
    {
     "id": "gestionnaire",
     "nom": "Le gestionnaire",
     "phrase": "Un pays se dirige avec compétence et rigueur : des comptes justes, des services qui marchent, des promesses tenues au centime près.",
     "reponse": "Tenir les comptes et faire marcher les services publics.",
     "valeur": 0.5
    },
    {
     "id": "capitaine",
     "nom": "Le capitaine",
     "phrase": "Il fixe le cap et tient la barre : un pays a besoin d’un dirigeant qui décide vraiment.",
     "reponse": "Fixer le cap, tenir la barre et décider lui-même.",
     "valeur": 0.75
    },
    {
     "id": "consul",
     "nom": "Le Consul",
     "phrase": "À la manière napoléonienne, il commande, réorganise l’État et bâtit des institutions qui dureront des siècles.",
     "reponse": "Refaire l’État, et bâtir des institutions qui dureront.",
     "valeur": 1.0
    }
   ],
   "prox": {
    "arbitre": {
     "arbitre": 100,
     "serviteur": 35,
     "gestionnaire": 45,
     "capitaine": 20,
     "consul": 10
    },
    "serviteur": {
     "arbitre": 35,
     "serviteur": 100,
     "gestionnaire": 40,
     "capitaine": 25,
     "consul": 15
    },
    "gestionnaire": {
     "arbitre": 45,
     "serviteur": 40,
     "gestionnaire": 100,
     "capitaine": 40,
     "consul": 30
    },
    "capitaine": {
     "arbitre": 20,
     "serviteur": 25,
     "gestionnaire": 40,
     "capitaine": 100,
     "consul": 75
    },
    "consul": {
     "arbitre": 10,
     "serviteur": 15,
     "gestionnaire": 30,
     "capitaine": 75,
     "consul": 100
    }
   },
   "parti": "consul"
  },
  {
   "id": "lien",
   "questionnaire": "president",
   "nom": "Son lien avec les citoyens",
   "situation": "Une grande réforme divise le pays.",
   "demande": "Que doit faire le président ?",
   "visions": [
    {
     "id": "direct",
     "nom": "Le lien direct",
     "phrase": "Il s’adresse directement aux citoyens et les consulte souvent par référendum : entre le peuple et lui, aucun intermédiaire.",
     "reponse": "Parler aux citoyens, puis les consulter par référendum.",
     "valeur": 0.0
    },
    {
     "id": "parlement",
     "nom": "Le Parlement",
     "phrase": "Il agit avec le Parlement, où siègent les représentants de toute la diversité du pays.",
     "reponse": "La confier au Parlement, qui la débat, la corrige et la vote.",
     "valeur": 0.3333
    },
    {
     "id": "corps",
     "nom": "Les corps intermédiaires",
     "phrase": "Il écoute ceux qui font vivre le pays : métiers, syndicats, associations et maires sont ses relais auprès de chacun.",
     "reponse": "Réunir métiers, syndicats et maires jusqu’à trouver un accord.",
     "valeur": 0.6667
    },
    {
     "id": "confiance",
     "nom": "La confiance",
     "phrase": "Les citoyens le choisissent, puis lui font confiance : il agit pendant son mandat et sera jugé sur ses actes.",
     "reponse": "Décider : il a été élu pour cela, on le jugera à la fin.",
     "valeur": 1.0
    }
   ],
   "prox": {
    "direct": {
     "direct": 100,
     "parlement": 20,
     "corps": 35,
     "confiance": 35
    },
    "parlement": {
     "direct": 20,
     "parlement": 100,
     "corps": 55,
     "confiance": 45
    },
    "corps": {
     "direct": 35,
     "parlement": 55,
     "corps": 100,
     "confiance": 30
    },
    "confiance": {
     "direct": 35,
     "parlement": 45,
     "corps": 30,
     "confiance": 100
    }
   },
   "parti": "direct"
  },
  {
   "id": "temps",
   "questionnaire": "president",
   "nom": "Son rapport au temps",
   "situation": "Le pays ne peut payer qu’un seul grand projet.",
   "demande": "Lequel le président doit-il choisir ?",
   "visions": [
    {
     "id": "present",
     "nom": "Le temps présent",
     "phrase": "Il répond d’abord aux difficultés que les citoyens vivent aujourd’hui : le quotidien n’attend pas.",
     "reponse": "Celui qui soulage les gens dès cet hiver : le quotidien n’attend pas.",
     "valeur": 0.0
    },
    {
     "id": "mandat",
     "nom": "Le temps du mandat",
     "phrase": "Un mandat, un bilan : il agit dans le temps que les citoyens lui confient, puis rend la place.",
     "reponse": "Celui qu’il achèvera pendant son mandat, et dont il rendra compte.",
     "valeur": 0.3333
    },
    {
     "id": "temps_long",
     "nom": "Le temps long",
     "phrase": "Il prépare le pays pour les décennies à venir, même au prix de choix mal compris sur le moment.",
     "reponse": "Celui dont nos enfants verront les fruits dans trente ans.",
     "valeur": 0.6667
    },
    {
     "id": "continuite",
     "nom": "La continuité",
     "phrase": "La politique de la nation ne s’interrompt pas : chaque dirigeant reçoit l’État, l’améliore et le transmet, avec une vision de plusieurs générations.",
     "reponse": "Celui qui continue l’œuvre commencée par ses prédécesseurs.",
     "valeur": 1.0
    }
   ],
   "prox": {
    "present": {
     "present": 100,
     "mandat": 60,
     "temps_long": 15,
     "continuite": 5
    },
    "mandat": {
     "present": 60,
     "mandat": 100,
     "temps_long": 30,
     "continuite": 10
    },
    "temps_long": {
     "present": 15,
     "mandat": 30,
     "temps_long": 100,
     "continuite": 75
    },
    "continuite": {
     "present": 5,
     "mandat": 10,
     "temps_long": 75,
     "continuite": 100
    }
   },
   "parti": "continuite"
  },
  {
   "id": "figure",
   "questionnaire": "president",
   "nom": "Sa figure",
   "situation": "C’est la fête nationale. Tout le pays regarde le président.",
   "demande": "Comment doit-il se montrer ?",
   "visions": [
    {
     "id": "proximite",
     "nom": "La proximité",
     "phrase": "Il reste un citoyen parmi les autres, simple et accessible : il vit comme ceux qu’il dirige.",
     "reponse": "Au milieu des familles, comme l’un des leurs.",
     "valeur": 0.0
    },
    {
     "id": "sobriete",
     "nom": "La sobriété",
     "phrase": "Peu importe l’apparat : il se fait discret et laisse parler son travail.",
     "reponse": "Discrètement : quelques mots, puis le travail.",
     "valeur": 0.25
    },
    {
     "id": "tribun",
     "nom": "Le tribun",
     "phrase": "Il porte la voix du peuple : sa parole soulève les foules et réveille le pays.",
     "reponse": "Devant la foule, avec un discours qui réveille le pays.",
     "valeur": 0.5
    },
    {
     "id": "incarnation",
     "nom": "L’incarnation",
     "phrase": "Il incarne le pays avec solennité et garde de la hauteur : en lui, la nation se reconnaît.",
     "reponse": "Droit et solennel, car il incarne le pays tout entier.",
     "valeur": 0.75
    },
    {
     "id": "sacre",
     "nom": "Le sacre",
     "phrase": "Le pouvoir suprême a quelque chose de sacré : celui qui le porte est consacré, au-dessus des hommes.",
     "reponse": "Au-dessus des hommes, comme un roi le jour de son sacre.",
     "valeur": 1.0
    }
   ],
   "prox": {
    "proximite": {
     "proximite": 100,
     "sobriete": 55,
     "tribun": 50,
     "incarnation": 15,
     "sacre": 5
    },
    "sobriete": {
     "proximite": 55,
     "sobriete": 100,
     "tribun": 15,
     "incarnation": 25,
     "sacre": 15
    },
    "tribun": {
     "proximite": 50,
     "sobriete": 15,
     "tribun": 100,
     "incarnation": 40,
     "sacre": 20
    },
    "incarnation": {
     "proximite": 15,
     "sobriete": 25,
     "tribun": 40,
     "incarnation": 100,
     "sacre": 75
    },
    "sacre": {
     "proximite": 5,
     "sobriete": 15,
     "tribun": 20,
     "incarnation": 75,
     "sacre": 100
    }
   },
   "parti": "incarnation"
  },
  {
   "id": "parole",
   "questionnaire": "president",
   "nom": "Sa parole",
   "situation": "Le président avait fait des promesses. Depuis, la situation a changé.",
   "demande": "Que doit-il faire ?",
   "visions": [
    {
     "id": "programme",
     "nom": "Lié par son programme",
     "phrase": "Élu sur un programme, il doit l’appliquer point par point et en rendre compte : une promesse est un contrat.",
     "reponse": "Appliquer son programme point par point : c’est un contrat.",
     "valeur": 0.0
    },
    {
     "id": "transparence",
     "nom": "La transparence",
     "phrase": "Le pouvoir n’a rien à cacher : il explique tout, rend tout public, et chacun peut vérifier.",
     "reponse": "Tout montrer, chiffres compris, et laisser chacun vérifier.",
     "valeur": 0.25
    },
    {
     "id": "sacree",
     "nom": "La parole sacrée",
     "phrase": "La parole du dirigeant est sacrée : il doit être irréprochable en tout, et ce qu’il dit doit être vrai en tout temps.",
     "reponse": "Tenir parole dans tous les cas : ce qu’il a dit est sacré.",
     "valeur": 0.5
    },
    {
     "id": "jugement",
     "nom": "Libre de juger",
     "phrase": "On l’élit pour son jugement : quand la situation change, il doit pouvoir changer de cap.",
     "reponse": "Changer de cap s’il le faut, et l’assumer devant tous.",
     "valeur": 0.75
    },
    {
     "id": "raison_etat",
     "nom": "La raison d’État",
     "phrase": "Gouverner, c’est parfois se taire : pour protéger le pays, le dirigeant garde ses secrets et pèse chacun de ses mots.",
     "reponse": "Faire ce qui protège le pays, même s’il doit en taire les raisons.",
     "valeur": 1.0
    }
   ],
   "prox": {
    "programme": {
     "programme": 100,
     "transparence": 65,
     "sacree": 55,
     "jugement": 20,
     "raison_etat": 5
    },
    "transparence": {
     "programme": 65,
     "transparence": 100,
     "sacree": 50,
     "jugement": 30,
     "raison_etat": 0
    },
    "sacree": {
     "programme": 55,
     "transparence": 50,
     "sacree": 100,
     "jugement": 30,
     "raison_etat": 5
    },
    "jugement": {
     "programme": 20,
     "transparence": 30,
     "sacree": 30,
     "jugement": 100,
     "raison_etat": 55
    },
    "raison_etat": {
     "programme": 5,
     "transparence": 0,
     "sacree": 5,
     "jugement": 55,
     "raison_etat": 100
    }
   },
   "parti": "sacree"
  }
 ],
 "ordres": {
  "toscan": {
   "nom": "Toscan",
   "idee": "Garder, transmettre, vivre près des siens."
  },
  "dorique": {
   "nom": "Dorique",
   "idee": "La même loi et la même voix pour tous."
  },
  "ionique": {
   "nom": "Ionique",
   "idee": "La liberté de chacun, les droits de tous."
  },
  "corinthien": {
   "nom": "Corinthien",
   "idee": "Un État fort, l’effort et le mérite."
  },
  "composite": {
   "nom": "Composite",
   "idee": "Des idées prises de plusieurs côtés."
  }
 },
 "portraits": [
  {
   "id": "gardien",
   "idee": "Garder et transmettre",
   "chapiteau": "toscan",
   "texte": "Pour vous, une société est un héritage fragile : chacun y a sa place et ses devoirs, et le transmet à son tour. Vous acceptez de changer lentement, pourvu que ce qui a fait ses preuves soit conservé.",
   "colonne": {
    "heritage": "transmettre",
    "nation_monde": "neutralite",
    "unite_territoires": "decentralisation",
    "etat": "gardien",
    "decision": "dynastie",
    "individu_communaute": "communaute",
    "merite_egalite": "rang",
    "liberte_ordre": "moeurs"
   },
   "phrase": "Chacun reçoit un héritage, en prend soin, puis le transmet."
  },
  {
   "id": "enracine",
   "idee": "Décider près de chez soi",
   "chapiteau": "toscan",
   "texte": "Pour vous, la vie commune se construit d’abord près de chez soi : la famille, le métier, la commune. Vous acceptez des règles différentes d’un lieu à l’autre, pourvu que les décisions restent proches des habitants.",
   "colonne": {
    "heritage": "transmettre",
    "nation_monde": "neutralite",
    "unite_territoires": "territoires",
    "etat": "autonome",
    "decision": "directe",
    "individu_communaute": "communaute",
    "merite_egalite": "equite",
    "liberte_ordre": "moeurs"
   },
   "phrase": "La vie commune commence par la famille, le métier et la commune."
  },
  {
   "id": "civique",
   "idee": "La même loi pour tous",
   "chapiteau": "dorique",
   "texte": "Pour vous, être libre, c’est prendre part aux affaires communes, sous une même loi pour tous. Vous acceptez des devoirs envers la collectivité, pourvu que chaque citoyen y ait la même voix.",
   "colonne": {
    "heritage": "reformer",
    "nation_monde": "nation",
    "unite_territoires": "unite",
    "etat": "protecteur",
    "decision": "representative",
    "individu_communaute": "citoyen",
    "merite_egalite": "equite",
    "liberte_ordre": "droit"
   },
   "phrase": "Être libre, c’est prendre part aux affaires communes."
  },
  {
   "id": "athenien",
   "idee": "Le peuple décide",
   "chapiteau": "dorique",
   "texte": "Pour vous, le pouvoir appartient au peuple, qui doit décider lui-même, comme dans l’Athènes antique. Vous acceptez des décisions plus lentes, pourvu qu’elles viennent directement des citoyens.",
   "colonne": {
    "heritage": "reformer",
    "nation_monde": "nation",
    "unite_territoires": "federation",
    "etat": "regulateur",
    "decision": "directe",
    "individu_communaute": "citoyen",
    "merite_egalite": "egalite",
    "liberte_ordre": "liberte"
   },
   "phrase": "Le pouvoir appartient aux citoyens : c’est à eux de trancher."
  },
  {
   "id": "egalitaire",
   "idee": "Réduire les écarts",
   "chapiteau": "dorique",
   "texte": "Pour vous, une société se juge à la place qu’elle fait aux plus modestes, et c’est à l’État de réduire les écarts. Vous acceptez qu’il soit très présent, pourvu que les conditions de vie de tous restent proches.",
   "colonne": {
    "heritage": "reformer",
    "nation_monde": "union",
    "unite_territoires": "unite",
    "etat": "organisateur",
    "decision": "representative",
    "individu_communaute": "collectif",
    "merite_egalite": "egalite",
    "liberte_ordre": "droit"
   },
   "phrase": "Une société se juge à la place qu’elle fait aux plus modestes."
  },
  {
   "id": "liberal",
   "idee": "La liberté d’abord",
   "chapiteau": "ionique",
   "texte": "Pour vous, la liberté de chacun passe en premier, et l’État est là d’abord pour la protéger. Vous acceptez des écarts entre les personnes, pourvu que chacune reste libre de ses choix.",
   "colonne": {
    "heritage": "reformer",
    "nation_monde": "union",
    "unite_territoires": "decentralisation",
    "etat": "gardien",
    "decision": "representative",
    "individu_communaute": "individu",
    "merite_egalite": "reussite",
    "liberte_ordre": "liberte"
   },
   "phrase": "Chacun choisit sa vie, et l’État est là pour protéger ce choix."
  },
  {
   "id": "universaliste",
   "idee": "Les mêmes droits partout",
   "chapiteau": "ionique",
   "texte": "Pour vous, les êtres humains forment une seule communauté, et les grands problèmes se règlent ensemble, au-delà des frontières. Vous acceptez qu’un pays décide moins seul, pourvu que les mêmes droits vaillent partout.",
   "colonne": {
    "heritage": "reinventer",
    "nation_monde": "monde",
    "unite_territoires": "decentralisation",
    "etat": "regulateur",
    "decision": "representative",
    "individu_communaute": "personne",
    "merite_egalite": "equite",
    "liberte_ordre": "droit"
   },
   "phrase": "Les êtres humains forment une seule communauté, au-delà des frontières."
  },
  {
   "id": "batisseur",
   "idee": "Un État fort pour bâtir",
   "chapiteau": "corinthien",
   "texte": "Pour vous, un pays a besoin d’un État fort, d’un ordre clair et d’un effort commun pour bâtir et durer. Vous acceptez davantage de discipline, pourvu que le mérite soit reconnu et que le pays avance.",
   "colonne": {
    "heritage": "reinventer",
    "nation_monde": "nation",
    "unite_territoires": "unite",
    "etat": "puissance",
    "decision": "autorite",
    "individu_communaute": "communaute",
    "merite_egalite": "merite",
    "liberte_ordre": "discipline"
   },
   "phrase": "L’ordre, le mérite et l’effort commun font avancer un pays."
  }
 ],
 "partage": {
  "id": "partage",
  "chapiteau": "composite",
  "texte": "Pour vous, aucune famille d’idées n’a raison sur tout : votre colonne prend à plusieurs d’entre elles. Vous acceptez de tenir ensemble des idées que l’on oppose souvent, pourvu que chacune vous paraisse juste.",
  "idee": "Plusieurs idées à la fois",
  "phrase": "Aucune famille d’idées n’a raison sur tout : vous prenez à plusieurs."
 },
 "presidents": [
  {
   "id": "arbitre",
   "signe": "la balance",
   "idee": "Au-dessus des partis",
   "texte": "Vous voulez un président placé au-dessus des partis, qui veille aux règles et laisse le gouvernement et le Parlement conduire la politique.",
   "colonne": {
    "role": "arbitre",
    "lien": "parlement",
    "temps": "mandat",
    "figure": "sobriete",
    "parole": "transparence"
   },
   "phrase": "Il veille aux règles.",
   "voeu": "Vous voulez un président au-dessus des partis, qui veille aux règles."
  },
  {
   "id": "capitaine",
   "signe": "le gouvernail",
   "idee": "Il fixe le cap",
   "texte": "Vous voulez un président qui fixe le cap, tranche lui-même, entraîne le pays par sa parole et répond de ses choix.",
   "colonne": {
    "role": "capitaine",
    "lien": "confiance",
    "temps": "mandat",
    "figure": "tribun",
    "parole": "jugement"
   },
   "phrase": "Il tranche lui-même.",
   "voeu": "Vous voulez un président qui fixe le cap et tranche lui-même."
  },
  {
   "id": "garant",
   "signe": "la flamme",
   "idee": "Il incarne le pays",
   "texte": "Vous voulez un président qui incarne la continuité du pays et veille sur ce qui doit durer, avec la solennité de sa fonction.",
   "colonne": {
    "role": "arbitre",
    "lien": "corps",
    "temps": "continuite",
    "figure": "incarnation",
    "parole": "sacree"
   },
   "phrase": "Il veille sur ce qui doit durer.",
   "voeu": "Vous voulez un président qui incarne le pays et ce qui doit durer."
  },
  {
   "id": "porte_voix",
   "signe": "l’urne",
   "idee": "Il suit les citoyens",
   "texte": "Vous voulez un président qui consulte souvent les citoyens, vit comme eux et applique fidèlement ce qu’ils ont décidé.",
   "colonne": {
    "role": "serviteur",
    "lien": "direct",
    "temps": "present",
    "figure": "proximite",
    "parole": "programme"
   },
   "phrase": "Il applique ce qu’ils décident.",
   "voeu": "Vous voulez un président qui applique ce que les citoyens décident."
  },
  {
   "id": "conciliateur",
   "signe": "le rameau d’olivier",
   "idee": "Il rassemble",
   "texte": "Vous voulez un président proche des gens, qui réunit ceux que tout oppose, trouve un accord, puis fait marcher le pays.",
   "colonne": {
    "role": "gestionnaire",
    "lien": "corps",
    "temps": "present",
    "figure": "proximite",
    "parole": "transparence"
   },
   "phrase": "Il réunit ceux que tout oppose.",
   "voeu": "Vous voulez un président qui réunit ceux que tout oppose."
  },
  {
   "id": "visionnaire",
   "signe": "la sphère armillaire",
   "idee": "Il voit loin",
   "texte": "Vous voulez un président qui regarde loin et engage lui-même le pays dans de grands projets, pour les décennies à venir.",
   "colonne": {
    "role": "consul",
    "lien": "confiance",
    "temps": "temps_long",
    "figure": "incarnation",
    "parole": "jugement"
   },
   "phrase": "Il engage de grands projets.",
   "voeu": "Vous voulez un président qui voit loin et engage de grands projets."
  }
 ],
 "lecture": [
  {
   "de": 70,
   "a": 100,
   "mot": "proche"
  },
  {
   "de": 40,
   "a": 69,
   "mot": "en partie"
  },
  {
   "de": 0,
   "a": 39,
   "mot": "éloignée"
  }
 ]
};
