import { autreLangue, lien, localeDe } from "@/lib/i18n";
/** Prise de rendez-vous maison (src/app/rendez-vous), branchée sur l'agenda Google de Ben. */
export const RDV_URL = "/rendez-vous";
export const AUDIT_PARC_URL = "/rendez-vous/audit-offert-parc-de-loisir";

export const HERO = {
  title: "L'agence de Growth Marketing",
  titleHighlight: "qui vitamine votre croissance",
  cta: "Prendre Rendez-vous",
} as const;

/** Origine publique du site. Sert aux métadonnées, au sitemap et au robots.txt. */
export const SITE_URL = "https://www.banana-growth.agency";

/** Racine de l'univers parcs de loisirs. */
export const PARC_HREF = "/accompagnement-marketing-digital-parc-de-loisir";

/** Version espagnole de la landing parcs (parques de ocio). L'ancienne URL Wix,
 *  /agencia-marketing-digital-parque-de-ocio, y redirige en 301. */
export const PARC_ES_HREF = "/es/agencia-marketing-digital-parque-de-ocio";

/**
 * Navigation contextuelle.
 *
 * Sept entrées dans une seule barre devenaient illisibles. Le site se lit
 * désormais en deux univers : l'agence, et les parcs de loisirs. Chacun
 * n'affiche que ses propres liens, plus une pastille mise en avant qui sert
 * à la fois de porte d'entrée et de repère de section.
 *
 * `highlight` marque l'entrée qui bascule d'un univers à l'autre.
 */
export type NavLink = {
  label: string;
  href: string;
  highlight?: boolean;
};

/** Barre affichée sur le site principal. */
export const NAV_AGENCE: readonly NavLink[] = [
  { label: "Manifesto", href: "/#manifesto" },
  { label: "Nos services", href: "/#services" },
  { label: "Avis", href: "/#avis" },
  { label: "Use Case", href: "/#use-cases" },
  { label: "Parcs de loisirs", href: PARC_HREF, highlight: true },
];

/** Barre affichée dans l'univers parcs de loisirs. */
export const NAV_PARC: readonly NavLink[] = [
  { label: "Parcs de loisirs", href: PARC_HREF, highlight: true },
  { label: "Outils", href: "/logiciel-gestion-parc-de-loisirs" },
  { label: "Taggage", href: "/plan-de-taggage-parc-de-loisirs" },
  { label: "L'agence", href: "/" },
];

/**
 * Pied de page : pas de contrainte de place, on montre les deux univers.
 * C'est aussi ce qui garde les pages ressources maillées depuis tout le site.
 */
export const NAV_FOOTER: readonly NavLink[] = [
  { label: "Manifesto", href: "/#manifesto" },
  { label: "Nos services", href: "/#services" },
  { label: "Avis", href: "/#avis" },
  { label: "Use Case", href: "/#use-cases" },
  { label: "Parcs de loisirs", href: PARC_HREF },
  { label: "Outils de gestion", href: "/logiciel-gestion-parc-de-loisirs" },
  { label: "Plans de taggage", href: "/plan-de-taggage-parc-de-loisirs" },
];

/** Les chemins qui appartiennent à l'univers parcs de loisirs. */
const PREFIXES_PARC = [
  // Couvre la landing parc de loisir et toutes les pages secteurs.
  "/accompagnement-marketing-digital-",
  "/logiciel-gestion-parc-de-loisirs",
  "/plan-de-taggage-parc-de-loisirs",
];

/** Libellés espagnols des barres, indexés par le libellé français. */
const LIBELLES_ES: Record<string, string> = {
  Manifesto: "Manifiesto",
  "Nos services": "Servicios",
  Avis: "Opiniones",
  "Use Case": "Casos de éxito",
  "Parcs de loisirs": "Parques de ocio",
  Outils: "Herramientas",
  Taggage: "Etiquetado",
  "L'agence": "La agencia",
  "Outils de gestion": "Software de gestión",
  "Plans de taggage": "Planes de etiquetado",
};

/** Version espagnole d'une barre : libellés traduits, liens vers /es. */
export function navEs(liens: readonly NavLink[]): NavLink[] {
  return liens.map((l) => ({
    ...l,
    label: LIBELLES_ES[l.label] ?? l.label,
    href: lien("es", l.href),
  }));
}

