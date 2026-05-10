export type BlogCategory = "IA" | "Data" | "Developpement" | "Transformation Digitale";
export type BlogStatus = "Publie" | "Brouillon";

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export type BlogArticle = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  image: string;
  views: number;
  status: BlogStatus;
  tags: string[];
  content: BlogContentBlock[];
};

export const BLOG_STORAGE_KEY = "breedgitalBlogArticles";

export const categoryLabels: Record<BlogCategory, string> = {
  IA: "IA",
  Data: "Data",
  Developpement: "Développement",
  "Transformation Digitale": "Transformation Digitale",
};

export const categoryColors: Record<BlogCategory, { color: string; bg: string }> = {
  IA: { color: "#9B59B6", bg: "#9B59B618" },
  Data: { color: "#4FC3F7", bg: "#4FC3F718" },
  Developpement: { color: "#2ECC71", bg: "#2ECC7118" },
  "Transformation Digitale": { color: "#FF5C35", bg: "#FF5C3518" },
};

export const blogCategories = ["Tous", "IA", "Data", "Developpement", "Transformation Digitale"] as const;

export const seedBlogArticles: BlogArticle[] = [
  {
    id: 1,
    slug: "ai-business",
    title: "L'Intelligence Artificielle au service des entreprises algeriennes",
    excerpt:
      "Decouvrez comment l'IA peut transformer votre business et optimiser vos processus metier pour gagner en competitivite.",
    category: "IA",
    date: "15 Avril 2026",
    readTime: "5 min",
    author: "Lyes Younes Asmar",
    image: "photo-1677442135703-1787eea5ce01",
    views: 342,
    status: "Publie",
    tags: ["Intelligence Artificielle", "Transformation Digitale", "Machine Learning", "Algerie"],
    content: [
      {
        type: "paragraph",
        text:
          "L'Intelligence Artificielle n'est plus une technologie futuriste reservee aux geants de la tech. Elle devient accessible aux entreprises algeriennes de toutes tailles.",
      },
      { type: "heading", text: "Pourquoi l'IA est strategique" },
      {
        type: "list",
        items: [
          "Automatiser les taches repetitives et liberer du temps pour les equipes.",
          "Ameliorer la prise de decision grace a l'analyse de donnees en temps reel.",
          "Personnaliser l'experience client avec des recommandations et assistants intelligents.",
          "Optimiser les couts en reduisant les erreurs et en anticipant les besoins.",
        ],
      },
      { type: "heading", text: "Comment demarrer un projet IA" },
      {
        type: "list",
        items: [
          "Auditer les processus et identifier les cas d'usage a forte valeur.",
          "Creer un proof of concept pour valider rapidement la faisabilite.",
          "Deployer progressivement pour limiter les risques operationnels.",
          "Former les equipes pour rendre la solution durable.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Avec le bon accompagnement, l'IA devient un levier concret de modernisation, d'efficacite et de retour sur investissement.",
      },
    ],
  },
  {
    id: 2,
    slug: "data-analytics",
    title: "Data Analytics : Comment exploiter vos donnees pour mieux decider",
    excerpt:
      "Les meilleures pratiques pour transformer vos donnees brutes en insights actionnables et decisions eclairees.",
    category: "Data",
    date: "10 Avril 2026",
    readTime: "7 min",
    author: "Lyes Younes Asmar",
    image: "photo-1551288049-bebda4e38f71",
    views: 287,
    status: "Publie",
    tags: ["Data Analytics", "Business Intelligence", "Big Data", "Visualisation"],
    content: [
      {
        type: "paragraph",
        text:
          "Les donnees sont devenues un actif majeur. Mais les collecter ne suffit pas : il faut les analyser, les contextualiser et les transformer en decisions.",
      },
      { type: "heading", text: "Les quatre niveaux d'analyse" },
      {
        type: "list",
        items: [
          "Descriptive : comprendre ce qui s'est passe.",
          "Diagnostic : identifier pourquoi cela s'est produit.",
          "Predictive : anticiper ce qui peut arriver.",
          "Prescriptive : recommander les meilleures actions.",
        ],
      },
      { type: "heading", text: "Bonnes pratiques" },
      {
        type: "list",
        items: [
          "Definir des objectifs business clairs avant de collecter davantage de donnees.",
          "Verifier la qualite, la coherence et la fraicheur des donnees.",
          "Centraliser les sources critiques dans une architecture fiable.",
          "Construire des dashboards lisibles, utiles et actionnables.",
        ],
      },
      {
        type: "paragraph",
        text:
          "Une strategie data efficace commence rarement par l'outil. Elle commence par les questions metier auxquelles l'entreprise doit repondre.",
      },
    ],
  },
  {
    id: 3,
    slug: "web-trends",
    title: "Les tendances du developpement web en 2026",
    excerpt:
      "React, Next.js, Tailwind CSS : tour d'horizon des technologies incontournables pour cette annee.",
    category: "Developpement",
    date: "5 Avril 2026",
    readTime: "6 min",
    author: "Mohamed Amine Asmar",
    image: "photo-1547658719-da2b51169166",
    views: 256,
    status: "Publie",
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Web Performance"],
    content: [
      {
        type: "paragraph",
        text:
          "Le developpement web continue d'evoluer vite. Les attentes portent autant sur la performance que sur la maintenabilite et l'experience utilisateur.",
      },
      { type: "heading", text: "Tendances fortes" },
      {
        type: "list",
        items: [
          "Architectures hybrides avec rendu serveur et ilots interactifs.",
          "TypeScript comme standard pour les applications serieuses.",
          "Utility-first CSS et design systems plus operationnels.",
          "Performance web mesuree en continu avec des budgets clairs.",
        ],
      },
      { type: "heading", text: "Ce qu'il faut retenir" },
      {
        type: "paragraph",
        text:
          "La meilleure stack est celle qui reduit le risque produit : rapide a livrer, simple a maintenir et adaptee a l'equipe qui la porte.",
      },
    ],
  },
  {
    id: 4,
    slug: "ml-guide",
    title: "Machine Learning : Par ou commencer ?",
    excerpt:
      "Guide pratique pour debuter avec le Machine Learning et creer vos premiers modeles predictifs.",
    category: "IA",
    date: "1 Avril 2026",
    readTime: "8 min",
    author: "Lyes Younes Asmar",
    image: "photo-1620712943543-bcc4688e7485",
    views: 0,
    status: "Brouillon",
    tags: ["Machine Learning", "Python", "Data Science", "IA", "Formation"],
    content: [
      {
        type: "paragraph",
        text:
          "Le Machine Learning peut sembler intimidant, mais il devient plus accessible quand on avance par projets simples et objectifs mesurables.",
      },
      { type: "heading", text: "Les bases a maitriser" },
      {
        type: "list",
        items: [
          "Python, NumPy et Pandas pour manipuler les donnees.",
          "Statistiques descriptives pour comprendre les distributions.",
          "Regression, classification et arbres de decision.",
          "Evaluation de modele pour mesurer les vrais resultats.",
        ],
      },
      { type: "heading", text: "Premier projet conseille" },
      {
        type: "paragraph",
        text:
          "Un modele de prediction de prix ou de demande est souvent un bon depart : les donnees sont comprehensibles et la valeur business est facile a expliquer.",
      },
    ],
  },
  {
    id: 5,
    slug: "digital-transformation",
    title: "Transformation digitale : Les etapes cles pour reussir",
    excerpt:
      "Methodologie complete pour mener a bien votre projet de transformation digitale en Algerie.",
    category: "Transformation Digitale",
    date: "28 Mars 2026",
    readTime: "10 min",
    author: "Lyes Younes Asmar",
    image: "photo-1519389950473-47ba0277781c",
    views: 198,
    status: "Publie",
    tags: ["Transformation Digitale", "Strategie", "Change Management", "Innovation"],
    content: [
      {
        type: "paragraph",
        text:
          "La transformation digitale n'est pas seulement une question d'outils. C'est une evolution des processus, des usages et de la maniere de livrer de la valeur.",
      },
      { type: "heading", text: "Les etapes cles" },
      {
        type: "list",
        items: [
          "Auditer la maturite digitale et les processus existants.",
          "Definir une vision claire et prioriser les chantiers.",
          "Obtenir l'adhesion du leadership et des equipes.",
          "Deployer progressivement avec des indicateurs de succes.",
          "Former, mesurer et ameliorer en continu.",
        ],
      },
      { type: "heading", text: "Pieges a eviter" },
      {
        type: "list",
        items: [
          "Choisir la technologie avant de clarifier le besoin.",
          "Sous-estimer la conduite du changement.",
          "Vouloir tout transformer en meme temps.",
          "Oublier la securite et la gouvernance des donnees.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "web-security",
    title: "Securite des applications web : Les bonnes pratiques",
    excerpt:
      "Protegez vos applications contre les vulnerabilites les plus courantes avec une approche inspiree des bonnes pratiques OWASP.",
    category: "Developpement",
    date: "22 Mars 2026",
    readTime: "6 min",
    author: "Mohamed Amine Asmar",
    image: "photo-1555949963-aa79dcee981c",
    views: 156,
    status: "Publie",
    tags: ["Securite", "OWASP", "Web Development", "Cybersecurite"],
    content: [
      {
        type: "paragraph",
        text:
          "La securite doit etre integree des le debut du developpement. Une application bien concue reduit fortement les risques d'incident.",
      },
      { type: "heading", text: "Mesures prioritaires" },
      {
        type: "list",
        items: [
          "Valider les entrees cote client et cote serveur.",
          "Utiliser des requetes preparees et un ORM fiable.",
          "Mettre en place HTTPS, HSTS et une Content Security Policy.",
          "Gerer les sessions et les roles cote serveur.",
          "Auditer regulierement les dependances.",
        ],
      },
      { type: "heading", text: "Culture securite" },
      {
        type: "paragraph",
        text:
          "La securite repose aussi sur les habitudes : revues de code, logs utiles, monitoring, mises a jour et plan de reponse aux incidents.",
      },
    ],
  },
];

export function getImageUrl(image: string, width = 500, height = 300) {
  return `https://images.unsplash.com/${image}?w=${width}&h=${height}&fit=crop&auto=format`;
}

export function createSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function getStoredBlogArticles(): BlogArticle[] {
  if (typeof window === "undefined") return seedBlogArticles;

  try {
    const stored = window.localStorage.getItem(BLOG_STORAGE_KEY);
    if (!stored) return seedBlogArticles;

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return seedBlogArticles;

    return parsed;
  } catch {
    return seedBlogArticles;
  }
}

export function saveBlogArticles(articles: BlogArticle[]) {
  window.localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(articles));
}
