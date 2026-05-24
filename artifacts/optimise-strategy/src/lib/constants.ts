// ============================================================
// OPTIMISE Strategy — Complete Data Constants
// ============================================================

export const BRAND = {
  name: "OPTIMISE Strategy",
  tagline: "Architectures Juridiques & Fiscales Sur Mesure",
  email: "Optimisestrategyworld@gmail.com",
  phone: "+44 7447 292535",
  whatsapp: "https://wa.me/447447292535?text=Bonjour%20OPTIMISE%20Strategy%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20services.",
  address: "Londres & Nice",
  founded: "",
} as const;

// Navigation
export const NAV_ITEMS = [
  { label: "Accueil", hash: "" },
  { label: "Services", hash: "services" },
  { label: "Méthode", hash: "methode" },
  { label: "International", hash: "international" },
  { label: "Études de cas", hash: "etudes-de-cas" },
  { label: "Offres", hash: "offres" },
  { label: "À propos", hash: "a-propos" },
  { label: "Actualités", hash: "blog" },
  { label: "Contact", hash: "contact" },
] as const;

export const MEGA_MENU_SERVICES = [
  { label: "Création de sociétés", hash: "services/creation-societes", icon: "Building2" },
  { label: "Structuration fiscale", hash: "services/structuration-fiscale", icon: "Calculator" },
  { label: "Holding & groupe", hash: "services/holding-groupe", icon: "Network" },
  { label: "Déploiement international", hash: "services/deploiement-international", icon: "Globe" },
  { label: "Ouverture de comptes bancaires", hash: "services/comptes-bancaires", icon: "Landmark" },
  { label: "Comptabilité & conformité", hash: "services/comptabilite-conformite", icon: "FileCheck" },
  { label: "Audit stratégique", hash: "services/audit-strategique", icon: "Search" },
  { label: "Développement business", hash: "services/developpement-business", icon: "TrendingUp" },
  { label: "TUP & restructuration sociétaire", hash: "services/tup-transmission-universelle-patrimoine", icon: "Scale" },
  { label: "Applications & logiciels de gestion", hash: "services/applications-logiciels-gestion", icon: "LayoutDashboard" },
] as const;

