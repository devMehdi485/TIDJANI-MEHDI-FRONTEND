// Donnees simulees pour le blog 2iE
// Ces donnees remplacent une base de donnees pour le prototype UI

export interface Article {
  id: number;
  titre: string;
  extrait: string;
  contenu: string;
  auteur: string;
  avatarAuteur: string;
  image: string;
  categorie: string;
  datePublication: string;
  tempsLecture: string;
}

export interface Commentaire {
  id: number;
  articleId: number;
  auteur: string;
  avatar: string;
  contenu: string;
  date: string;
}

export interface Categorie {
  nom: string;
  nombre: number;
}

export const categories: Categorie[] = [
  { nom: "Genie Civil", nombre: 4 },
  { nom: "Eau et Assainissement", nombre: 3 },
  { nom: "Energie", nombre: 2 },
  { nom: "Environnement", nombre: 3 },
  { nom: "Vie Etudiante", nombre: 2 },
  { nom: "Technologie", nombre: 3 },
];

export const articles: Article[] = [
  {
    id: 1,
    titre: "Les defis de la gestion de l'eau en Afrique de l'Ouest",
    extrait:
      "Une analyse approfondie des enjeux lies a la gestion des ressources en eau dans la region ouest-africaine et les solutions innovantes proposees par les chercheurs du 2iE.",
    contenu: `La gestion de l'eau en Afrique de l'Ouest reste un defi majeur pour les populations et les gouvernements. Avec une croissance demographique rapide et les effets du changement climatique, les ressources en eau sont de plus en plus sollicitees.

Au 2iE, nos equipes de recherche travaillent sur des solutions innovantes pour repondre a ces defis. Parmi les pistes explorees, on retrouve les systemes de collecte des eaux de pluie, les technologies de traitement des eaux usees adaptees au contexte africain, et les modeles de gouvernance participative de l'eau.

Le professeur Amadou Hama Maiga, expert en hydraulique, souligne que "la formation d'ingenieurs competents est la cle pour relever ces defis. C'est la mission que nous poursuivons au quotidien au 2iE."

Les projets en cours incluent la mise en place de stations de traitement de l'eau a faible cout dans plusieurs communautes rurales du Burkina Faso, du Mali et du Niger. Ces installations utilisent des materiaux locaux et des technologies adaptees, ce qui facilite leur maintenance par les communautes elles-memes.

En parallele, les travaux sur la modelisation des ressources en eau souterraine permettent de mieux comprendre la dynamique des nappes phreatiques et d'optimiser leur exploitation pour l'irrigation et l'approvisionnement en eau potable.`,
    auteur: "Dr. Amadou Hama Maiga",
    avatarAuteur: "/images/blog/avatar-prof1.jpg",
    image: "/images/blog/article-water.jpg",
    categorie: "Eau et Assainissement",
    datePublication: "15 Fevrier 2026",
    tempsLecture: "8 min",
  },
  {
    id: 2,
    titre: "Energie solaire : le Burkina Faso en pointe",
    extrait:
      "Le Burkina Faso se positionne comme un leader regional dans le domaine de l'energie solaire grace aux travaux de recherche menes au 2iE.",
    contenu: `L'energie solaire represente une opportunite unique pour le Burkina Faso et plus largement pour l'Afrique de l'Ouest. Avec un ensoleillement moyen de plus de 5,5 kWh/m2/jour, la region dispose d'un potentiel considerable.

Les chercheurs du 2iE ont developpe des solutions adaptees au contexte local. Le laboratoire d'energie solaire travaille notamment sur l'optimisation des panneaux photovoltaiques dans les conditions climatiques sahaliennes, ou la poussiere et les temperatures elevees reduisent leur rendement.

Le projet Solar Campus, lance en 2024, a permis d'equiper l'ensemble du campus de Kamboince en panneaux solaires, faisant du 2iE un modele en matiere d'autonomie energetique.

Les etudiants sont au coeur de cette dynamique. Plusieurs projets de fin d'etude portent sur le dimensionnement de mini-reseaux solaires pour les villages non connectes au reseau electrique national.

Les resultats sont encourageants : les communautes beneficiaires ont vu leur acces a l'electricite augmenter de maniere significative, avec des impacts positifs sur l'education, la sante et les activites economiques.`,
    auteur: "Prof. Yao Azoumah",
    avatarAuteur: "/images/blog/avatar-prof2.jpg",
    image: "/images/blog/article-energy.jpg",
    categorie: "Energie",
    datePublication: "28 Janvier 2026",
    tempsLecture: "6 min",
  },
  {
    id: 3,
    titre: "Construction durable : les materiaux locaux a l'honneur",
    extrait:
      "Decouvrez comment le 2iE revolutionne la construction en Afrique grace a l'utilisation de materiaux locaux et de techniques innovantes.",
    contenu: `La construction durable est un enjeu majeur en Afrique, ou le deficit en logements et infrastructures reste considerable. Au 2iE, le departement de genie civil explore des solutions utilisant les materiaux locaux.

Les briques en terre compressee (BTC) sont au coeur de ces recherches. En ameliorant leur composition et leur processus de fabrication, les chercheurs du 2iE ont reussi a produire des BTC dont les performances mecaniques rivalisent avec celles des parpaings en ciment, tout en reduisant l'empreinte carbone de la construction.

Le professeur Adamah Messan dirige une equipe qui travaille sur la valorisation des dechets industriels et agricoles dans les materiaux de construction. Les cendres de bagasse de canne a sucre, les coques de karite et d'autres sous-produits sont testes comme ajouts dans le beton.

Sur le campus, plusieurs batiments ont ete construits avec ces materiaux innovants, servant a la fois de laboratoires grandeur nature et de vitrines technologiques.

Les etudiants en genie civil beneficient d'une formation pratique sur ces techniques, les preparant a devenir des acteurs du changement dans le secteur de la construction en Afrique.`,
    auteur: "Prof. Adamah Messan",
    avatarAuteur: "/images/blog/avatar-prof1.jpg",
    image: "/images/blog/article-civil.jpg",
    categorie: "Genie Civil",
    datePublication: "10 Janvier 2026",
    tempsLecture: "7 min",
  },
  {
    id: 4,
    titre: "Impact environnemental des mines au Sahel",
    extrait:
      "Etude de l'impact environnemental de l'activite miniere dans la region du Sahel et les mesures de remediation proposees.",
    contenu: `L'exploitation miniere constitue un pilier economique pour plusieurs pays du Sahel, mais elle genere des impacts environnementaux significatifs. Le departement Environnement du 2iE mene des recherches pour evaluer et attenuer ces impacts.

Les travaux portent sur la contamination des sols et des eaux souterraines par les metaux lourds, la degradation des ecosystemes et les consequences sur la sante des populations riveraines.

Les equipes de recherche ont developpe des protocoles de suivi environnemental adaptes au contexte saheli en. Ces outils permettent aux compagnies minieres et aux autorites de mieux evaluer et gerer les risques environnementaux.

Un projet pilote de phytoremediation, utilisant des plantes locales pour decontaminer les sols pollues, a donne des resultats prometteurs sur un ancien site minier au Burkina Faso.

La formation des ingenieurs en evaluation d'impact environnemental est une priorite du 2iE, car la demande en expertise locale est forte dans la region.`,
    auteur: "Dr. Saidou Kaboré",
    avatarAuteur: "/images/blog/avatar-student1.jpg",
    image: "/images/blog/article-environment.jpg",
    categorie: "Environnement",
    datePublication: "5 Decembre 2025",
    tempsLecture: "5 min",
  },
  {
    id: 5,
    titre: "Innovation numerique : le 2iE lance son incubateur tech",
    extrait:
      "Le 2iE inaugure un nouvel espace dedie a l'innovation numerique pour accompagner les porteurs de projets technologiques.",
    contenu: `Le 2iE poursuit sa diversification avec le lancement d'un incubateur technologique destine a accompagner les etudiants et jeunes diplomes porteurs de projets innovants.

Cet espace, baptise "2iE Tech Hub", offre un environnement de travail collaboratif equipe de materiel informatique, d'imprimantes 3D et d'outils de prototypage rapide.

Les domaines couverts incluent les applications mobiles pour le developpement, les solutions IoT pour l'agriculture intelligente, les plateformes de gestion des ressources naturelles et les outils numeriques pour l'education.

Lors de la premiere session, cinq projets ont ete selectionnes. Parmi eux, une application de cartographie des points d'eau fonctionnels en milieu rural et une plateforme de mise en relation entre agriculteurs et fournisseurs d'intrants.

Le directeur du hub, M. Jean-Pierre Ouedraogo, precise que "l'objectif est de creer un ecosisteme d'innovation qui favorise l'emergence de startups technologiques repondant aux besoins reels du continent africain."`,
    auteur: "Jean-Pierre Ouedraogo",
    avatarAuteur: "/images/blog/avatar-student2.jpg",
    image: "/images/blog/article-tech.jpg",
    categorie: "Technologie",
    datePublication: "20 Novembre 2025",
    tempsLecture: "4 min",
  },
  {
    id: 6,
    titre: "Vie etudiante : retour sur la Semaine Culturelle 2025",
    extrait:
      "La Semaine Culturelle du 2iE a rassemble des etudiants de plus de 30 nationalites dans une celebration de la diversite africaine.",
    contenu: `La Semaine Culturelle du 2iE est un evenement phare de la vie etudiante. L'edition 2025 a ete un veritable succes, rassemblant plus de 800 etudiants venus de toute l'Afrique.

Au programme : gastronomie, danses traditionnelles, expositions artisanales, conferences et competitions sportives. Chaque delegation nationale a presente sa culture a travers des stands, des spectacles et des degustations culinaires.

La soiree de gala, point d'orgue de la semaine, a vu se succeder sur scene des artistes et des troupes de danse representant la richesse culturelle du continent.

Le Bureau des Etudiants, organisateur de l'evenement, a souligne l'importance de ces moments de partage : "Le 2iE est un carrefour de cultures. La Semaine Culturelle nous permet de celebrer cette diversite qui fait notre force."

Les etudiants ont egalement participe a des ateliers de leadership et d'entrepreneuriat, renfor cant ainsi l'esprit de communaute qui caracterise le campus de Ouagadougou.`,
    auteur: "Fatima Diallo",
    avatarAuteur: "/images/blog/avatar-student1.jpg",
    image: "/images/blog/article-campus.jpg",
    categorie: "Vie Etudiante",
    datePublication: "8 Novembre 2025",
    tempsLecture: "5 min",
  },
];

