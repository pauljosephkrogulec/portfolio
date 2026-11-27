// All portfolio content lives here — edit this file to update the terminal output.

export const profile = {
  firstName: "Paul-Joseph",
  lastName: "Krogulec",
  role: "Développeur Back-End — Symfony & API Platform",
  tagline:
    "Développeur Back-End passionné par l'architecture propre, la performance et les bonnes pratiques. 3 ans d'expérience en Symfony en production, contributeur officiel API Platform. Spécialiste des systèmes asynchrones (Messenger) et des APIs performantes, motivé par les défis techniques ambitieux et les opportunités entrepreneuriales.",
  languages: ["Français", "Anglais"],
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
      "Optimisation des requêtes SQL et amélioration des performances",
    ],
  },
  {
    company: "LES-TILLEULS.COOP",
    position: "Développeur Back-End",
    period: "2021 — 2023",
    tasks: [
      "ASN Téléservices : application critique pour entreprises nucléaires (données sensibles)",
      "Création et maintenance d'APIs REST et webservices en Symfony",
      "Résolution de bugs complexes, refactoring legacy, outil d'administration eTools",
      "TMA multisites : maintenance du CMS d'un réseau d'autopartage",
    ],
  },
];

export const education = [
  { institution: "Faculté de Lens", degree: "Licence Informatique", period: "2019 — 2021" },
  { institution: "Lycée André Malraux", degree: "BTS SIO option SLAM", period: "2017 — 2019" },
];

export const projects: {
  title: string;
  status: string | null;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Contributeur officiel API Platform",
    status: "Open source",
    description:
      "Framework de référence pour les APIs REST/GraphQL en PHP. Expertise reconnue par la communauté open source.",
    tech: ["PHP", "Symfony", "API Platform"],
    links: [{ label: "profil contributeur ↗", href: profile.contributorUrl }],
  },
  {
    title: "MangaDex",
    status: "En développement",
    description:
      "Plateforme de lecture de manga full-stack : mises à jour en temps réel, interface d'administration automatique, support REST / GraphQL / Hydra.",
    tech: ["PHP 8.4", "Symfony 7.2", "API Platform", "Next.js 15", "React 19 (PWA)", "Tailwind CSS", "PostgreSQL", "Docker", "Kubernetes"],
    links: [{ label: "code source ↗", href: "https://github.com/pauljosephkrogulec/mangadex" }],
  },
];

export const socials = [
  { label: "GitHub", href: profile.githubUrl, handle: "pauljosephkrogulec" },
  { label: "Twitter / X", href: "https://x.com/Paul_josephK", handle: "@Paul_josephK" },
  { label: "API Platform", href: profile.contributorUrl, handle: "Contributor" },
  { label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
];