// Services
export const SERVICES = [
  {
    slug: "creation-societes",
    title: "Création de sociétés",
    subtitle: "France & International",
    shortDescription: "Création de SAS, SASU, SARL, EURL, holding et structures complexes, en France et à l'international.",
    icon: "Building2",
    who: "Entrepreneurs, investisseurs, et professionnels souhaitant créer une structure juridique adaptée à leur activité.",
    problems: [
      "Choix de la forme juridique adaptée à votre activité et vos objectifs",
      "Complexité des formalités de création en France et à l'international",
      "Besoin d'une structure évolutive pour accompagner la croissance",
      "Coordination avec les partenaires bancaires, comptables et juridiques",
    ],
    whatWeDo: [
      "Analyse approfondie de votre situation et de vos objectifs",
      "Conseil sur le choix de la forme juridique optimale",
      "Rédaction des statuts et formalités de création complètes",
      "Coordination avec les partenaires pour une mise en place fluide",
      "Structuration d'ensemble cohérente avec votre stratégie fiscale",
    ],
    process: ["Analyse de la situation", "Conseil stratégique", "Rédaction & formalités", "Mise en place & suivi"],
    deliverables: ["Statuts rédigés", "Immatriculation", "Kbis", "Coordination banque", "Dossier complet"],
    complianceNote: "Toutes les créations sont réalisées dans le strict respect du droit français et du droit applicable dans la juridiction concernée.",
  },
  {
    slug: "structuration-fiscale",
    title: "Structuration fiscale",
    subtitle: "Optimisation légale",
    shortDescription: "Architecture fiscale sur mesure pour optimiser légalement votre charge fiscale tout en restant pleinement conforme.",
    icon: "Calculator",
    who: "Entrepreneurs et dirigeants cherchant à optimiser leur fiscalité personnelle et professionnelle de manière légale.",
    problems: [
      "Charge fiscale excessive sur les revenus d'activité",
      "Absence de stratégie de rémunération optimisée",
      "Structures existantes non adaptées à la réalité fiscale actuelle",
      "Besoin d'optimisation dans le respect du cadre légal",
    ],
    whatWeDo: [
      "Diagnostic fiscal complet de votre situation",
      "Conception d'une architecture fiscale cohérente et légale",
      "Mise en place de stratégies de rémunération optimisées",
      "Coordination avec les professionnels habilités pour la mise en œuvre",
    ],
    process: ["Diagnostic fiscal", "Architecture fiscale", "Mise en œuvre coordonnée", "Suivi & ajustement"],
    deliverables: ["Rapport d'audit", "Plan d'optimisation", "Mise en place", "Suivi annuel"],
    complianceNote: "Toutes les stratégies sont conçues dans le strict respect de la législation fiscale française et internationale applicable.",
  },
  {
    slug: "holding-groupe",
    title: "Holding & organisation de groupe",
    subtitle: "Structuration avancée",
    shortDescription: "Création et optimisation de holdings et structures de groupe pour la réinvestissement et la protection du patrimoine.",
    icon: "Network",
    who: "Dirigeants et entrepreneurs possédant plusieurs activités ou souhaitant organiser leur groupe de manière optimale.",
    problems: [
      "Absence de structure de groupe cohérente",
      "Réinvestissement des bénéfices non optimisé",
      "Transmission et protection patrimoniale non organisées",
      "Complexité de gestion multi-sociétés",
    ],
    whatWeDo: [
      "Audit de la structure existante et des flux",
      "Conception de l'architecture de groupe optimale",
      "Mise en place de la holding et des relations inter-sociétés",
      "Optimisation des flux financiers et de la rémunération",
    ],
    process: ["Audit des structures", "Architecture de groupe", "Mise en place juridique", "Optimisation des flux"],
    deliverables: ["Schéma de groupe", "Création holding", "Convention de gestion", "Suivi opérationnel"],
    complianceNote: "Les structures de groupe sont conçues dans le respect des conventions fiscales internationales et du droit des sociétés.",
  },
  {
    slug: "deploiement-international",
    title: "Déploiement international",
    subtitle: "Stratégie mondiale",
    shortDescription: "Structuration internationale cohérente pour les entreprises souhaitant se développer au-delà des frontières.",
    icon: "Globe",
    who: "Entreprises et entrepreneurs avec une activité ou une ambition internationale.",
    problems: [
      "Complexité des réglementations internationales",
      "Choix de la juridiction optimale pour l'activité",
      "Besoin de structures cohérentes entre plusieurs pays",
      "Gestion de la conformité dans chaque juridiction",
    ],
    whatWeDo: [
      "Analyse de la stratégie internationale et des besoins",
      "Recommandation de juridictions cohérentes avec l'activité",
      "Mise en place des structures internationales",
      "Coordination avec des partenaires locaux qualifiés",
    ],
    process: ["Analyse internationale", "Stratégie de déploiement", "Mise en place", "Suivi multi-juridictions"],
    deliverables: ["Plan de déploiement", "Création entités", "Coordination locale", "Suivi continu"],
    complianceNote: "Chaque déploiement est conçu dans le respect des législations locales et des obligations de déclaration internationales (CRS, FATCA, etc.).",
  },
  {
    slug: "comptes-bancaires",
    title: "Ouverture de comptes bancaires",
    subtitle: "Accompagnement bancaire",
    shortDescription: "Accompagnement complet pour l'ouverture de comptes bancaires professionnels en France et à l'international.",
    icon: "Landmark",
    who: "Entrepreneurs et entreprises ayant besoin d'un accompagnement pour l'ouverture de comptes bancaires professionnels.",
    problems: [
      "Difficultés d'ouverture de compte bancaire professionnel",
      "Exigences documentaires complexes des établissements bancaires",
      "Besoin de comptes dans plusieurs devises ou juridictions",
      "Refus récurrents des banques traditionnelles",
    ],
    whatWeDo: [
      "Analyse de vos besoins bancaires",
      "Préparation du dossier de demande complet",
      "Recommandation d'établissements bancaires adaptés",
      "Accompagnement jusqu'à l'ouverture effective du compte",
    ],
    process: ["Analyse des besoins", "Préparation dossier", "Ciblage bancaire", "Suivi d'ouverture"],
    deliverables: ["Dossier complet", "Recommandation bancaire", "Suivi jusqu'à ouverture", "Alternatives si refus"],
    complianceNote: "Toutes les démarches sont réalisées dans le respect des réglementations bancaires et de la lutte anti-blanchiment.",
  },
  {
    slug: "comptabilite-conformite",
    title: "Comptabilité & conformité",
    subtitle: "Gestion rigoureuse",
    shortDescription: "Coordination comptable et suivi de la conformité pour garantir la pérennité de votre structure.",
    icon: "FileCheck",
    who: "Entrepreneurs souhaitant déléguer ou coordonner leur gestion comptable et leur conformité réglementaire.",
    problems: [
      "Gestion comptable chronophage et complexe",
      "Risque de non-conformité fiscale et réglementaire",
      "Besoin de coordination entre plusieurs intervenants",
      "Obligations déclaratives multiples à respecter",
    ],
    whatWeDo: [
      "Coordination avec l'expert-comptable partenaire",
      "Suivi des obligations déclaratives",
      "Contrôle de cohérence entre structure et fiscalité",
      "Veille réglementaire et mise à jour si nécessaire",
    ],
    process: ["Audit comptable", "Mise en place", "Suivi régulier", "Veille & mise à jour"],
    deliverables: ["Coordination comptable", "Suivi déclaratif", "Rapports réguliers", "Veille réglementaire"],
    complianceNote: "La coordination comptable est assurée en lien avec des professionnels habilités, dans le respect des normes comptables applicables.",
  },
  {
    slug: "audit-strategique",
    title: "Audit stratégique personnalisé",
    subtitle: "Diagnostic complet",
    shortDescription: "Audit approfondi de votre situation pour identifier les leviers d'optimisation et de croissance.",
    icon: "Search",
    who: "Entrepreneurs et dirigeants souhaitant une vision claire de leur situation et des opportunités d'optimisation.",
    problems: [
      "Vision incomplète de la situation fiscale et juridique",
      "Doutes sur l'optimisation de la structure actuelle",
      "Besoin d'un diagnostic avant une prise de décision stratégique",
      "Manque de visibilité sur les leviers de croissance",
    ],
    whatWeDo: [
      "Analyse complète de la situation personnelle et professionnelle",
      "Identification des leviers d'optimisation fiscale et juridique",
      "Recommandations stratégiques personnalisées",
      "Plan d'action concret et priorisé",
    ],
    process: ["Collecte d'informations", "Analyse approfondie", "Recommandations", "Plan d'action"],
    deliverables: ["Rapport d'audit", "Recommandations stratégiques", "Plan d'action", "Suivi de mise en œuvre"],
    complianceNote: "L'audit est une analyse stratégique et ne constitue pas un avis juridique formel. Les recommandations sont coordonnées avec des professionnels habilités si nécessaire.",
  },
  {
    slug: "developpement-business",
    title: "Développement business & scaling",
    subtitle: "Croissance stratégique",
    shortDescription: "Accompagnement stratégique pour accélérer la croissance de votre entreprise et structurer votre développement.",
    icon: "TrendingUp",
    who: "Entrepreneurs ambitieux cherchant à structurer et accélérer la croissance de leur activité.",
    problems: [
      "Croissance limitée par la structure actuelle",
      "Besoin d'une stratégie de développement claire",
      "Manque de process pour scaler l'activité",
      "Besoin de structurer les équipes et les opérations",
    ],
    whatWeDo: [
      "Audit de l'activité et du modèle économique",
      "Stratégie de développement et de scaling",
      "Structuration des process opérationnels",
      "Mise en réseau et recommandations stratégiques",
    ],
    process: ["Audit activité", "Stratégie de croissance", "Mise en place", "Accompagnement continu"],
    deliverables: ["Rapport stratégique", "Plan de développement", "Process opérationnels", "Suivi de performance"],
    complianceNote: "L'accompagnement business est de nature stratégique et opérationnelle. Les aspects réglementaires spécifiques sont coordonnés avec les professionnels concernés.",
  },
  {
    slug: "tup-transmission-universelle-patrimoine",
    title: "TUP & restructuration sociétaire",
    subtitle: "Transmission Universelle de Patrimoine",
    shortDescription: "Accompagnement dans les opérations de Transmission Universelle de Patrimoine pour simplifier, absorber ou réorganiser une structure sociétaire dans un cadre juridique et fiscal sécurisé.",
    icon: "Scale",
    who: "Dirigeants, associés uniques, holdings et groupes souhaitant simplifier une structure, absorber une filiale ou réorganiser leur architecture juridique.",
    problems: [
      "Structure sociétaire devenue trop complexe",
      "Filiale détenue à 100% à absorber",
      "Volonté de simplifier un groupe de sociétés",
      "Besoin de réduire les coûts administratifs",
      "Nécessité de sécuriser les impacts juridiques, fiscaux et comptables",
    ],
    whatWeDo: [
      "Analyse de la structure existante et étude de faisabilité de la TUP",
      "Vérification des implications juridiques, fiscales et comptables",
      "Coordination avec les partenaires juridiques, comptables et fiscaux",
      "Accompagnement dans la dissolution sans liquidation",
      "Suivi de l'opération jusqu'à finalisation",
    ],
    process: ["Audit de structure", "Validation juridique et fiscale", "Préparation de l'opération", "Coordination des formalités", "Transmission et suivi"],
    deliverables: ["Analyse de faisabilité", "Plan de restructuration", "Dossier opérationnel", "Coordination juridique", "Suivi comptable et fiscal"],
    complianceNote: "La Transmission Universelle de Patrimoine est étudiée au cas par cas et mise en œuvre avec des professionnels habilités, dans le respect du droit des sociétés et des obligations fiscales applicables.",
  },
  {
    slug: "applications-logiciels-gestion",
    title: "Applications & logiciels de gestion",
    subtitle: "Outils digitaux et accompagnement sur mesure",
    shortDescription: "Mise à disposition d'applications, logiciels de gestion et solutions digitales pour optimiser l'organisation, le suivi et le pilotage de l'entreprise.",
    icon: "LayoutDashboard",
    who: "Entrepreneurs, freelances, dirigeants de PME, e-commerçants, consultants, investisseurs et structures souhaitant améliorer leur organisation, leur suivi administratif, leur gestion interne ou leur pilotage opérationnel.",
    problems: [
      "Manque d'outils adaptés à la gestion quotidienne",
      "Suivi administratif ou financier dispersé",
      "Difficulté à piloter l'activité avec des données claires",
      "Perte de temps sur des tâches répétitives",
      "Besoin d'un système de gestion plus structuré",
      "Besoin d'accompagnement dans l'utilisation des outils digitaux",
    ],
    whatWeDo: [
      "Analyse des besoins opérationnels de l'entreprise",
      "Sélection ou mise à disposition d'applications et logiciels adaptés",
      "Paramétrage des outils selon l'activité du client",
      "Mise en place de tableaux de bord et systèmes de suivi",
      "Accompagnement personnalisé dans l'utilisation des solutions",
      "Optimisation des processus internes et suivi des ajustements",
    ],
    process: ["Audit des besoins", "Sélection des outils adaptés", "Mise en place et configuration", "Formation et accompagnement", "Optimisation continue"],
    deliverables: ["Recommandation d'outils adaptés", "Accès ou mise à disposition de solutions digitales", "Configuration personnalisée", "Tableaux de bord ou systèmes de suivi", "Plan d'optimisation opérationnelle"],
    complianceNote: "Les outils proposés sont sélectionnés ou configurés selon les besoins réels de l'entreprise. Cet accompagnement ne remplace pas les obligations légales, comptables ou fiscales du client, mais vise à améliorer l'organisation, le suivi et le pilotage de son activité.",
  },
];

