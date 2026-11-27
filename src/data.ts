// All portfolio content lives here — edit this file to update the terminal output.

export const profile = {
  firstName: "Paul-Joseph",
  lastName: "Krogulec",
  role: "Développeur Back-End — Symfony & API Platform",
  tagline:
    "Développeur back-end passionné par l'architecture propre, la performance et les bonnes pratiques.",
  email: "krogulec.work@gmail.com",
  location: "Lambersart, 59130 — France",
  githubUrl: "https://github.com/pauljosephkrogulec",
  contributorUrl: "https://api-platform.com/community/contributors/pauljosephkrogulec/",
  cvUrl: "/cv.pdf",
};

export const skills = [
  { category: "Backend", items: ["PHP 8.4", "Symfony", "API Platform", "Messenger", "Doctrine"] },
  { category: "Frontend", items: ["JavaScript", "TypeScript", "React", "jQuery"] },
  { category: "DevOps", items: ["Git", "Docker", "CI/CD", "Bash"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL"] },
  { category: "Tests", items: ["PHPUnit", "Playwright"] },
  { category: "Qualité", items: ["SOLID", "RGPD", "Sécurité", "Code Review"] },
];

export const experiences = [
  {
    company: "SOGEC MARKETING",
    position: "Développeur Back-End",
    period: "2024 — 2024",
    tasks: [
      "Intégration de tâches asynchrones via Symfony Messenger sur toutes les plateformes",
      "Sécurisation du projet : gestion d'accès, RGPD, vérification des fichiers entrants",
      "Optimisation des requêtes SQL",
    ],
  },
  {
    company: "LES-TILLEULS.COOP",
    position: "Développeur Back-End",
    period: "2021 — 2024",
    tasks: [
      "ASN Téléservices : application pour entreprises avec matériel nucléaire, déclarations d'accidents",
      "Résolution de bugs sur code legacy, création d'API et webservices",
      "eTools : outil d'administration pour boulangeries industrielles",
      "TMA sur CMS multisites réseau d'autopartage (Symfony + Sonata Page)",
    ],
  },
];

export const education = [
  { institution: "Faculté de Lens", degree: "Licence Informatique", period: "2019 — 2021" },
  { institution: "Lycée André Malraux", degree: "BTS SIO option SLAM", period: "2017 — 2019" },
];

export const projects = [
  {
    title: "MangaDex",
    status: "En développement",
    description:
      "Plateforme de lecture de manga full-stack. Frontend PWA avec Next.js 15 et React 19, backend API avec Symfony 7.2 et API Platform. Mises à jour en temps réel, interface d'administration automatique, support REST, GraphQL et Hydra.",
    tech: ["PHP 8.4", "Symfony 7.2", "API Platform", "Next.js 15", "React 19", "TypeScript", "PostgreSQL", "Docker", "Kubernetes"],
    githubUrl: "https://github.com/pauljosephkrogulec/mangadex",
    liveUrl: null as string | null,
  },
];

export const socials = [
  { label: "GitHub", href: profile.githubUrl, handle: "pauljosephkrogulec" },
  { label: "Twitter / X", href: "https://x.com/Paul_josephK", handle: "@Paul_josephK" },
  { label: "API Platform", href: profile.contributorUrl, handle: "Contributor" },
  { label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
];