export function navPour(pathname: string): readonly NavLink[] {
  const es = localeDe(pathname) === "es";
  const cheminFr = es ? autreLangue(pathname).href : pathname;
  const liens = PREFIXES_PARC.some((p) => cheminFr.startsWith(p))
    ? NAV_PARC
    : NAV_AGENCE;
  return es ? navEs(liens) : liens;
}

export const CLIENTS = [
  { name: "OnlyKart", file: "onlykart" },
  { name: "Space", file: "space" },
  { name: "Evermind", file: "evermind" },
  { name: "Prison Island", file: "prison-island" },
  { name: "Emily's Pillow", file: "emilys" },
  { name: "O'Scarlett", file: "oscarlett" },
  { name: "Fun Space", file: "funspace" },
  { name: "Overland", file: "overland" },
  { name: "Ludykid", file: "ludykid" },
  { name: "Laser Karting", file: "laser-karting" },
  { name: "Classic Racing School", file: "karting-club" },
  { name: "Colonies", file: "colonies" },
  { name: "Golden Moustache", file: "golden-moustache" },
  { name: "Cercle", file: "cercle" },
  { name: "Mister EV", file: "mister-ev" },
  { name: "The Family", file: "the-family" },
  { name: "The Artist Academy", file: "the-artist" },
  { name: "Héritage", file: "heritage" },
  { name: "Nikito", file: "nikito" },
  { name: "Kute & Connect", file: "kute-connect" },
  { name: "M6 Publicité", file: "m6" },
] as const;

/** Clients parcs de loisirs : bandeau des pages parc (uniquement des parcs). */
export const CLIENTS_PARCS = [
  { name: "OnlyKart", file: "onlykart" },
  { name: "Prison Island", file: "prison-island" },
  { name: "Fun Space", file: "funspace" },
  { name: "Ludykid", file: "ludykid" },
  { name: "Laser Karting", file: "laser-karting" },
  { name: "Classic Racing School", file: "karting-club" },
  { name: "Nikito", file: "nikito" },
  { name: "O'Scarlett", file: "oscarlett" },
] as const;

export const PROBLEM = {
  title: "Vous stagnez dans votre croissance ?",
  intro:
    "Il ne suffit pas de dépenser de l'argent sur Meta ou Google pour faire de la croissance.",
  lines: [
    "Aujourd'hui, les tendances évoluent vite. Et vos concurrents aussi.",
    "Chaque semaine sans stratégie claire est une opportunité qu'ils prennent à votre place.",
    "Créer une synergie entre vos canaux d'acquisition et leurs algorithmes est fondamental pour votre succès.",
  ],
  punch: "Et chez Banana Growth Agency, c'est ce que l'on fait de mieux.",
  outro:
    "Nous créons des stratégies marketing sur-mesure multicanaux qui garantissent le ROI de nos clients.",
} as const;

export const DIFFERENTIATION = {
  title: "En quoi sommes-nous différents ?",
  lines: [
    "Depuis 10 ans, nous concevons, mettons en place et analysons chaque stratégie que nous déployons.",
    "Nous maîtrisons les dynamiques actuelles de communication, les enjeux techniques et l'orchestration des canaux pour en tirer un maximum de performance.",
    "En prenant pleinement en main l'ensemble des sujets d'acquisition, nous garantissons des résultats concrets.",
  ],
  highlights: [
    "C'est simple : nous nous occupons de tout.",
    "Notre seul objectif : vous faire gagner de l'argent.",
  ],
  closing:
    "Prenons rendez-vous. En 30 minutes, nous identifierons ensemble les principaux leviers d'optimisation.",
} as const;

export const SERVICES_HEADING = "Un cocktail de services qui porte ses fruits";