// Methodology steps
export const METHODOLOGY_STEPS = [
  {
    number: "01",
    title: "Audit stratégique",
    description: "Analyse approfondie de votre situation personnelle, fiscale, juridique et professionnelle. Nous identifions les forces, les faiblesses et les opportunités d'optimisation.",
    details: ["Diagnostic fiscal complet", "Analyse juridique de la structure", "Étude du modèle économique", "Identification des leviers"],
  },
  {
    number: "02",
    title: "Diagnostic & stratégie",
    description: "Sur la base de l'audit, nous concevons une architecture sur mesure adaptée à vos objectifs, votre profil et votre timeline.",
    details: ["Architecture juridique", "Stratégie fiscale", "Plan de structuration", "Projection financière"],
  },
  {
    number: "03",
    title: "Architecture sur mesure",
    description: "Conception et validation de la structure optimale. Chaque élément est pensé pour s'intégrer dans un ensemble cohérent et évolutif.",
    details: ["Schéma de structuration", "Choix des juridictions", "Relations inter-sociétés", "Plan de mise en place"],
  },
  {
    number: "04",
    title: "Mise en place coordonnée",
    description: "Coordination de l'ensemble des intervenants pour une mise en place fluide et efficace. Nous pilotons chaque étape.",
    details: ["Créations sociétés", "Ouvertures bancaires", "Mise en place comptable", "Formalités légales"],
  },
  {
    number: "05",
    title: "Optimisation continue",
    description: "Suivi régulier et ajustements pour garantir l'efficacité de la structure et son adaptation à l'évolution de votre activité.",
    details: ["Suivi trimestriel", "Ajustements fiscaux", "Veille réglementaire", "Reporting régulier"],
  },
  {
    number: "06",
    title: "Accompagnement 24 mois",
    description: "Un interlocuteur unique pendant au moins 24 mois pour assurer la pérennité et l'optimisation de votre structure.",
    details: ["Point stratégique régulier", "Gestion des évolutions", "Conseil continu", "Adaptation structurelle"],
  },
];

