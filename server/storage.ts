import {
  type User,
  type InsertUser,
  type PortfolioData,
  type Profile,
  type Presentation,
  type Competence,
  type Realisation,
  type Experience,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getPortfolioData(): Promise<PortfolioData>;
}

const sampleProfile: Profile = {
  id: "profile-1",
  firstName: "Mateo",
  lastName: "DIET",
  title: "Expert en Ingénierie Logicielle",
  photo: "",
  email: "contact@example.com",
  phone: "+33 6 00 00 00 00",
  linkedin: "https://linkedin.com/in/votre-profil",
  github: "https://github.com/votre-profil",
};

const samplePresentation: Presentation = {
  id: "presentation-1",
  values: "En tant qu'expert en ingénierie logicielle, je m'engage à développer des solutions responsables et durables. Je crois fermement que la technologie doit servir l'humain et contribuer positivement à la société.\n\nL'éthique et la qualité sont au cœur de ma pratique professionnelle. Je m'efforce de créer des logiciels accessibles, sécurisés et respectueux de l'environnement.",
  professionalProject: "Mon projet professionnel est de devenir un expert reconnu dans le développement de solutions logicielles innovantes. Je souhaite contribuer à des projets à fort impact, en combinant expertise technique et vision stratégique.\n\nÀ moyen terme, j'aspire à prendre des responsabilités de lead technique ou d'architecte logiciel, tout en restant proche du code et des équipes de développement.",
  humanQualities: "La rigueur et l'organisation sont mes principales forces. Je suis capable de gérer plusieurs projets simultanément tout en maintenant un haut niveau de qualité.\n\nMa curiosité intellectuelle me pousse à explorer constamment de nouvelles technologies et méthodologies. Je suis également reconnu pour mes capacités de communication et mon esprit d'équipe.",
  interests: "Passionné par les nouvelles technologies, je consacre une partie de mon temps libre à la veille technologique et à l'exploration de nouveaux frameworks et outils.\n\nEn dehors de l'informatique, je m'intéresse à [vos centres d'intérêt personnels : sport, musique, voyages, etc.].",
};