export const SERVICES = [
  {
    title: "Stratégie",
    desc: "Nous proposons une roadmap selon vos objectifs.",
    icon: "target",
  },
  {
    title: "Data",
    desc: "Nous implémentons des trackers qui nourrissent les algorithmes.",
    icon: "analytics",
  },
  {
    title: "SEO",
    desc: "Nous créons des sites internet et des stratégies SEO que Google adore.",
    icon: "web",
  },
  {
    title: "Visuels & Vidéos",
    desc: "Nous élaborons des contenus créatifs à forte performance.",
    icon: "video",
  },
  {
    title: "Paid Marketing",
    desc: "Nous optimisons vos comptes publicitaires SEA & Social Ads.",
    icon: "rocket",
  },
  {
    title: "CRM & Emailing",
    desc: "Nous optimisons l'ensemble de votre CRM & votre lead gen.",
    icon: "email",
  },
  {
    title: "Copywriting",
    desc: "Nous écrivons des textes qui génèrent du chiffre d'affaires.",
    icon: "content",
  },
  {
    title: "Performance",
    desc: "Nous analysons et maximisons vos volumes de marge.",
    icon: "growth",
  },
  {
    title: "CRO",
    desc: "Nous optimisons votre taux de conversion et augmentons vos ventes.",
    icon: "roi",
  },
] as const;

export const PROCESS = [
  {
    step: "1",
    desc: "Vous réservez un rendez-vous avec notre équipe.",
  },
  {
    step: "2",
    desc: "Nous échangeons sur vos objectifs, votre modèle d'affaire, votre stratégie d'acquisition actuelle.",
  },
  {
    step: "3",
    desc: "Nous présentons une offre d'accompagnement sur-mesure qui se déroulera sur 30 jours.",
  },
  {
    step: "4",
    desc: "Nous travaillons à fond les bananes pendant 30 jours pour structurer une stratégie d'acquisition sur-mesure et scalable.",
  },
] as const;

export const USE_CASES = [
  {
    channel: "Meta Ads",
    context: "E-Commerce qui souhaite scaler",
    headline: "x15 sur le CA mensuel en 6 mois",
    detail: "De 10 000€ à 150 000€/mois sur Meta Ads",
    image: "meta-leads",
  },
  {
    channel: "Google Ads",
    context: "Business à forte intention d'achat",
    headline: "x20 sur le CA mensuel en 12 mois",
    detail: "De 7 000€ à 170 000€/mois de CA",
    image: "google-ads",
  },
  {
    channel: "SEO",
    context: "E-Commerce à forte saisonnalité",
    headline: "De 100 à 900 clics/jour en 12 mois",
    detail: "Croissance du trafic organique multipliée par 9",
    image: "seo-search-console",
  },
  {
    channel: "Acquisition 360°",
    context: "E-Commerce BtoC sur Shopify",
    headline: "+490% de CA d'une année à l'autre",
    detail: "Stratégie d'acquisition complète déployée",
    image: "shopify-490",
  },
  {
    channel: "Meta Ads",
    context: "E-Commerce qui souhaite maximiser sa marge",
    headline: "ROAS de 560%",
    detail:
      "20 000€ de CA supplémentaire par mois pour 3 650€ de dépenses",
    image: "meta-roas",
  },
  {
    channel: "Lead Gen B2B",
    context: "Génération de leads (brochure d'informations)",
    headline: "~75 prospects/mois à moins de 5€/lead",
    detail:
      "Leads qualifiés : nom, prénom, email, téléphone, entreprise, poste",
    image: "meta-scale",
  },
  {
    channel: "SEO",
    context: "E-Commerce qui veut augmenter son trafic organique",
    headline: "De 60 à 500 clics/jour en 6 mois",
    detail: "Trafic organique multiplié par 8",
    image: "seo-clicks",
  },
] as const;

export const TESTIMONIAL = {
  heading: "Ils adorent notre cocktail",
  quote:
    "Ultra professionnels et réactifs, ils ont su analyser et corriger des erreurs liées au e-commerce. Ils ont augmenté les revenus tout en faisant attention à notre marge. Ce sont des « game changers » dans la vie d'une entreprise.",
  author: "Laure Lagarde",
  role: "Fondatrice & PDG d'Emily's Pillow",
} as const;