// Jurisdictions
export const JURISDICTIONS = [
  {
    slug: "france",
    name: "France",
    flag: "🇫🇷",
    region: "Europe",
    strategicUse: "Base stratégique principale pour les résidents fiscaux français. Offre un cadre juridique solide et des formes sociétaires flexibles.",
    idealProfile: "Entrepreneurs résidant en France, activités principalement hexagonales, création de SAS, SASU, SARL, EURL.",
    advantages: ["Cadre juridique mature et fiable", "Formes sociétaires variées et flexibles", "Accès au marché européen", "Réseaux de partenaires établis"],
    compliance: "Respect du code général des impôts, obligations déclaratives complètes, coordination avec expert-comptable habilité.",
  },
  {
    slug: "luxembourg",
    name: "Luxembourg",
    flag: "🇱🇺",
    region: "Europe",
    strategicUse: "Holding premium et structuration patrimoniale via SOPARFI. Cadre attractif pour la gestion de participations et l'organisation de groupe.",
    idealProfile: "Investisseurs, groupes internationaux, gestion de patrimoine, activités de financement et de holding.",
    advantages: ["Régime SOPARFI pour les holdings", "Stabilité politique et juridique", "Environnement bancaire de premier plan", "Réseau étendu de conventions fiscales"],
    compliance: "Substance locale requise, obligations de déclaration spécifiques, respect des normes de lutte anti-blanchiment.",
  },
  {
    slug: "bulgarie",
    name: "Bulgarie",
    flag: "🇧🇬",
    region: "Europe de l'Est",
    strategicUse: "Structure opérationnelle avec fiscalité avantageuse au sein de l'Union européenne. Idéal pour les activités de prestation de services.",
    idealProfile: "Entreprises de services, e-commerce, activités nécessitant une structure européenne à coût optimisé.",
    advantages: ["IS à 10% sur les bénéfices réinvestis", "Membre de l'UE", "Coût de création et de fonctionnement réduit", "Accès au marché européen"],
    compliance: "Substance réelle exigée, obligations comptables et déclaratives, respect de la législation bulgare et européenne.",
  },
  {
    slug: "roumanie",
    name: "Roumanie",
    flag: "🇷🇴",
    region: "Europe de l'Est",
    strategicUse: "Base opérationnelle en Europe de l'Est avec une fiscalité attractive et une main-d'œuvre qualifiée.",
    idealProfile: "Activités de services IT, centres d'appels, e-commerce, entreprises cherchant une présence en Europe de l'Est.",
    advantages: ["IS compétitif", "Membre de l'UE", "Main-d'œuvre qualifiée et multilingue", "Accords fiscaux internationaux"],
    compliance: "Substance opérationnelle, obligations locales complètes, respect des normes européennes.",
  },
  {
    slug: "pologne",
    name: "Pologne",
    flag: "🇵🇱",
    region: "Europe de l'Est",
    strategicUse: "Structure opérationnelle en Europe centrale avec une économie dynamique et un accès au marché européen.",
    idealProfile: "Entreprises industrielles, services, commerce, activités nécessitant une présence en Europe centrale.",
    advantages: ["Économie dynamique", "Membre de l'UE", "Infrastructures développées", "Réseau de traités fiscaux"],
    compliance: "Substance réelle, obligations comptables locales, respect de la fiscalité polonaise et européenne.",
  },
  {
    slug: "dubai",
    name: "Dubaï / EAU",
    flag: "🇦🇪",
    region: "Moyen-Orient",
    strategicUse: "Zone franche et holding international. Pas d'impôt sur les sociétés dans certaines zones. Idéal pour les activités internationales.",
    idealProfile: "Entreprises internationales, trading, activités de services hors UE, entrepreneurs expatriés.",
    advantages: ["Absence d'IS dans les free zones", "Environnement business favorable", "Stratégie de diversification géographique", "Infrastructures modernes"],
    compliance: "Substance requise, obligations de conformité spécifiques, respect des nouvelles réglementations fiscales EAU, coordination avec les autorités locales.",
  },
  {
    slug: "royaume-uni",
    name: "Royaume-Uni",
    flag: "🇬🇧",
    region: "Europe",
    strategicUse: "Base anglo-saxonne de référence. Cadre juridique prévisible et accès à un marché international majeur.",
    idealProfile: "Activités internationales, entreprises tech, fintech, activités nécessitant une base anglo-saxonne.",
    advantages: ["Cadre juridique prévisible", "Infrastructures financières de premier plan", "Langue internationale", "Traités fiscaux étendus"],
    compliance: "Obligations déclaratives HMRC, respect de la législation britannique post-Brexit, KYC renforcé.",
  },
  {
    slug: "etats-unis",
    name: "États-Unis",
    flag: "🇺🇸",
    region: "Amérique du Nord",
    strategicUse: "Accès au marché américain. LLC et C-Corp offrent des options de structuration variées pour les activités US.",
    idealProfile: "Activités orientées vers le marché américain, e-commerce US, entreprises tech cherchant une présence américaine.",
    advantages: ["Accès au marché US", "Structures LLC flexibles", "Innovation et écosystème tech", "Traités fiscaux"],
    compliance: "Obligations fiscales fédérales et étatales, déclarations IRS, respect des réglementations sectorielles.",
  },
  {
    slug: "hong-kong",
    name: "Hong Kong",
    flag: "🇭🇰",
    region: "Asie",
    strategicUse: "Plateforme asiatique de premier plan. Territorialité fiscale favorable et accès aux marchés chinois et asiatiques.",
    idealProfile: "Activités de trading asiatique, e-commerce Asie, investisseurs ciblant le marché chinois.",
    advantages: ["Territorialité fiscale", "Plateforme asiatique", "Système bancaire international", "Proximité avec la Chine"],
    compliance: "Substance locale, obligations déclaratives HK, respect des réglementations anti-blanchiment.",
  },
  {
    slug: "singapour",
    name: "Singapour",
    flag: "🇸🇬",
    region: "Asie",
    strategicUse: "Hub asiatique majeur. Fiscalité attractive, stabilité politique et environnement business de classe mondiale.",
    idealProfile: "Entreprises internationales, sièges asiatiques, activités de gestion et de conseil en Asie.",
    advantages: ["Environnement fiscal favorable", "Stabilité politique", "Hub asiatique stratégique", "Qualité de vie"],
    compliance: "Substance locale, obligations ACRA et IRAS, respect des normes de gouvernance d'entreprise.",
  },
  {
    slug: "estonie",
    name: "Estonie",
    flag: "🇪🇪",
    region: "Europe du Nord",
    strategicUse: "E-residency et digitalisation. Impôt différé jusqu'à la distribution des bénéfices. Idéal pour les entreprises digitales.",
    idealProfile: "Entreprises digitales, startups, freelances internationaux, activités de services en ligne.",
    advantages: ["Impôt différé sur bénéfices non distribués", "E-residency accessible", "100% digital", "Membre de l'UE"],
    compliance: "Substance réelle, obligations comptables estoniennes, respect de la législation de l'UE.",
  },
  {
    slug: "chypre",
    name: "Chypre",
    flag: "🇨🇾",
    region: "Europe",
    strategicUse: "Holding et structuration au sein de l'UE. Régime fiscal attractif pour les sociétés holding et les dividendes.",
    idealProfile: "Structures holding, sociétés de gestion, activités de services internationales au sein de l'UE.",
    advantages: ["Régime IP favorable", "Dividendes non imposables", "Membre de l'UE", "Réseau de traités"],
    compliance: "Substance requise, respect de la directive anti-abus, obligations déclaratives complètes.",
  },
  {
    slug: "andorre",
    name: "Andorre",
    flag: "🇦🇩",
    region: "Europe — Pyrénées",
    strategicUse: "Résidence fiscale et structuration pour les entrepreneurs à forte mobilité. Fiscalité attractive dans un cadre européen stable et conforme.",
    idealProfile: "Entrepreneurs, dirigeants et indépendants souhaitant établir leur résidence fiscale en Europe avec une fiscalité réduite.",
    advantages: ["Impôt sur le revenu plafonné à 10%", "IS attractif", "Stabilité politique et juridique", "Proximité Europe"],
    compliance: "Résidence effective requise, substance économique, obligations déclaratives andorranes.",
  },
  {
    slug: "portugal",
    name: "Portugal",
    flag: "🇵🇹",
    region: "Europe du Sud",
    strategicUse: "Résidence NHR (Non-Habitual Resident) et structuration européenne. Cadre fiscal favorable pour les revenus étrangers sous conditions.",
    idealProfile: "Entrepreneurs, consultants et indépendants souhaitant s'établir en Europe avec un régime fiscal optimisé.",
    advantages: ["Régime NHR sur 10 ans", "Exonération sous conditions sur revenus étrangers", "Membre de l'UE", "Qualité de vie élevée"],
    compliance: "Résidence effective, respect des conditions NHR, obligations déclaratives portugaises.",
  },
  {
    slug: "espagne",
    name: "Espagne",
    flag: "🇪🇸",
    region: "Europe du Sud",
    strategicUse: "Loi Beckham et structuration pour les non-résidents fiscaux espagnols. Cadre juridique solide au sein de l'UE.",
    idealProfile: "Dirigeants, cadres et entrepreneurs s'installant en Espagne depuis l'étranger avec revenus internationaux.",
    advantages: ["Régime impatrié avantageux", "IS compétitif", "Membre de l'UE", "Réseau de conventions fiscales"],
    compliance: "Résidence fiscale espagnole, substance requise, obligations déclaratives complètes.",
  },
];