export const commentaires: Commentaire[] = [
  {
    id: 1,
    articleId: 1,
    auteur: "Moussa Traore",
    avatar: "/images/blog/avatar-student1.jpg",
    contenu:
      "Excellent article ! Les projets du 2iE sur la gestion de l'eau sont vraiment inspirants. En tant qu'etudiant en Master Eau, je suis fier de contribuer a ces recherches.",
    date: "16 Fevrier 2026",
  },
  {
    id: 2,
    articleId: 1,
    auteur: "Awa Coulibaly",
    avatar: "/images/blog/avatar-student2.jpg",
    contenu:
      "Merci pour cet article tres complet. La problematique de l'eau est cruciale pour notre region. Le 2iE fait un travail remarquable.",
    date: "17 Fevrier 2026",
  },
  {
    id: 3,
    articleId: 2,
    auteur: "Ibrahim Sow",
    avatar: "/images/blog/avatar-prof1.jpg",
    contenu:
      "Le projet Solar Campus est une reussite. J'ai pu constater les benefices au quotidien sur le campus.",
    date: "30 Janvier 2026",
  },
  {
    id: 4,
    articleId: 3,
    auteur: "Kader Ouedraogo",
    avatar: "/images/blog/avatar-prof2.jpg",
    contenu:
      "Les BTC representent vraiment l'avenir de la construction en Afrique. Bravo pour ces recherches !",
    date: "12 Janvier 2026",
  },
  {
    id: 5,
    articleId: 5,
    auteur: "Aissatou Ba",
    avatar: "/images/blog/avatar-student2.jpg",
    contenu:
      "Super initiative ! J'espere pouvoir presenter mon projet au prochain appel a candidatures du Tech Hub.",
    date: "22 Novembre 2025",
  },
];