export const TESTIMONIALS = [
  {
    quote:
      "Sérieux, pro, force de proposition, disponible… tout ce dont on peut rêver quand on cherche un accompagnement.",
    author: "Hugo Perpere",
    role: "Fondateur & PDG, Nikito",
    photo: "home-hugo-perpere",
    logo: "nikito",
    company: "Nikito",
  },
  {
    quote:
      "Très bonne expertise, une bonne pédagogie et un bon drive de growth. Je recommande !",
    author: "Hugo Manoukian",
    role: "Investisseur & Co-fondateur, Maison Serena",
    photo: "home-hugo-manoukian",
    logo: "maison-serena",
    company: "Maison Serena",
  },
  {
    quote:
      "Ultra professionnels et réactifs, ils ont su analyser et corriger des erreurs liées au e-commerce. Ils ont augmenté les revenus tout en faisant attention à notre marge. Ce sont des « game changers » dans la vie d'une entreprise.",
    author: "Laure Lagarde",
    role: "Fondatrice & PDG, Emily's Pillow",
    photo: "home-laure-lagarde",
    logo: "emilys",
    company: "Emily's Pillow",
  },
  {
    quote:
      "En seulement deux mois, nous avons observé une augmentation significative du trafic, du panier moyen et des ventes, le tout en maintenant un suivi rigoureux de la rentabilité.",
    author: "Marie Esquellisse",
    role: "Co-fondatrice, Cercle",
    photo: "home-marie-esquellisse",
    logo: "cercle",
    company: "Cercle",
  },
  {
    quote:
      "Ils ont été très rapides pour comprendre et analyser nos besoins. Ils ont proposé des solutions efficaces à un très bon rapport qualité-prix. C'est très rare de rencontrer de bons marketeurs avec une vision globale et digitale.",
    author: "Laurent Houitte",
    role: "Fondateur & PDG, Kite & Connect",
    photo: "home-laurent-houitte",
    logo: "kute-connect",
    company: "Kite & Connect",
  },
  {
    quote:
      "Ce qui les distingue, c'est leur aptitude à combiner une analyse minutieuse des données avec une compréhension instinctive du marché et des tendances. Je recommande à 100% !",
    author: "Emeline Siron",
    role: "Fondatrice & PDG, Evermind",
    photo: "home-emeline-siron",
    logo: "evermind",
    company: "Evermind",
  },
] as const;

export const FINAL_CTA = {
  title: "Prêt à vitaminer votre croissance ?",
  subtitle: "Réservez votre audit gratuit.",
  cta: "Prendre Rendez-vous",
} as const;

export const CONTACT = {
  title: "Une question ?",
  subtitle: "Notre équipe est à votre écoute.",
} as const;

export const FOOTER_TAGLINE =
  "L'agence de Growth Marketing qui vitamine la croissance des entreprises ambitieuses.";

/** Produit maison mis en avant en pied de page, sur toutes les pages. */
export const FOOTER_PRODUCT = {
  name: "Allocreator",
  href: "https://www.allocreator.com/",
  text: "la plateforme pour trouver des influenceurs et créateurs de contenus proche de votre établissement.",
};

/** Second outil gratuit en pied de page : maillage vers Vigile (indexé depuis le 15/12/2026). */
export const FOOTER_VIGILE = {
  name: "Vigile",
  href: "https://vigile.banana-growth.agency/",
  hrefEs: "https://vigile.banana-growth.agency/en",
  text: "les alertes locales gratuites pour les parcs de loisirs : grèves, météo, événements, concurrents.",
  textEs: "alertas locales gratuitas para negocios de ocio: huelgas, meteorología, eventos, competencia.",
};

/* ─────────────────────────────────────────────────────────────
   Landing dédiée : parcs de loisirs indoor & outdoor
   ───────────────────────────────────────────────────────────── */