// Offers
export const OFFERS = [
  {
    slug: "pack-creation",
    title: "Pack Création",
    subtitle: "Démarrage optimal",
    description: "Création de votre structure juridique avec un accompagnement complet des formalités jusqu'à l'immatriculation.",
    includes: [
      "Analyse et choix de la forme juridique",
      "Rédaction complète des statuts",
      "Formalités de création et immatriculation",
      "Première structuration fiscale de base",
      "Coordination avec les partenaires",
    ],
    idealFor: "Entrepreneurs lançant leur première activité ou créant une nouvelle structure.",
    featured: false,
  },
  {
    slug: "pack-structuration",
    title: "Pack Structuration",
    subtitle: "Architecture fiscale",
    description: "Structuration fiscale et juridique avancée pour optimiser légalement votre situation et préparer la croissance.",
    includes: [
      "Audit fiscal personnalisé complet",
      "Architecture de holding et de groupe",
      "Stratégie de rémunération optimisée",
      "Organisation multi-structures",
      "Suivi de mise en œuvre",
    ],
    idealFor: "Entrepreneurs ayant déjà une activité et cherchant à optimiser leur structuration.",
    featured: false,
  },
  {
    slug: "pack-premium",
    title: "Pack Premium",
    subtitle: "Accompagnement complet",
    description: "Création, optimisation et stratégie sur 24 mois avec un interlocuteur unique dédié à votre dossier.",
    includes: [
      "Création et optimisation complète",
      "Accompagnement stratégique 24 mois",
      "Coordination comptable",
      "Accompagnement bancaire",
      "Revue fiscale annuelle",
      "Support opérationnel continu",
    ],
    idealFor: "Entrepreneurs ambitieux souhaitant un partenaire stratégique sur le long terme.",
    featured: true,
  },
  {
    slug: "pack-360",
    title: "Pack 360°",
    subtitle: "Gestion globale",
    description: "Gestion complète et stratégique incluant le développement business, le branding et l'automatisation des process.",
    includes: [
      "Gestion complète de la structure",
      "Développement business et scaling",
      "Stratégie de marque et marketing",
      "Structuration internationale avancée",
      "Automatisation des process",
      "Reporting et pilotage stratégique",
    ],
    idealFor: "Entreprises en forte croissance cherchant un partenaire de confiance pour gérer l'ensemble.",
    featured: false,
  },
];