const sampleCompetences: Competence[] = [
  {
    id: "react",
    name: "React",
    type: "technical",
    icon: "⚛️",
    level: 4,
    levelLabel: "Confirmé",
    definition: "React est une bibliothèque JavaScript pour la construction d'interfaces utilisateur. Elle permet de créer des composants réutilisables et de gérer efficacement l'état de l'application.\n\nDans un contexte professionnel, React est devenu incontournable pour le développement d'applications web modernes et performantes.",
    proofElements: "J'ai utilisé React dans le cadre du projet [Nom du projet], où j'ai développé l'interface utilisateur complète de l'application. Cette expérience m'a permis de maîtriser les hooks, le context API et les patterns de composition.\n\nGrâce à cette compétence, j'ai pu réduire le temps de développement de 30% par rapport à une approche traditionnelle.",
    selfCriticism: "Je maîtrise les concepts fondamentaux de React et suis capable de développer des applications complexes de manière autonome. Cependant, je continue d'approfondir mes connaissances sur l'optimisation des performances et les patterns avancés.\n\nCette compétence est centrale dans mon profil d'expert en ingénierie logicielle, car elle me permet de créer des interfaces utilisateur modernes et réactives.",
    evolution: "Je souhaite atteindre un niveau expert en React, notamment en maîtrisant parfaitement les Suspense, les Server Components et l'écosystème Next.js.\n\nJe suis actuellement en autoformation sur ces sujets avancés.",
    relatedRealisations: ["projet-1", "projet-2"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    type: "technical",
    icon: "🟢",
    level: 4,
    levelLabel: "Confirmé",
    definition: "Node.js est un environnement d'exécution JavaScript côté serveur. Il permet de créer des applications backend performantes et scalables.\n\nNode.js est particulièrement adapté aux applications temps réel et aux API RESTful.",
    proofElements: "J'ai développé plusieurs API REST avec Node.js et Express dans le cadre de mes projets professionnels. Ces API gèrent des milliers de requêtes par jour avec des temps de réponse optimaux.",
    selfCriticism: "Ma maîtrise de Node.js me permet de développer des backends robustes et performants. Je suis conscient des limites de Node.js pour certains cas d'usage (calculs intensifs) et sais quand proposer des alternatives.",
    evolution: "Je continue d'approfondir mes connaissances sur les patterns de microservices et l'utilisation de TypeScript côté serveur.",
    relatedRealisations: ["projet-1", "projet-3"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    type: "technical",
    icon: "📘",
    level: 4,
    levelLabel: "Confirmé",
    definition: "TypeScript est un sur-ensemble de JavaScript qui ajoute le typage statique. Il améliore la qualité du code et facilite la maintenance des applications.",
    proofElements: "Tous mes projets récents sont développés en TypeScript. Cette pratique a significativement réduit le nombre de bugs en production.",
    selfCriticism: "Je maîtrise les concepts avancés de TypeScript (generics, utility types, conditional types) et suis capable de typer des APIs complexes.",
    evolution: "Je souhaite approfondir mes connaissances sur les patterns de type-safe au niveau architectural.",
    relatedRealisations: ["projet-1", "projet-2", "projet-3"],
  },
  {
    id: "sql",
    name: "SQL / Bases de données",
    type: "technical",
    icon: "🗃️",
    level: 3,
    levelLabel: "Autonome",
    definition: "SQL est le langage standard pour interagir avec les bases de données relationnelles. La maîtrise des bases de données est essentielle pour le développement d'applications.",
    proofElements: "J'ai conçu et optimisé des schémas de bases de données pour plusieurs projets, en utilisant PostgreSQL et MySQL.",
    selfCriticism: "Je suis capable de concevoir des schémas efficaces et d'écrire des requêtes optimisées. Je continue d'améliorer mes compétences en administration de bases de données.",
    evolution: "Je souhaite approfondir mes connaissances sur les bases de données NoSQL et les techniques d'optimisation avancées.",
    relatedRealisations: ["projet-2", "projet-4"],
  },
  {
    id: "git",
    name: "Git / Versioning",
    type: "technical",
    icon: "🔀",
    level: 4,
    levelLabel: "Confirmé",
    definition: "Git est un système de contrôle de version distribué, indispensable pour le travail en équipe et la gestion du code source.",
    proofElements: "J'utilise Git quotidiennement avec des workflows complexes (GitFlow, trunk-based development). Je suis capable de résoudre des conflits complexes et d'utiliser les fonctionnalités avancées.",
    selfCriticism: "Ma maîtrise de Git me permet de travailler efficacement en équipe et de maintenir un historique de code propre.",
    evolution: "Je continue d'explorer les fonctionnalités avancées et les bonnes pratiques de gestion de repositories.",
    relatedRealisations: ["projet-1", "projet-2", "projet-3", "projet-4", "projet-5"],
  },
  {
    id: "gestion-projet",
    name: "Gestion de projet",
    type: "human",
    icon: "📋",
    level: 3,
    levelLabel: "Autonome",
    definition: "La gestion de projet englobe la planification, l'organisation et le suivi des activités nécessaires à la réalisation d'un projet dans les délais et le budget impartis.",
    proofElements: "J'ai participé à la gestion de plusieurs projets en utilisant des méthodologies Agile (Scrum, Kanban). J'ai notamment coordonné une équipe de 4 développeurs sur un projet de 6 mois.",
    selfCriticism: "Je suis capable de planifier et suivre des projets de taille moyenne. Je continue de développer mes compétences en gestion des risques et communication avec les parties prenantes.",
    evolution: "Je souhaite obtenir une certification en gestion de projet (PMP ou équivalent) pour formaliser mes compétences.",
    relatedRealisations: ["projet-1", "projet-3"],
  },
  {
    id: "agilite",
    name: "Agilité",
    type: "human",
    icon: "🔄",
    level: 4,
    levelLabel: "Confirmé",
    definition: "L'agilité est une approche de gestion de projet favorisant la collaboration, l'adaptation au changement et la livraison continue de valeur.",
    proofElements: "J'ai travaillé dans plusieurs équipes Agile, participant activement aux rituels (daily, sprint review, retrospective). J'ai contribué à l'amélioration continue des processus.",
    selfCriticism: "Je maîtrise les principes et pratiques Agile et suis capable de les adapter au contexte de chaque projet.",
    evolution: "Je souhaite approfondir ma compréhension des frameworks de scaling Agile (SAFe, LeSS) pour les grandes organisations.",
    relatedRealisations: ["projet-1", "projet-2", "projet-4"],
  },
  {
    id: "communication",
    name: "Communication",
    type: "human",
    icon: "💬",
    level: 3,
    levelLabel: "Autonome",
    definition: "La communication est essentielle pour collaborer efficacement, présenter des idées et résoudre des problèmes en équipe.",
    proofElements: "J'ai présenté des solutions techniques à des clients non-techniques, animé des réunions d'équipe et rédigé de la documentation claire et accessible.",
    selfCriticism: "Je suis à l'aise pour communiquer à l'écrit comme à l'oral. Je continue d'améliorer ma capacité à vulgariser des concepts techniques complexes.",
    evolution: "Je souhaite développer mes compétences en prise de parole en public et en communication interpersonnelle.",
    relatedRealisations: ["projet-1", "projet-3"],
  },
  {
    id: "travail-equipe",
    name: "Travail en équipe",
    type: "human",
    icon: "👥",
    level: 4,
    levelLabel: "Confirmé",
    definition: "Le travail en équipe implique la collaboration, le partage de connaissances et la capacité à contribuer positivement à la dynamique de groupe.",
    proofElements: "J'ai travaillé dans des équipes pluridisciplinaires, contribuant à une atmosphère de travail positive et productive. J'ai mentoré des développeurs juniors.",
    selfCriticism: "Je suis reconnu pour mon esprit d'équipe et ma capacité à faciliter la collaboration. Je suis conscient de l'importance de l'écoute et de l'empathie.",
    evolution: "Je souhaite développer mes compétences en leadership d'équipe et en résolution de conflits.",
    relatedRealisations: ["projet-1", "projet-2", "projet-5"],
  },
  {
    id: "adaptabilite",
    name: "Adaptabilité",
    type: "human",
    icon: "🌊",
    level: 4,
    levelLabel: "Confirmé",
    definition: "L'adaptabilité est la capacité à s'ajuster rapidement aux changements, qu'ils soient technologiques, organisationnels ou contextuels.",
    proofElements: "J'ai su m'adapter à différents environnements de travail et technologies au cours de mon parcours. J'ai notamment appris un nouveau framework en 2 semaines pour répondre à un besoin urgent.",
    selfCriticism: "Mon adaptabilité est une de mes principales forces. Je suis capable de sortir de ma zone de confort et d'apprendre rapidement.",
    evolution: "Je continue de cultiver cette qualité en me confrontant régulièrement à de nouveaux défis.",
    relatedRealisations: ["projet-2", "projet-4"],
  },
];

const sampleRealisations: Realisation[] = [
  {
    id: "projet-1",
    name: "Application de Gestion Client",
    shortDescription: "Application web complète pour la gestion des clients et des prospections commerciales.",
    icon: "📊",
    presentation: "Cette application est un outil interne de gestion client permettant d'optimiser et de faciliter les processus de prospection employés par les commerciaux et les assistantes commerciales au sein de l'entreprise.",
    objectives: "L'objectif principal était de centraliser toutes les informations clients et de fluidifier le processus de prospection. Les enjeux incluaient l'amélioration de la productivité commerciale et la réduction des erreurs de suivi.\n\nLes risques identifiés concernaient l'adoption par les utilisateurs et la migration des données existantes.",
    steps: "J'ai commencé par l'analyse des besoins avec les utilisateurs finaux, puis j'ai conçu l'architecture technique de l'application.\n\nLe développement s'est fait en sprints de 2 semaines, avec des livraisons régulières et des retours utilisateurs intégrés à chaque itération.",
    actors: "J'ai collaboré avec le responsable commercial pour définir les besoins, l'équipe marketing pour les rapports, et le DSI pour les aspects techniques et sécurité.",
    results: "L'application a été déployée avec succès et est utilisée quotidiennement par 15 collaborateurs. Le temps de traitement des dossiers clients a été réduit de 40%.",
    future: "L'application continue d'évoluer avec de nouvelles fonctionnalités. Une version mobile est en cours de développement pour les commerciaux terrain.",
    criticalView: "Ce projet m'a permis de développer mes compétences full-stack et de comprendre l'importance de l'implication des utilisateurs dans le processus de développement. Si c'était à refaire, j'aurais intégré des tests automatisés plus tôt dans le projet.",
    relatedCompetences: ["react", "nodejs", "typescript", "gestion-projet", "agilite", "communication"],
  },
  {
    id: "projet-2",
    name: "Plateforme E-commerce",
    shortDescription: "Développement d'une plateforme de vente en ligne avec système de paiement intégré.",
    icon: "🛒",
    presentation: "Cette plateforme e-commerce a été développée pour permettre à une PME de vendre ses produits en ligne, avec un système de gestion des stocks et des commandes intégré.",
    objectives: "L'objectif était de créer une présence en ligne pour l'entreprise et de diversifier ses canaux de vente. Les enjeux concernaient la sécurité des paiements et l'expérience utilisateur.",
    steps: "Le projet a débuté par une étude de marché et un benchmark des solutions existantes. J'ai ensuite développé la plateforme en utilisant les meilleures pratiques du e-commerce.",
    actors: "J'ai travaillé avec le gérant de l'entreprise, un designer UX/UI externe, et un expert en sécurité des paiements.",
    results: "La plateforme a généré ses premières ventes dès le premier mois de mise en ligne, avec un taux de conversion de 3%.",
    future: "Des fonctionnalités de personnalisation et de recommandation sont prévues pour améliorer l'expérience client.",
    criticalView: "Ce projet m'a appris l'importance de la sécurité dans le développement web et les spécificités du e-commerce. L'optimisation des performances reste un axe d'amélioration.",
    relatedCompetences: ["react", "typescript", "sql", "agilite", "travail-equipe"],
  },
  {
    id: "projet-3",
    name: "API de Gestion Documentaire",
    shortDescription: "Conception et développement d'une API REST pour la gestion électronique de documents.",
    icon: "📁",
    presentation: "Cette API permet la gestion électronique de documents avec versioning, recherche full-text et gestion des droits d'accès.",
    objectives: "L'objectif était de moderniser le système de gestion documentaire existant et de permettre son intégration avec d'autres applications de l'entreprise.",
    steps: "J'ai d'abord réalisé un audit du système existant, puis conçu une nouvelle architecture basée sur des microservices. Le développement a suivi les principes REST et les bonnes pratiques de sécurité.",
    actors: "J'ai collaboré avec l'équipe IT, les archivistes de l'entreprise et les développeurs des applications consommatrices de l'API.",
    results: "L'API gère actuellement plus de 100 000 documents et traite 5000 requêtes par jour avec un temps de réponse moyen de 200ms.",
    future: "L'intégration de l'intelligence artificielle pour la classification automatique des documents est à l'étude.",
    criticalView: "Ce projet m'a permis d'approfondir mes compétences en architecture logicielle et en conception d'API. La documentation a été un facteur clé de succès pour l'adoption par les équipes.",
    relatedCompetences: ["nodejs", "typescript", "gestion-projet", "communication"],
  },
  {
    id: "projet-4",
    name: "Application Mobile Android",
    shortDescription: "Développement d'une application mobile pour le suivi d'activités professionnelles.",
    icon: "📱",
    presentation: "Cette application Android permet aux professionnels de terrain de saisir leurs interventions, consulter leur planning et synchroniser les données avec le système central.",
    objectives: "L'objectif était de digitaliser les processus de terrain et de réduire les erreurs de saisie liées aux formulaires papier.",
    steps: "Le développement a été réalisé en mode itératif avec des phases de test sur le terrain. J'ai utilisé les patterns recommandés par Google pour le développement Android.",
    actors: "J'ai travaillé avec les techniciens de terrain pour les tests utilisateurs et le département IT pour l'intégration avec le SI.",
    results: "L'application est utilisée par 50 techniciens et a permis de réduire de 60% le temps de saisie administrative.",
    future: "Une version iOS est prévue, ainsi que des fonctionnalités de géolocalisation avancées.",
    criticalView: "Ce projet m'a fait découvrir le développement mobile natif et les contraintes spécifiques (offline, batterie, UX mobile). L'importance des tests sur différents appareils a été une leçon importante.",
    relatedCompetences: ["sql", "git", "agilite", "adaptabilite"],
  },
  {
    id: "projet-5",
    name: "Système de Monitoring",
    shortDescription: "Mise en place d'une solution de monitoring et d'alerting pour l'infrastructure IT.",
    icon: "📈",
    presentation: "Ce projet consistait à mettre en place une solution complète de monitoring pour surveiller l'infrastructure IT et les applications de l'entreprise.",
    objectives: "L'objectif était de détecter proactivement les problèmes et de réduire le temps de résolution des incidents.",
    steps: "J'ai évalué plusieurs solutions du marché, puis déployé et configuré l'outil retenu. J'ai ensuite défini les métriques et seuils d'alerte avec les équipes opérationnelles.",
    actors: "J'ai collaboré avec l'équipe infrastructure, les développeurs et le support IT.",
    results: "Le système a permis de réduire de 50% le temps moyen de détection des incidents et d'améliorer la disponibilité des services.",
    future: "L'intégration avec des outils d'automatisation pour l'auto-remédiation est en cours d'étude.",
    criticalView: "Ce projet m'a sensibilisé à l'importance de l'observabilité dans les systèmes modernes. La définition des bons indicateurs de performance est cruciale pour l'efficacité du monitoring.",
    relatedCompetences: ["git", "travail-equipe"],
  },
];

const sampleExperiences: Experience[] = [
  {
    id: "exp-1",
    type: "work",
    startDate: "2026-01-01",
    title: "Développeur Fullstack",
    organization: "TENEXA",
    logo: "",
    location: "Amiens, France",
    website: "",
    responsibility: "Développeur",
    status: "CDI",
    description: "Membre de la cellule innovation Tenex-Lab. Conception et développement de solutions SaaS (Tenex-Time, Tenex-Place, Tenex-eXiste, Tenex-Workforce, Tenex-Eyes). Pilotage de projets : chef de projet, Scrum Master, coordination d'équipes de développement. Accompagnement client : recueil des besoins, déploiement, formation. Stack technique : JavaScript, React, Node.js, PostgreSQL, Docker.",
    relatedRealisations: ["projet-1", "projet-3"],
    relatedCompetences: ["react", "nodejs", "typescript", "sql", "gestion-projet", "agilite"],
  },
  {
    id: "exp-2",
    type: "work",
    startDate: "2023-11-20",
    endDate: "2025-12-31",
    title: "Développeur Fullstack",
    organization: "TENEXA",
    logo: "",
    location: "Amiens, France",
    website: "",
    status: "Alternant",
    description: "Intégration à la cellule innovation Tenex-Lab dès le début de l'alternance. Développement fullstack sur des projets variés : plateformes SaaS, intégrations API, applications web et mobile. Montée en responsabilités progressive : de développeur à chef de projet sur certains projets. Création de Tenex-Eyes en autonomie complète (idée, conception, développement, déploiement). Relation client : accompagnement des déploiements, formation des utilisateurs.",
    relatedRealisations: ["projet-1", "projet-2"],
    relatedCompetences: ["react", "nodejs", "typescript", "agilite", "communication"],
  },
  {
    id: "exp-3",
    type: "education",
    startDate: "2023-11-20",
    endDate: "2025-12-31",
    title: "Expert en Ingénierie Logicielle (Bac+5)",
    organization: "iSCOD",
    logo: "",
    location: "Formation en alternance",
    website: "",
    description: "Formation de niveau Bac+5 préparant au titre RNCP Expert en Ingénierie Logicielle. Programme axé sur l'architecture logicielle, la gestion de projet, le développement avancé et les méthodologies agiles. Alternance réalisée chez TENEXA.",
    relatedRealisations: ["projet-1", "projet-2", "projet-3"],
    relatedCompetences: ["gestion-projet", "agilite", "communication", "travail-equipe"],
  },
  {
    id: "exp-4",
    type: "education",
    startDate: "2023-04-01",
    endDate: "2023-06-30",
    title: "Développeur Web Fullstack",
    organization: "Le Wagon",
    logo: "",
    location: "Paris, France",
    website: "https://www.lewagon.com",
    description: "Formation intensive de 9 semaines au métier de développeur web. Apprentissage par la pratique : algorithmes, bases de données, développement web frontend et backend, travail en équipe sur des projets concrets. Cette formation a été le déclencheur de ma reconversion vers le développement.",
    relatedRealisations: [],
    relatedCompetences: ["travail-equipe", "adaptabilite"],
  },
  {
    id: "exp-5",
    type: "education",
    startDate: "2022-09-01",
    endDate: "2023-03-01",
    title: "Formation Menuiserie",
    organization: "Formation professionnelle",
    logo: "",
    location: "Amiens, France",
    website: "",
    description: "Période de réflexion et d'exploration après l'école de commerce. Formation aux bases de la menuiserie : travail du bois, création d'objets, rigueur artisanale. Cette expérience, bien que différente du numérique, m'a appris la patience, la précision et le goût du travail bien fait.",
    relatedRealisations: [],
    relatedCompetences: ["adaptabilite"],
  },
  {
    id: "exp-6",
    type: "education",
    startDate: "2021-09-01",
    endDate: "2022-06-30",
    title: "Programme Grande École",
    organization: "IÉSEG School of Management",
    logo: "",
    location: "Paris/Lille, France",
    website: "https://www.ieseg.fr",
    description: "Première année en école de commerce, découverte du monde de l'entreprise, des fondamentaux de gestion et du travail en équipe. Cette année m'a permis de réaliser que ma voie n'était pas dans le commerce traditionnel, mais dans la création et la technique.",
    relatedRealisations: [],
    relatedCompetences: ["communication", "travail-equipe"],
  },
  {
    id: "exp-7",
    type: "education",
    startDate: "2018-09-01",
    endDate: "2021-07-01",
    title: "Baccalauréat ES-S",
    organization: "Lycée Notre-Dame des Oiseaux",
    logo: "",
    location: "Paris, France",
    website: "",
    description: "Baccalauréat général avec double spécialisation Économique & Social et Scientifique. Cette formation hybride reflète déjà mon attrait pour les profils polyvalents, combinant compréhension des enjeux business et appétence pour les sciences.",
    relatedRealisations: [],
    relatedCompetences: [],
  },
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private portfolioData: PortfolioData;

  constructor() {
    this.users = new Map();
    this.portfolioData = {
      profile: sampleProfile,
      presentation: samplePresentation,
      competences: sampleCompetences,
      realisations: sampleRealisations,
      experiences: sampleExperiences,
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPortfolioData(): Promise<PortfolioData> {
    return this.portfolioData;
  }
}

export const storage = new MemStorage();