export const PARC = {
  hero: {
    eyebrow: "Parcs de loisirs indoor & outdoor",
    title: "L'agence de Growth Marketing dédiée aux",
    titleHighlight: "parcs de loisirs",
    subtitle:
      "Nous générons de la fréquentation pour les acteurs du loisir actif — indoor comme outdoor — avec une méthode clés en main, réplicable et mesurable.",
    cta: "Réserver mon audit",
  },
  problem: {
    eyebrow: "Vous gérez un parc de loisir ?",
    lines: [
      "Chez Banana Growth Agency, nous avons plus de 5 ans d'expérience dans la génération de fréquentation pour les acteurs du loisir actif.",
      "Nous savons à quel point le marketing peut être complexe et chronophage pour les équipes opérationnelles.",
      "Sans compter que le ROI de vos actions marketing reste souvent flou.",
    ],
    punch:
      "Nous avons développé une méthode unique, clés en main, réplicable et mesurable, pour maximiser le taux de remplissage de votre parc.",
  },
  stats: [
    { value: "+20 acteurs", label: "du loisir accompagnés avec succès" },
    { value: "+5 ans", label: "d'expérience dans le loisir" },
    { value: "1 méthode", label: "Scalable et réplicable" },
  ],
  mission: {
    eyebrow: "Notre mission",
    title: "Notre mission est simple",
    lines: [
      "Nous simplifions votre marketing et transmettons à vos équipes les méthodes, process et stratégies nécessaires pour accélérer votre croissance.",
      "Nous pilotons votre stratégie marketing, afin que vous puissiez vous concentrer sur l'essentiel : l'expérience client et la gestion de votre parc.",
    ],
    ctaTitle: "Prêt(e) à booster la fréquentation de votre parc ?",
    ctaText:
      "Prenons rendez-vous. En 30 minutes, nous identifierons ensemble vos principaux leviers d'optimisation.",
    cta: "Réserver mon audit",
  },
  services: [
    {
      title: "Stratégie Digitale",
      desc: "Des stratégies éprouvées pour booster la fréquentation.",
      icon: "target",
    },
    {
      title: "Suivi de Campagnes",
      desc: "Des campagnes conçues et pilotées pour remplir votre parc.",
      icon: "growth",
    },
    {
      title: "SEO & Site web",
      desc: "Création de site internet et stratégies SEO que Google adore.",
      icon: "web",
    },
    {
      title: "Tracking",
      desc: "Des trackers qui nourrissent les algorithmes et maximisent votre CA.",
      icon: "analytics",
    },
    {
      title: "Reporting",
      desc: "Rapports détaillés pour suivre, ajuster et maximiser vos résultats.",
      icon: "roi",
    },
    {
      title: "Paid Marketing",
      desc: "Nous optimisons vos comptes publicitaires SEA & Social Ads.",
      icon: "rocket",
    },
    {
      title: "Visuels & Vidéos",
      desc: "Des contenus créatifs pensés pour la performance.",
      icon: "video",
    },
    {
      title: "Stratégie d'influence",
      desc: "Connectez votre marque aux créateurs qui font cliquer.",
      icon: "influence",
    },
    {
      title: "Accompagnement",
      desc: "Un coaching complet pour former vos équipes et booster vos résultats.",
      icon: "partnership",
    },
  ],
  testimonials: [
    {
      quote:
        "Banana Growth Agency vous accompagne avec dynamisme, enthousiasme et intelligence dans votre stratégie de marketing digital. Ils permettent aussi de vulgariser cet aspect désormais clef de la communication mais pas toujours accessible et compréhensible par tous. En tant qu'entrepreneur dans le loisirs depuis plus de 20 ans, ils viennent nous donner LE coup de pouce essentiel dans un secteur en pleine croissance et de plus en plus concurrentiel.",
      author: "Sylvain Houeix",
      role: "Directeur Général, Overland Games",
      photo: "parc-01",
      logo: "overland",
      company: "Overland Games",
    },
    {
      quote:
        "Banana Growth Agency nous apportent un accompagnement complet et constant sur nos sujets de marketing digital, toujours avec une grande réactivité. J'ai particulièrement apprécié leur approche : simples, organisés, toujours force de proposition et capables de challenger nos habitudes pour aller plus loin. Leur expertise du digital appliquée aux loisirs actifs fait vraiment la différence. Mon équipe et moi sommes ravis de cette collaboration, que je recommande sans réserve.",
      author: "Emeric Ruget",
      role: "Président OnlyKart, Lyon",
      photo: "parc-02",
      logo: "onlykart",
      company: "OnlyKart",
    },
    {
      quote:
        "Banana Growth s'occupent de la communication de plusieurs sociétés avec lesquelles je travaille. Très modernes dans leur approche, ils vont droit au but pour maximiser l'efficacité. Moins de blabla plus d'action et des choses concrètes mises en place ! Le tout, bien sûr, en restant disponible et en expliquant les choses de manière pédagogique ! L'adaptation se fait avec chaque client, parfait pour moi !",
      author: "Guillaume Groell",
      role: "Indoor Entertainment Entrepreneur, SPACE",
      photo: "parc-03",
      logo: "space",
      company: "SPACE",
    },
    {
      quote:
        "Sérieux, pro, force de proposition, disponible… tout ce dont on peut rêver quand on cherche un accompagnement.",
      author: "Hugo Perpere",
      role: "Fondateur & PDG de Nikito",
      photo: "parc-04",
      logo: "nikito",
      company: "Nikito",
    },
  ],
  faq: [
    {
      q: "Quel doit être le budget ?",
      a: "Il n'y a pas de minimum imposé pour vos campagnes publicitaires. Le budget Ads est défini et ajusté en fonction de la taille de votre parc, de la saisonnalité et de vos objectifs de fréquentation. À noter : ce budget est distinct de nos honoraires mensuels. Notre rôle est d'optimiser chaque euro investi pour maximiser vos résultats.",
    },
    {
      q: "Comment ça fonctionne ?",
      a: "Nous activons les leviers les plus performants pour votre parc : SEO, Meta Ads, Google Ads et Marketing d'influence. Nous connaissons déjà quels mots-clés et quelles audiences génèrent des réservations, nous concentrons donc vos investissements uniquement sur ce qui fonctionne. Notre méthode est simple : des techniques éprouvées, testées sur d'autres parcs, que nous adaptons à votre situation pour créer un véritable cercle vertueux de croissance.",
    },
    {
      q: "Quels leviers marketing activez-vous pour un parc de loisirs ?",
      a: "Selon vos objectifs : la stratégie digitale, les campagnes Google Ads et Meta Ads, le SEO et le site internet, le tracking des réservations, le reporting, les visuels et vidéos, l'influence avec des créateurs proches de votre parc, et la formation de vos équipes. Nous ne vendons pas un catalogue : nous commençons par les deux ou trois leviers qui auront le plus d'impact sur votre fréquentation.",
    },
    {
      q: "En combien de temps puis-je avoir un retour sur investissement ?",
      a: "Nous pouvons déployer une stratégie Google Ads et Meta Ads ultra-optimisée en moins de 15 jours. Notre objectif : générer +20 % de fréquentation – nouveaux visiteurs et clients réguliers – dès les 45 premiers jours.",
    },
    {
      q: "Y a-t-il un contrat ?",
      a: "Non, aucun engagement. Vous êtes libre d'arrêter la collaboration à tout moment, sans justification. Nous préférons nous concentrer sur ce qui compte vraiment : vous apporter de la valeur, obtenir des résultats concrets et vous satisfaire pleinement. Notre approche repose sur la confiance et la performance, pas sur les contraintes contractuelles.",
    },
    {
      q: "Pourquoi vous choisir ?",
      a: "Nous accompagnons déjà +20 acteurs du loisir en France et connaissons parfaitement leurs enjeux. De la publicité à la data, de la création de contenus à l'influence, nous maîtrisons tous les leviers de croissance. Notre mission : augmenter votre visibilité, attirer plus de visiteurs et booster votre chiffre d'affaires.",
    },
    {
      q: "Que se passe-t-il pendant l'audit offert ?",
      a: "En 30 minutes, nous passons en revue votre présence en ligne (site, fiche Google, campagnes, suivi des réservations) et identifions ensemble les principaux leviers d'optimisation pour votre parc. Vous repartez avec des pistes concrètes, que vous travailliez avec nous ou non.",
    },
  ],
  finalCta: {
    title: "Votre croissance commence ici.",
    subtitle: "Réservez votre audit gratuit et remplissez votre parc.",
    cta: "Réserver mon audit",
  },
  ui: {
    contactCta: "Envoyer un message",
    servicesEyebrow: "Nos services",
    servicesTitle: "Un cocktail de services qui",
    servicesHighlight: "porte ses fruits",
    testimonialsEyebrow: "Avis",
    testimonialsTitle: "Ils nous font déjà",
    testimonialsHighlight: "confiance",
    faqTitle: "Les questions",
    faqHighlight: "fréquentes",
    teamAlt: "L'équipe Banana Growth Agency",
  },
} as const;