// Case Studies
export const CASE_STUDIES = [
  {
    slug: "auto-entrepreneur-vers-structure",
    title: "De micro-entreprise à structure optimisée",
    summary: "Accompagnement d'un entrepreneur dans la transition d'une micro-entreprise vers une SASU avec holding et optimisation fiscale.",
    initialSituation: "Entrepreneur individuel en micro-entreprise avec un chiffre d'affaires en croissance rapide, dépassant les plafonds de l'auto-entrepreneuriat. Charge fiscale importante et absence de protection patrimoniale.",
    objective: "Créer une structure adaptée à la croissance, optimiser la fiscalité, protéger le patrimoine personnel et préparer le développement futur.",
    strategy: "Mise en place d'une SASU avec holding (SAS) pour l'optimisation des revenus. Structuration en deux niveaux permettant la réinvestissement des bénéfices et une rémunération optimisée via dividendes et salaire.",
    structureImplemented: "SASU (activité opérationnelle) + SAS (holding) avec convention de gestion. Rémunération mixte optimisée. Coordination comptable et bancaire.",
    result: "Optimisation significative de la charge fiscale. Protection patrimoniale effective. Structure évolutive prête pour le développement et le recrutement.",
    complianceNote: "Architecture entièrement conforme au droit français. Coordination avec expert-comptable pour la mise en œuvre.",
    category: "Structuration",
  },
  {
    slug: "ecommerce-international",
    title: "E-commerce avec déploiement international",
    summary: "Structuration d'un business e-commerce avec des implantations en France, Bulgarie et Dubaï pour optimiser les flux internationaux.",
    initialSituation: "Entreprise de e-commerce basée en France avec des ventes croissantes en Europe et au Moyen-Orient. Gestion complexe des stocks, des flux financiers et de la TVA intracommunautaire.",
    objective: "Structurer l'activité pour optimiser la logistique, la fiscalité et la gestion des flux internationaux tout en restant pleinement conforme.",
    strategy: "Mise en place d'une structure centralisée en France avec une entité opérationnelle en Bulgarie (logistique UE) et une société à Dubaï pour les activités Moyen-Orient. Optimisation des flux de trésorerie et de TVA.",
    structureImplemented: "SAS (France, siège social) + EOOD (Bulgarie, logistique) + FZCO (Dubaï, Moyen-Orient). Coordination comptable multi-juridictions.",
    result: "Simplification des opérations logistiques, optimisation de la gestion TVA, flux financiers structurés entre les entités. Conformité assurée dans chaque juridiction.",
    complianceNote: "Chaque entité respecte les obligations locales. Coordination avec des partenaires locaux dans chaque juridiction. Déclarations CRS/FATCA assurées.",
    category: "International",
  },
  {
    slug: "holding-reinvestissement",
    title: "Holding de réinvestissement et protection",
    summary: "Création d'une structure de groupe avec holding pour le réinvestissement des bénéfices et la protection du patrimoine entrepreneurial.",
    initialSituation: "Dirigeant de plusieurs sociétés en SARL et SASU avec des flux inter-sociétés non optimisés. Bénéfices distribués sans stratégie de réinvestissement. Patrimoine professionnel non protégé.",
    objective: "Organiser un groupe cohérent avec une holding permettant le réinvestissement des bénéfices, la protection patrimoniale et l'optimisation de la transmission.",
    strategy: "Création d'une holding SAS avec mise en place d'un pacte d'actionnaires. Réorganisation des flux entre les sociétés opérationnelles et la holding. Stratégie de rémunération via la holding.",
    structureImplemented: "SAS (holding) avec participations dans les SARL et SASU existantes. Convention de gestion et prêts inter-sociétés. Pacte d'actionnaires.",
    result: "Capacité de réinvestissement significativement améliorée. Protection patrimoniale mise en place. Flux entre sociétés optimisés et conformes.",
    complianceNote: "Architecture conforme au droit des sociétés et à la fiscalité française. Validation par les professionnels habilités.",
    category: "Holding",
  },
];

// Blog posts
export const BLOG_POSTS = [
  {
    slug: "pourquoi-creer-une-holding",
    title: "Pourquoi créer une holding peut transformer votre stratégie d'entreprise",
    excerpt: "La holding n'est pas réservée aux grands groupes. Découvrez comment cette structure peut optimiser votre fiscalité, protéger votre patrimoine et faciliter la croissance.",
    content: `La holding est souvent perçue comme un outil réservé aux grandes entreprises ou aux groupes cotés. Pourtant, elle constitue un levier stratégique puissant pour de nombreux entrepreneurs.

## Qu'est-ce qu'une holding ?

Une holding est une société dont l'objet principal est de détenir des participations dans d'autres sociétés. En France, elle peut prendre la forme d'une SAS, SASU ou SARL.

## Les avantages fiscaux

Le régime mère-fille permet de recevoir des dividendes de vos filiales sans imposition supplémentaire au niveau de la holding, sous certaines conditions. Cela crée une capacité de réinvestissement considérable.

## Protection du patrimoine

En séparant l'activité opérationnelle de la holding, vous protégez votre patrimoine professionnel. Les risques liés à l'activité sont contenus dans la société opérationnelle.

## Optimisation de la transmission

Une holding facilite grandement la transmission de votre entreprise, que ce soit par donation, cession ou succession.

## Pour qui ?

- Entrepreneurs avec plusieurs activités
- Dirigeants souhaitant réinvestir les bénéfices
- Entreprises en phase de croissance
- Projets de transmission ou de cession

## Conclusion

Créer une holding est une décision stratégique qui doit être prise après une analyse approfondie de votre situation. Contactez OPTIMISE Strategy pour un audit personnalisé.`,
    category: "Holding",
    published: true,
  },
  {
    slug: "france-ou-international-choisir-structure",
    title: "France ou international : comment choisir une structure cohérente",
    excerpt: "Le choix entre une structure française et internationale dépend de nombreux facteurs. Voici les critères essentiels pour prendre la bonne décision.",
    content: `La question de la juridiction idéale pour structurer son activité est l'une des décisions les plus stratégiques pour un entrepreneur.

## Les critères de choix

Plusieurs facteurs doivent être analysés pour déterminer la juridiction optimale :

### 1. Votre résidence fiscale
La résidence fiscale détermine votre obligation fiscale principale. Une structuration internationale ne se conçoit jamais sans une analyse de votre situation personnelle.

### 2. La nature de votre activité
Une activité de service purement français n'a pas les mêmes besoins qu'une activité de trading international.

### 3. Vos flux et vos partenaires
L'analyse des flux commerciaux et financiers est essentielle pour déterminer la pertinence d'une structure internationale.

### 4. La substance
Toute structure doit avoir une réalité économique. La substance est un critère fondamental de conformité.

## Les juridictions courantes

- **France** : Base principale, cadre juridique solide
- **Luxembourg** : Holding premium, gestion de patrimoine
- **Europe de l'Est** : Optimisation opérationnelle au sein de l'UE
- **Dubaï** : Activités internationales hors UE
- **Singapour/Hong Kong** : Plateforme asiatique

## Le piège de l'offshore

Une structuration offshore sans substance réelle et sans cohérence économique est un risque majeur. OPTIMISE Strategy ne recommande que des architectures légales et cohérentes.

## Conclusion

Le choix de la juridiction doit résulter d'une analyse globale. Un audit stratégique personnalisé est la meilleure approche.`,
    category: "International",
    published: true,
  },
  {
    slug: "optimisation-fiscale-legale-comprendre",
    title: "Optimisation fiscale légale : ce qu'un entrepreneur doit comprendre",
    excerpt: "L'optimisation fiscale légale est un droit et un devoir de bonne gestion. Comprendre les principes de base pour prendre les bonnes décisions.",
    content: `L'optimisation fiscale légale consiste à organiser ses affaires de manière à payer le juste impôt, ni plus ni moins que ce que la loi prévoit.

## Le principe de base

Le Conseil d'État a défini le principe selon lequel le contribuable a le droit de minimiser son impôt en utilisant les dispositifs légaux à sa disposition.

## Les leviers d'optimisation

### Choix de la forme juridique
SAS, SARL, EURL, SASU... chaque forme a des implications fiscales différentes.

### Stratégie de rémunération
La combinaison salaire/dividendes permet d'optimiser la charge sociale et fiscale.

### Déduction des charges
Certaines charges sont déductibles du résultat imposable. Une comptabilité bien tenue est essentielle.

### Réinvestissement
La holding permet de réinvestir les bénéfices sans imposition immédiate.

## Les limites à respecter

- **Abus de droit** : La fraude fiscale est sévèrement sanctionnée
- **Substance** : Toute structure doit avoir une réalité économique
- **Convention fiscale** : Les traités internationaux doivent être respectés
- **Obligations déclaratives** : La transparence est obligatoire

## Conclusion

L'optimisation fiscale est un levier légitime et puissant. Elle doit être conduite avec rigueur et expertise.`,
    category: "Fiscalité",
    published: true,
  },
  {
    slug: "luxembourg-dubai-europe-erreurs-eviter",
    title: "Luxembourg, Dubaï, Europe de l'Est : erreurs à éviter",
    excerpt: "Les structurations internationales sont complexes. Voici les erreurs les plus courantes à éviter pour rester dans un cadre légal et pérenne.",
    content: `Les structurations internationales offrent des opportunités réelles, mais comportent des pièges qu'il faut connaître pour les éviter.

## Erreur n°1 : L'absence de substance

Créer une société sans réalité économique locale est le risque principal. Chaque juridiction exige un niveau minimum de substance : bureaux, employés, décisions locales.

## Erreur n°2 : La non-cohérence économique

Une structure doit avoir un sens économique. Une société dans un pays sans aucun lien avec l'activité est un signal d'alerte pour les autorités fiscales.

## Erreur n°3 : Ignorer les obligations déclaratives

Les obligations internationales (CRS, FATCA, déclaration des comptes à l'étranger) sont de plus en plus strictes. Le non-respect expose à des sanctions sévères.

## Erreur n°4 : Copier les structures d'autres entrepreneurs

Chaque situation est unique. Ce qui fonctionne pour un entrepreneur ne fonctionnera pas nécessairement pour un autre.

## Erreur n°5 : Négliger l'évolution réglementaire

Les législations fiscales évoluent constamment. Une structure conçue il y a 5 ans peut ne plus être optimale ou conforme aujourd'hui.

## Erreur n°6 : Agir seul sans conseil

La structuration internationale est un domaine complexe qui nécessite l'expertise de professionnels qualifiés.

## Conclusion

OPTIMISE Strategy accompagne ses clients dans des architectures légales, cohérentes et évolutives. La conformité n'est pas une contrainte, c'est un avantage compétitif.`,
    category: "Conformité",
    published: true,
  },
  {
    slug: "structurer-activite-avant-scaler",
    title: "Structurer son activité avant de scaler",
    excerpt: "Une structuration anticipée est essentielle avant toute phase de croissance. Les entrepreneurs qui attendent trop tard le paient cher.",
    content: `Beaucoup d'entrepreneurs se lancent dans une phase de croissance sans avoir structuré leur activité au préalable. Cette erreur peut coûter cher.

## Pourquoi structurer avant de scaler ?

### La fiscalité
Plus votre chiffre d'affaires augmente, plus la charge fiscale devient significative. Une structure optimisée en amont permet d'absorber cette croissance.

### La protection
La croissance s'accompagne de risques accrus. Séparer patrimoine personnel et professionnel devient indispensable.

### L'investissement
Les investisseurs et partenaires exigent souvent une structure claire et professionnelle.

### La transmission
Une structure bien pensée facilite toute opération de transmission future.

## Les étapes clés

1. **Audit** : Analyser votre situation actuelle et vos objectifs de croissance
2. **Stratégie** : Définir l'architecture optimale
3. **Mise en place** : Créer les structures nécessaires
4. **Optimisation** : Affiner la structuration au fil de la croissance

## Le timing idéal

Le meilleur moment pour structurer est avant que la croissance ne rende les changements plus complexes et plus coûteux.

## Conclusion

Un audit stratégique anticipé est un investissement qui se rentabilise dès les premières années de croissance.`,
    category: "Entrepreneuriat",
    published: true,
  },
];

// Trust badges for homepage
export const TRUST_BADGES = [
  { label: "Optimisation légale", icon: "ShieldCheck" },
  { label: "France & International", icon: "Globe" },
  { label: "Interlocuteur unique", icon: "UserCheck" },
  { label: "Accompagnement 24 mois", icon: "Clock" },
  { label: "Expertise reconnue", icon: "Award" },
];

// CTA Section
export const CTA_DATA = {
  title: "Votre structure actuelle limite peut-être votre croissance.",
  description: "Un audit stratégique permet d'identifier les leviers légaux, fiscaux et opérationnels adaptés à votre situation.",
  button: "Réserver un audit stratégique",
};

// Contact form options
export const CURRENT_STATUS_OPTIONS = [
  "Auto-entrepreneur / Micro-entreprise",
  "SAS / SASU",
  "SARL / EURL",
  "Holding / Groupe",
  "Aucune structure",
  "Autre",
];

export const REVENUE_RANGE_OPTIONS = [
  "Moins de 50 000 €",
  "50 000 € - 100 000 €",
  "100 000 € - 300 000 €",
  "300 000 € - 500 000 €",
  "500 000 € - 1 M€",
  "Plus de 1 M€",
];

export const OBJECTIVES_OPTIONS = [
  "Réduire ma pression fiscale légalement",
  "Créer une entreprise",
  "Créer une holding",
  "Structuration internationale",
  "Ouvrir un compte bancaire",
  "Comptabilité / Conformité",
  "Préparer une expatriation",
  "Développer mon business",
  "Autre",
];

export const TIMELINE_OPTIONS = [
  "Immédiat",
  "Sous 1 mois",
  "Sous 3 mois",
  "Sous 6 mois",
  "Projet exploratoire",
];

export const BUDGET_OPTIONS = [
  "Moins de 5 000 €",
  "5 000 € - 10 000 €",
  "10 000 € - 25 000 €",
  "25 000 € - 50 000 €",
  "Plus de 50 000 €",
];

export const BLOG_CATEGORIES = [
  "Fiscalité",
  "Holding",
  "International",
  "Entrepreneuriat",
  "Conformité",
  "Banking",
  "Business strategy",
];

// Lead status pipeline
export const LEAD_STATUSES = [
  "Nouveau",
  "Contacté",
  "Qualifié",
  "Audit planifié",
  "Client",
  "Refusé",
];

// Legal pages content
export const LEGAL_CONTENT = {
  mentionsLegales: {
    title: "Mentions Légales",
    content: `OPTIMISE Strategy\nRaison sociale : OPTIMISE Strategy\nForme juridique : À préciser par le responsable du cabinet\nSiège social : Londres & Nice\nEmail : Optimisestrategyworld@gmail.com\n\nDirecteur de la publication : Le responsable du cabinet OPTIMISE Strategy\n\nHébergeur : Replit, Inc. — 650 Castro St #120-335, Mountain View, CA 94041, États-Unis\n\nPropriété intellectuelle\nL'ensemble du contenu de ce site est la propriété exclusive d'OPTIMISE Strategy. Toute reproduction, même partielle, est interdite sans autorisation préalable.\n\nResponsabilité\nLes informations contenues sur ce site sont fournies à titre informatif. OPTIMISE Strategy ne saurait être tenu responsable de l'utilisation qui en est faite.\n\nLes informations présentées sur ce site sont fournies à titre informatif. Les stratégies évoquées doivent être analysées au regard de la situation personnelle, fiscale et juridique de chaque client. Lorsque nécessaire, OPTIMISE Strategy coordonne l'intervention de professionnels habilités.`,
  },
  politiqueConfidentialite: {
    title: "Politique de Confidentialité",
    content: `OPTIMISE Strategy s'engage à protéger la vie privée de ses utilisateurs.\n\nDonnées collectées\n- Nom, prénom, email, téléphone lors de la soumission du formulaire de contact\n- Données de navigation (cookies) avec votre consentement\n\nUtilisation des données\n- Répondre à vos demandes de contact\n- Vous envoyer des informations si vous avez consenti\n- Améliorer notre site\n\nDurée de conservation\n- Données de contact : 3 ans après le dernier contact\n- Cookies : selon vos préférences\n\nVos droits\nConformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données. Contact : Optimisestrategyworld@gmail.com`,
  },
  conditionsUtilisation: {
    title: "Conditions Générales d'Utilisation",
    content: `L'utilisation du site optimise-strategy.com est soumise aux conditions suivantes :\n\n1. Objet\nCe site présente les services d'OPTIMISE Strategy et permet de contacter le cabinet.\n\n2. Services\nLes informations présentées sont indicatives. Aucun engagement contractuel n'est créé par la simple consultation du site.\n\n3. Responsabilité\nOPTIMISE Strategy met tout en œuvre pour fournir des informations exactes et à jour.\n\n4. Liens externes\nLes liens vers des sites tiers ne sauraient engager la responsabilité d'OPTIMISE Strategy.\n\n5. Droit applicable\nLe droit français est applicable.`,
  },
  politiqueCookies: {
    title: "Politique de Cookies",
    content: `Ce site utilise des cookies pour améliorer votre expérience.\n\nCookies essentiels\nNécessaires au fonctionnement du site.\n\nCookies analytiques\nMesurent l'audience du site (Google Analytics ou équivalent).\n\nCookies de fonctionnalité\nMémorisent vos préférences.\n\nGestion des cookies\nVous pouvez modifier vos préférences à tout moment via le bandeau de cookies.\n\nPour plus d'informations : Optimisestrategyworld@gmail.com`,
  },
};
