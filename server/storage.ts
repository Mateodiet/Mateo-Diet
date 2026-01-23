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
  email: "mat.diet@orange.fr",
  phone: "06 51 72 96 19",
  linkedin: "https://www.linkedin.com/in/mateo-diet/",
  github: "",
};

const samplePresentation: Presentation = {
  id: "presentation-1",
  values: "L'écoute constitue le socle de ma pratique professionnelle. Comprendre avant de proposer, reformuler pour valider, s'assurer que le besoin réel est bien identifié : c'est la clé d'un projet réussi.\n\nLa transparence et l'honnêteté guident mes échanges, que ce soit avec un client ou un collègue. Annoncer une difficulté plutôt que la masquer permet toujours de trouver des solutions plus rapidement.\n\nL'entraide et l'esprit d'équipe sont essentiels dans une cellule innovation où les défis techniques nécessitent de croiser les regards et les compétences. Un succès individuel a moins de valeur qu'une réussite collective.\n\nLa qualité et la rigueur enfin, parce qu'un code maintenable et une solution pérenne valent mieux qu'un livrable bâclé. Prendre le temps de bien faire, c'est en gagner sur le long terme.",
  professionalProject: "Ce qui m'anime au quotidien, c'est la diversité : passer du code à la relation client, de la conception à l'innovation. Cette polyvalence, cultivée au sein de la cellule innovation Tenex-Lab, me permet d'appréhender les projets dans leur globalité.\n\nÀ moyen terme, l'objectif est d'évoluer vers un poste de chef de projet technique, pour piloter des équipes et des projets de A à Z tout en gardant une forte proximité avec la technique.\n\nÀ plus long terme, l'entrepreneuriat m'attire. Créer une structure, porter une vision, prendre des risques calculés : c'est un défi qui correspond à mon appétit pour l'innovation et l'autonomie.",
  humanQualities: "Je suis réactif et rapide, ce qui me permet de m'adapter aux urgences et aux imprévus sans perdre en efficacité.\n\nJ'ai une grande fiabilité dans mon travail : je tiens mes engagements et mes délais, car la confiance se construit sur la constance.\n\nJe suis également adaptable, capable d'évoluer dans des contextes variés, avec des interlocuteurs différents et sur des technologies nouvelles.\n\nJe me considère comme une force de proposition : je ne me contente pas d'exécuter, j'apporte des idées, je challenge les solutions existantes et je cherche constamment à améliorer les choses.\n\nEnfin, je reste calme sous pression. C'est souvent dans les moments tendus que les bonnes décisions se prennent, et garder la tête froide est un atout précieux.",
  interests: "Le sport occupe une place importante dans mon quotidien, que ce soit en pratique ou en tant que spectateur. Il m'apporte discipline, dépassement de soi et esprit de compétition.\n\nFootball Manager est bien plus qu'un jeu pour moi : c'est un simulateur de gestion qui sollicite des compétences de management, de gestion budgétaire et de prise de décision sous incertitude. Chaque saison est un projet à piloter avec ses risques et ses opportunités.\n\nLa menuiserie enfin, me permet de créer avec mes mains, de voir un projet prendre forme concrètement. C'est un contrepoint satisfaisant au travail numérique, où la rigueur et la patience sont tout aussi indispensables.",
};

const sampleCompetences: Competence[] = [
  {
    id: "javascript",
    name: "JavaScript",
    type: "technical",
    icon: "🟨",
    level: 4,
    levelLabel: "Confirmé",
    definition: "JavaScript est un langage de programmation incontournable du développement web moderne. Créé en 1995, il s'est imposé comme le langage universel du web, exécutable côté client (navigateur) comme côté serveur (Node.js). Sa polyvalence en fait un outil essentiel pour tout développeur fullstack.\n\nEn entreprise, JavaScript est omniprésent. Il permet de créer des interfaces utilisateur dynamiques, des applications web interactives, des APIs backend et même des applications mobiles. Selon l'enquête Stack Overflow 2024, JavaScript reste le langage le plus utilisé au monde pour la onzième année consécutive.",
    proofElements: "Chez TENEXA, JavaScript constitue le socle technique de tous les projets de la cellule innovation Tenex-Lab. J'ai eu l'occasion de l'utiliser intensivement sur l'ensemble de mes réalisations.\n\nSur le projet Tenex-Eyes, j'ai développé en autonomie complète une plateforme de support technique à distance. Le frontend, entièrement en JavaScript avec React, comprend une landing page animée, un système de connexion sécurisé et l'intégration de VDO.Ninja pour la visioconférence.\n\nSur Tenex-Workforce, j'ai coordonné le développement d'une application complète utilisant JavaScript sur toute la stack : React pour le web, React Native pour le mobile, Node.js pour le backend.",
    selfCriticism: "Après plusieurs années de pratique quotidienne, j'estime avoir atteint un niveau confirmé en JavaScript. Je suis autonome sur la conception et le développement d'applications complètes, capable de faire des choix d'architecture et de résoudre des problèmes complexes.\n\nJavaScript est un langage accessible pour débuter, mais dont la maîtrise approfondie demande du temps. Les concepts avancés comme l'asynchronisme (Promises, async/await), les closures, le prototypage ou la gestion du contexte (this) nécessitent une pratique régulière pour être bien assimilés.",
    evolution: "À moyen terme, je souhaite approfondir ma maîtrise de TypeScript pour apporter plus de robustesse à mes développements, notamment sur des projets d'envergure où le typage statique devient un atout majeur.\n\nDans cet objectif, j'ai prévu de suivre des formations avancées sur les design patterns en JavaScript et sur l'optimisation des performances, afin de continuer à progresser vers un niveau d'expertise.",
    relatedRealisations: ["tenex-place", "tenex-existe", "tenex-workforce", "tenex-eyes"],
  },
  {
    id: "react",
    name: "React",
    type: "technical",
    icon: "⚛️",
    level: 4,
    levelLabel: "Confirmé",
    definition: "React est une bibliothèque JavaScript open source développée par Facebook (Meta) en 2013, dédiée à la création d'interfaces utilisateur. Basée sur une approche par composants réutilisables et un DOM virtuel optimisant les performances, React s'est imposée comme la référence du développement frontend moderne.\n\nEn entreprise, React est largement adopté pour sa flexibilité et sa scalabilité. L'écosystème React est particulièrement riche : React Router pour la navigation, Redux ou Context API pour la gestion d'état, et React Native pour étendre les compétences au développement mobile.",
    proofElements: "Chez TENEXA, React est le standard technologique pour tous les projets frontend de la cellule innovation Tenex-Lab.\n\nSur Tenex-Eyes, j'ai développé l'intégralité du frontend en React : landing page avec animations, système d'authentification, interface de visioconférence intégrant VDO.Ninja, et gestion des rooms avec indicateurs de disponibilité en temps réel.\n\nSur Tenex-Place, j'ai participé à la conception de l'éditeur de cartes 2D interactif. Ce module complexe permet aux administrateurs de modéliser leurs espaces de manière visuelle : création de zones, positionnement d'objets réservables, gestion du drag & drop.",
    selfCriticism: "Après plusieurs années de pratique intensive, je considère avoir un niveau confirmé en React. Je suis capable de concevoir et développer des applications complètes, de structurer un projet de manière maintenable et de faire des choix techniques adaptés aux besoins.\n\nReact possède une courbe d'apprentissage progressive. Les bases (composants, props, state) sont accessibles rapidement, mais la maîtrise des hooks avancés (useEffect, useContext, useReducer, useMemo) demande plus de temps et de pratique.",
    evolution: "Pour ma part, React est mon outil quotidien de développement frontend. À moyen terme, je souhaite approfondir les patterns avancés comme les compound components, les render props, et explorer davantage Next.js pour le rendu côté serveur et l'optimisation SEO.",
    relatedRealisations: ["tenex-place", "tenex-workforce", "tenex-eyes"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    type: "technical",
    icon: "🟢",
    level: 3,
    levelLabel: "Autonome",
    definition: "Node.js est un environnement d'exécution JavaScript côté serveur, créé en 2009. Basé sur le moteur V8 de Google Chrome, il permet d'exécuter du JavaScript en dehors du navigateur, ouvrant ainsi la voie au développement backend avec le même langage que le frontend.\n\nEn entreprise, Node.js est devenu un choix privilégié pour le développement d'APIs, de microservices et d'applications temps réel. Son architecture non-bloquante et orientée événements le rend particulièrement performant pour gérer de nombreuses connexions simultanées.",
    proofElements: "Chez TENEXA, Node.js est utilisé comme technologie backend sur plusieurs projets de la cellule innovation Tenex-Lab.\n\nSur Tenex-Workforce, le backend est entièrement développé en Node.js avec Express. En tant que Scrum Master et coordinateur technique, j'ai supervisé l'architecture globale : gestion des utilisateurs, publication des missions, système de candidatures, et orchestration des différents services.\n\nSur Tenex-Eyes, j'ai développé le backend en Node.js pour gérer l'authentification des utilisateurs, la gestion des rooms de visioconférence et le système de QR codes contextuels.",
    selfCriticism: "Je considère avoir un niveau intermédiaire avancé en Node.js. Je suis capable de concevoir et développer des APIs complètes, de structurer un projet backend de manière maintenable et de gérer les problématiques courantes (authentification, gestion d'erreurs, connexion base de données).\n\nNode.js est accessible pour les développeurs JavaScript, mais sa maîtrise approfondie nécessite de comprendre des concepts spécifiques : l'event loop, la gestion asynchrone, les streams, la sécurité des APIs.",
    evolution: "Pour ma part, j'utilise Node.js régulièrement sur mes projets fullstack. À moyen terme, je souhaite approfondir NestJS pour une approche plus structurée du backend, ainsi que les patterns de microservices avec des outils comme Kafka ou RabbitMQ.",
    relatedRealisations: ["tenex-workforce", "tenex-eyes"],
  },
  {
    id: "integration-api",
    name: "Intégration d'API & Systèmes",
    type: "technical",
    icon: "🔗",
    level: 4,
    levelLabel: "Confirmé",
    definition: "L'intégration d'API (Application Programming Interface) et de systèmes consiste à connecter différentes applications entre elles pour leur permettre de communiquer et d'échanger des données. C'est une compétence clé dans un monde où les solutions logicielles doivent s'interconnecter avec de nombreux services tiers.\n\nEn entreprise, l'intégration d'API est devenue incontournable. Les organisations utilisent une multitude d'outils (CRM, ERP, solutions de paiement, calendriers) qui doivent fonctionner ensemble de manière fluide.",
    proofElements: "Chez TENEXA, l'intégration d'API est au cœur de mon quotidien. Chaque projet de la cellule innovation Tenex-Lab nécessite de connecter des systèmes entre eux.\n\nSur Tenex-Time, j'ai travaillé intensivement sur les APIs Agendize. J'ai configuré les webhooks pour capter en temps réel les événements et synchroniser ces données avec les systèmes clients. J'ai également intégré les connexions aux calendriers professionnels (Google Calendar, Outlook).\n\nSur Tenex-eXiste, j'ai développé l'intégration CRM et intégré Stripe pour le paiement et Klarna pour le paiement fractionné.",
    selfCriticism: "Après avoir intégré de nombreuses APIs sur des projets variés, je considère avoir un niveau confirmé dans ce domaine. Je suis capable de lire une documentation technique, de comprendre les mécanismes d'authentification, de gérer les appels asynchrones et de traiter les erreurs de manière robuste.\n\nL'intégration d'API demande de la rigueur : chaque service a ses spécificités, ses limites de taux, ses formats de données.",
    evolution: "Pour ma part, l'intégration d'API fait partie de mon quotidien. À moyen terme, je souhaite approfondir GraphQL pour des intégrations plus flexibles, ainsi que les architectures événementielles avec des message brokers (Kafka, RabbitMQ).",
    relatedRealisations: ["tenex-time", "tenex-existe", "tenex-workforce", "tenex-eyes"],
  },
  {
    id: "docker-devops",
    name: "Docker / DevOps",
    type: "technical",
    icon: "🐳",
    level: 3,
    levelLabel: "Autonome",
    definition: "Docker est une plateforme de conteneurisation permettant d'empaqueter une application avec toutes ses dépendances dans un conteneur isolé et portable. Créé en 2013, Docker a révolutionné le déploiement d'applications en garantissant la cohérence entre les environnements de développement, de test et de production.\n\nEn entreprise, Docker s'inscrit dans une démarche DevOps plus large, visant à rapprocher les équipes de développement et d'opérations. La conteneurisation facilite le déploiement continu, la scalabilité et la gestion des microservices.",
    proofElements: "Sur Tenex-Workforce, j'ai été confronté aux enjeux DevOps dans le cadre de la conception de l'architecture. L'architecture initiale monolithique a été conçue avec une vision d'évolution vers les microservices, où Docker est devenu un élément central.\n\nJ'ai participé à la mise en place de la conteneurisation des différents services : backend Node.js, services Python pour l'algorithme de matching, et bases de données. Chaque service dispose de son Dockerfile définissant son environnement d'exécution.\n\nJ'ai également travaillé sur la mise en place d'un proxy Traefik pour le routage des requêtes vers les différents services.",
    selfCriticism: "Je considère avoir un niveau intermédiaire en Docker et DevOps. Je maîtrise les concepts fondamentaux : création de Dockerfiles, gestion des images et conteneurs, utilisation de Docker Compose pour orchestrer plusieurs services.\n\nLe domaine DevOps est vaste et en constante évolution. Au-delà de Docker, il englobe l'intégration continue (CI), le déploiement continu (CD), l'infrastructure as code, le monitoring.",
    evolution: "Je souhaite approfondir Kubernetes pour la gestion de clusters en production, ainsi que les pratiques GitOps pour l'infrastructure as code. Ces compétences sont de plus en plus demandées et s'inscrivent dans mon évolution vers des rôles de chef de projet technique.",
    relatedRealisations: ["tenex-workforce"],
  },
  {
    id: "gestion-projet",
    name: "Gestion de projet",
    type: "human",
    icon: "📋",
    level: 3,
    levelLabel: "Autonome",
    definition: "La gestion de projet est une discipline visant à planifier, organiser et superviser le déroulement d'un projet de sa conception à sa livraison. Elle implique la coordination des ressources humaines, techniques et financières pour atteindre les objectifs fixés dans les délais et budgets impartis.\n\nEn entreprise, la gestion de projet est devenue incontournable, particulièrement dans le domaine informatique. Les méthodologies agiles (Scrum, Kanban) ont largement supplanté les approches traditionnelles pour leur capacité à s'adapter aux changements.",
    proofElements: "Chez TENEXA, j'ai eu l'opportunité d'exercer des responsabilités de gestion de projet sur plusieurs réalisations au sein de la cellule innovation Tenex-Lab.\n\nSur Tenex-Place, j'ai pris le rôle de chef de projet. J'ai piloté l'ensemble du cycle : réalisation de l'état de l'art, rédaction de la vision produit et de l'architecture fonctionnelle, définition de la roadmap, coordination du développement avec l'équipe.\n\nSur Tenex-Workforce, j'ai exercé le rôle de Scrum Master. J'ai mis en place le cadre agile pour l'équipe : définition des sprints, animation des cérémonies, gestion du backlog et suivi de la vélocité.",
    selfCriticism: "Après avoir exercé des rôles de chef de projet et de Scrum Master, je considère avoir un niveau intermédiaire avancé en gestion de projet. Je suis capable de structurer un projet, d'animer une équipe, de gérer un backlog et de communiquer efficacement avec les parties prenantes.\n\nLa gestion de projet est un domaine vaste qui combine des compétences techniques et humaines. L'expérience terrain est irremplaçable.",
    evolution: "La gestion de projet correspond à mon objectif d'évolution vers un poste de chef de projet technique. À moyen terme, je souhaite obtenir une certification (PSM, PMP) pour formaliser mes compétences et approfondir les aspects avancés de la discipline.",
    relatedRealisations: ["tenex-time", "tenex-place", "tenex-workforce"],
  },
  {
    id: "relation-client",
    name: "Relation client",
    type: "human",
    icon: "🤝",
    level: 3,
    levelLabel: "Autonome",
    definition: "La relation client désigne l'ensemble des interactions entre une entreprise et ses clients, de la prospection au suivi post-livraison. Dans le domaine du développement logiciel, cette compétence implique de comprendre les besoins des utilisateurs, d'accompagner l'adoption des solutions et de maintenir une communication fluide.\n\nEn entreprise, la qualité de la relation client est un facteur différenciant majeur. Au-delà de la qualité technique d'un produit, c'est souvent l'accompagnement et la réactivité qui fidélisent les clients.",
    proofElements: "Chez TENEXA, la relation client fait partie intégrante de mon rôle au sein de la cellule innovation Tenex-Lab.\n\nSur Tenex-Time, j'accompagne les clients dans l'adoption de la solution. Mon rôle consiste à recueillir leurs besoins, configurer les tenants sur-mesure, former les utilisateurs et assurer le support post-déploiement. J'ai échangé avec des clients aux profils très variés : acteurs publics (AFD, Santé Publique France), entreprises privées (M6, Generali).\n\nSur Tenex-Eyes, j'ai participé au déploiement chez HEC : installation des QR codes, configuration de la solution et formation des équipes IT Support.",
    selfCriticism: "Après plusieurs expériences d'accompagnement client, je considère avoir un niveau intermédiaire avancé en relation client. Je suis à l'aise pour échanger avec des interlocuteurs variés, comprendre leurs besoins et les accompagner dans l'adoption d'une solution.\n\nLa relation client demande des compétences d'écoute, d'empathie et de pédagogie. Il faut savoir adapter son niveau de discours technique en fonction de l'interlocuteur.",
    evolution: "La relation client est une compétence que je souhaite continuer à développer. Elle est indissociable de mon projet d'évolution vers un poste de chef de projet technique, où la communication avec les parties prenantes est centrale.",
    relatedRealisations: ["tenex-time", "tenex-existe", "tenex-eyes"],
  },
  {
    id: "analyse-besoin",
    name: "Analyse du besoin",
    type: "human",
    icon: "🔍",
    level: 3,
    levelLabel: "Autonome",
    definition: "L'analyse du besoin consiste à identifier, formaliser et prioriser les exigences d'un projet ou d'un produit. C'est une étape fondamentale qui conditionne la réussite de tout développement logiciel : mal comprendre le besoin, c'est construire une solution inadaptée.\n\nEn entreprise, cette compétence est au cœur de la relation entre les équipes techniques et les clients ou utilisateurs finaux. Un bon analyste sait poser les bonnes questions, reformuler pour valider sa compréhension, et traduire des besoins métier en spécifications fonctionnelles.",
    proofElements: "Sur Tenex-Time, l'analyse du besoin est ma première mission lors de chaque nouveau déploiement. Je recueille les attentes des clients, analyse leurs processus existants, et traduis ces éléments en configurations concrètes sur la plateforme Agendize.\n\nSur Tenex-Place, j'ai réalisé un état de l'art complet du marché des solutions de desk booking. Cette analyse a permis d'identifier les fonctionnalités standards, les innovations émergentes, et de positionner notre solution.\n\nSur Tenex-eXiste, j'ai participé aux ateliers de conception fonctionnelle pour définir le workflow client et les règles métier complexes du module de paiement multi-options.",
    selfCriticism: "L'expérience m'a appris qu'un client exprime rarement son besoin de manière structurée. C'est à moi de creuser, de reformuler, de valider ma compréhension avant de proposer une solution. Cette rigueur évite les malentendus coûteux.\n\nJe considère avoir un niveau intermédiaire avancé en analyse du besoin, avec une progression constante grâce à la diversité des projets sur lesquels j'interviens.",
    evolution: "Je souhaite continuer à affiner cette compétence, notamment en développant des méthodes plus structurées de recueil et de formalisation (user stories, personas, story mapping). Ces outils permettent de mieux communiquer avec les équipes de développement.",
    relatedRealisations: ["tenex-time", "tenex-place", "tenex-existe"],
  },
  {
    id: "autonomie",
    name: "Autonomie",
    type: "human",
    icon: "🚀",
    level: 4,
    levelLabel: "Confirmé",
    definition: "L'autonomie est la capacité à mener des tâches ou des projets de manière indépendante, en prenant les bonnes décisions et en gérant les imprévus sans supervision constante. C'est une qualité très valorisée en entreprise, notamment dans les contextes d'innovation où les périmètres sont mouvants.\n\nÊtre autonome ne signifie pas travailler seul : c'est savoir quand solliciter de l'aide, remonter les alertes pertinentes, et prendre des initiatives dans le cadre défini.",
    proofElements: "Sur Tenex-Eyes, j'ai démontré un niveau d'autonomie élevé en développant l'intégralité de la V0 seul : de l'idée initiale à la mise en production. Conception, développement frontend et backend, intégration de VDO.Ninja, déploiement et premiers tests utilisateurs. Cette réalisation en autonomie complète a validé ma capacité à porter un projet de bout en bout.\n\nSur Tenex-eXiste, l'autonomie m'a permis de prendre en charge le module de paiement de A à Z, en gérant les intégrations Stripe et Klarna et les règles métier associées.",
    selfCriticism: "L'autonomie est une de mes forces reconnues. Je sais organiser mon travail, prioriser les tâches, et avancer sans attendre de directives permanentes. Cette qualité est particulièrement adaptée au contexte de la cellule innovation où les projets sont nombreux et les ressources limitées.\n\nToutefois, l'autonomie ne doit pas devenir de l'isolement. J'ai appris à maintenir une communication régulière avec mon tuteur et l'équipe pour m'assurer de rester aligné avec les objectifs.",
    evolution: "Je souhaite continuer à développer cette autonomie vers des périmètres plus larges : piloter des projets complets, manager des équipes, prendre des décisions stratégiques. C'est un pas supplémentaire vers mon objectif de chef de projet technique.",
    relatedRealisations: ["tenex-time", "tenex-existe", "tenex-eyes"],
  },
  {
    id: "veille-innovation",
    name: "Veille & Innovation",
    type: "human",
    icon: "💡",
    level: 3,
    levelLabel: "Autonome",
    definition: "La veille technologique et l'innovation consistent à se tenir informé des évolutions du marché, des nouvelles technologies et des bonnes pratiques, puis à traduire ces connaissances en propositions concrètes d'amélioration ou de création. Dans un secteur en perpétuelle évolution comme le développement logiciel, cette compétence est indispensable.\n\nEn entreprise, la veille permet d'anticiper les tendances, de recommander les bonnes technologies, et de maintenir un avantage compétitif.",
    proofElements: "Sur Tenex-Place, j'ai réalisé un état de l'art complet du marché des solutions de desk booking et smart office. J'ai analysé les concurrents (Kisi, Envoy, Robin, Skedda, YAROOMS), identifié les innovations émergentes (intégration IA/IoT, digital twins, capteurs de présence). Ce travail de veille a directement alimenté la vision produit.\n\nSur Tenex-Eyes, l'innovation était au cœur du projet : créer une solution de support technique à distance inédite, en intégrant des technologies comme VDO.Ninja et les QR codes contextuels. C'est ma veille personnelle qui a permis d'identifier cette opportunité.",
    selfCriticism: "Je considère avoir un niveau intermédiaire avancé en veille et innovation. Je suis curieux par nature, j'aime explorer les nouvelles technologies et je sais transformer ces découvertes en propositions concrètes.\n\nL'enjeu pour moi est de structurer davantage ma veille : définir des sources de référence, consacrer du temps régulier à l'exploration, et documenter mes découvertes pour les partager avec l'équipe.",
    evolution: "Je souhaite développer une approche plus méthodique de la veille, en m'appuyant sur des outils dédiés (agrégateurs, newsletters, communautés tech). L'objectif est de devenir un référent sur les sujets d'innovation au sein de l'équipe.",
    relatedRealisations: ["tenex-place", "tenex-eyes"],
  },
];

const sampleRealisations: Realisation[] = [
  {
    id: "tenex-time",
    name: "Tenex-Time",
    shortDescription: "Solution SaaS de gestion intelligente des rendez-vous, déployée auprès de clients majeurs (secteur public, grands groupes privés, institutions).",
    icon: "📅",
    presentation: "Tenex-Time est une solution SaaS de gestion intelligente des rendez-vous, commercialisée par TENEXA dans le cadre d'un partenariat avec l'éditeur Agendize. Elle permet aux organisations d'automatiser la prise de rendez-vous, de proposer des créneaux adaptés aux disponibilités des équipes et d'améliorer l'expérience des utilisateurs finaux, générant un gain de temps significatif tant pour les techniciens que pour les clients finaux.\n\nLe rôle au sein de la cellule innovation Tenex-Lab consiste à assurer l'ensemble du cycle avant-vente, production et déploiement : identifier les besoins clients, configurer chaque tenant sur-mesure, accompagner les organisations dans l'appropriation de la solution, tout en assurant la maintenance et les évolutions continues pour la base de clients existante.",
    objectives: "Les organisations font face à des problématiques récurrentes : tâches administratives chronophages, oublis et absences, manque de visibilité sur les plannings, difficulté à s'intégrer aux outils existants. Ces inefficacités impactent directement la productivité des équipes et la satisfaction des utilisateurs finaux.\n\nL'enjeu principal était de proposer une solution capable de s'adapter à des contextes métiers et cultures d'entreprise très différents : agences de développement (AFD), géants de la télévision, collectivités territoriales (Métropole de Perpignan), grandes écoles (HEC), assurances (Generali), opérateurs télécoms et fibre (Axione), institutions de santé publique (Santé Publique France), groupes immobiliers (Unibail Rodamco Westfield).\n\nLe défi résidait dans la capacité à traduire des besoins clients parfois flous en configurations concrètes et fonctionnelles, tout en s'intégrant aux écosystèmes IT existants (Google Calendar, Outlook, plateformes ITSM).",
    steps: "Phase avant-vente : La première phase de chaque déploiement consiste à recueillir et analyser les besoins du client. Des échanges sont menés avec les différentes parties prenantes pour comprendre leurs processus actuels, leurs contraintes métiers et leurs attentes spécifiques. Cette phase d'écoute active permet d'identifier les gains de productivité potentiels et d'ajuster le discours selon le niveau technique des interlocuteurs.\n\nPhase de production : La configuration du tenant s'effectue de manière itérative : création des parcours utilisateurs personnalisés, paramétrage des formulaires dynamiques, définition des règles d'attribution des rendez-vous, gestion des droits utilisateurs et mise en place des rappels automatiques (SMS/email). Chaque configuration est testée et validée avec le client avant déploiement.\n\nPhase de déploiement : L'intégration aux outils existants constitue une étape clé : configuration des connexions via API avec les calendriers professionnels, les plateformes ITSM ou d'autres systèmes tiers. Un accompagnement personnalisé est assuré pour faciliter l'adoption par les équipes.\n\nMaintenance et évolutions continues : En parallèle de l'acquisition de nouveaux clients, la solution nécessite une maintenance active et des évolutions régulières pour répondre aux besoins émergents de la base existante.",
    actors: "Une collaboration étroite est maintenue avec le Directeur avant-vente et innovations, qui apporte guidance méthodologique et orientations stratégiques sur les déploiements.\n\nDes contacts directs sont établis avec des clients aux profils très diversifiés : acteurs publics (agences de développement, institutions de santé publique, collectivités territoriales), entreprises privées (médias, assurance, immobilier), opérateurs télécoms, institutions académiques. Chaque secteur impose de s'adapter à sa culture d'entreprise, son vocabulaire métier et ses contraintes organisationnelles spécifiques.",
    results: "Tenex-Time a été déployée auprès de plus de 10 clients majeurs dans des secteurs variés, servant aujourd'hui environ 6 000 utilisateurs mensuels actifs. La solution réduit significativement les tâches administratives répétitives et optimise la répartition des rendez-vous selon la charge réelle des équipes.\n\nGains mesurables :\n- 40% de réduction du temps consacré à la planification manuelle\n- 30% de diminution des absences et oublis de rendez-vous grâce aux rappels automatiques\n- Amélioration de 25% de la satisfaction utilisateur grâce à la visibilité en temps réel\n- Gain de productivité pour les techniciens et les équipes support via l'automatisation\n\nCe projet a permis de développer une expertise complète sur le cycle de vie d'une solution SaaS côté client : de l'analyse du besoin à l'accompagnement post-production, en passant par la maintenance évolutive.",
    future: "Aujourd'hui, Tenex-Time est une solution opérationnelle déployée chez plusieurs clients, avec un rôle qui évolue vers un accompagnement de plus en plus autonome des nouveaux déploiements et une responsabilité accrue sur la roadmap produit.\n\nÀ moyen terme, la montée en puissance de la solution pourrait ouvrir des perspectives de commercialisation élargie, avec une approche modulaire adaptée à chaque secteur d'activité et un positionnement renforcé sur les gains de productivité mesurables.",
    criticalView: "Ce projet a révélé l'importance cruciale de la phase d'analyse du besoin. Un client exprime rarement son besoin de manière structurée : il est essentiel de poser les bonnes questions, de reformuler, de proposer des solutions concrètes et d'ajuster le discours selon les interlocuteurs (du directeur IT au responsable métier).\n\nL'adaptation aux différentes cultures d'entreprise représente un défi majeur mais enrichissant : les codes, le rythme de décision et les priorités varient considérablement d'un secteur public à un grand groupe privé. Cette capacité d'ajustement est devenue un atout central.\n\nAvec du recul, la mesure de l'importance de l'accompagnement est claire : la réussite d'un déploiement ne repose pas uniquement sur la qualité technique de l'outil, mais sur sa capacité à servir réellement les besoins métiers et sur l'appropriation par les utilisateurs. Une solution, aussi performante soit-elle, ne génère de valeur que si elle s'intègre naturellement dans les processus existants et apporte des gains tangibles aux équipes comme aux clients finaux.",
    relatedCompetences: ["integration-api", "gestion-projet", "relation-client", "analyse-besoin", "autonomie"],
  },
  {
    id: "tenex-place",
    name: "Tenex-Place",
    shortDescription: "Plateforme SaaS de réservation d'espaces et d'équipements, pilotée en tant que chef de projet.",
    icon: "🏢",
    presentation: "Tenex-Place est une plateforme SaaS multi-tenant dédiée à la gestion et à la réservation d'espaces et d'équipements physiques au sein des entreprises. Elle permet aux organisations de modéliser leurs bureaux, salles, zones, matériels et véhicules dans une interface unifiée, puis de mettre ces ressources à disposition des collaborateurs via un système de réservation intelligent.\n\nSur ce projet, j'interviens en tant que chef de projet : de la conception initiale à la coordination du développement, en passant par la rédaction de l'état de l'art et la définition de la vision produit.",
    objectives: "Depuis l'adoption massive du travail hybride, les entreprises recherchent des solutions pour optimiser l'utilisation de leurs espaces et améliorer l'expérience collaborateur. Le marché du desk booking connaît une croissance rapide, passant de 153 millions USD en 2024 à une projection de 286 millions USD d'ici 2032.\n\nL'enjeu pour TENEXA était de concevoir une solution moderne capable de répondre à ces nouveaux usages : flex office, hot desking, réservation de salles et d'équipements, tout en s'intégrant aux écosystèmes IT existants.",
    steps: "La première phase a consisté à réaliser un état de l'art complet du marché. J'ai analysé les solutions existantes (Kisi, Envoy, Robin, Skedda, YAROOMS), identifié les fonctionnalités standards et les innovations émergentes.\n\nJ'ai ensuite rédigé le document de vision produit et d'architecture fonctionnelle : philosophie du produit, objectifs utilisateurs et administrateurs, modèle multi-tenant, structure hiérarchique des espaces.\n\nEn parallèle, j'ai travaillé sur la conception de l'éditeur de cartes 2D interactif, permettant aux administrateurs de modéliser leurs espaces de manière intuitive.",
    actors: "J'ai collaboré étroitement avec mon tuteur, Directeur avant-vente et innovations, pour valider les orientations stratégiques et le positionnement produit.\n\nJ'ai coordonné une équipe de développeurs internes et externes, en assurant la répartition des tâches, le suivi de l'avancement et la cohérence technique globale. Cette expérience de management d'équipe technique a été particulièrement formatrice.",
    results: "Ce projet m'a permis de prendre une posture de chef de projet technique pour la première fois sur un produit complet. J'ai développé des compétences en cadrage produit, en rédaction de documentation fonctionnelle et en pilotage d'équipe.\n\nTenex-Place positionne TENEXA sur le marché en forte croissance du smart office et du flex working. Le document de vision produit constitue une base solide pour les phases de développement et de commercialisation.",
    future: "Aujourd'hui, Tenex-Place est en phase de développement actif. Les fondations techniques et fonctionnelles sont posées, et les premiers modules sont en cours d'implémentation.\n\nÀ moyen terme, la roadmap prévoit l'intégration de fonctionnalités avancées : check-in par QR/RFID, détection automatique des no-shows, suggestions intelligentes basées sur l'IA, intégration des capteurs IoT.",
    criticalView: "Ce projet a été une expérience fondatrice dans mon parcours vers un rôle de chef de projet technique. Piloter un produit de A à Z, de l'analyse de marché à la coordination du développement, m'a donné une compréhension globale des enjeux d'un projet logiciel.\n\nLa phase d'état de l'art s'est révélée essentielle : elle a permis d'éviter de réinventer la roue et de se positionner intelligemment face à la concurrence. Avec du recul, je mesure l'importance d'une documentation produit solide.",
    relatedCompetences: ["javascript", "react", "gestion-projet", "analyse-besoin", "veille-innovation"],
  },
  {
    id: "tenex-existe",
    name: "Tenex-eXiste",
    shortDescription: "Plateforme e-commerce B2B de leasing et vente de matériel informatique avec paiement multi-options.",
    icon: "💻",
    presentation: "TENEX-eXiste est une plateforme e-commerce B2B permettant aux entreprises de louer ou d'acheter du matériel informatique (PC, accessoires, équipements) en leasing ou au comptant. Elle digitalise l'ensemble du parcours client : choix des produits, configuration des bundles, ajout de services associés, options de paiement flexibles et suivi des commandes.\n\nSur ce projet, j'interviens sur la conception fonctionnelle et le développement, avec un focus particulier sur le module de paiement, l'intégration CRM et le développement front-end.",
    objectives: "TENEXA souhaitait lancer une nouvelle offre commerciale permettant aux entreprises d'accéder facilement à du matériel informatique, neuf ou reconditionné, avec des options de financement adaptées à leurs contraintes budgétaires.\n\nL'enjeu était de créer une plateforme fluide et intuitive, capable de gérer la complexité des offres (bundles produits + services), les différents profils utilisateurs et les multiples modes de paiement (comptant, leasing, Klarna).",
    steps: "La première phase a consisté à participer aux ateliers de conception fonctionnelle pour définir le workflow client : parcours prospect vers client, structure des offres, gestion des bundles et logique de calcul des tarifs leasing.\n\nJ'ai ensuite travaillé sur le développement front-end en React : interface de sélection des produits, configurateur de bundles, affichage dynamique des prix.\n\nLe module de paiement a représenté un chantier majeur avec l'intégration de Stripe et Klarna.",
    actors: "J'ai collaboré avec mon tuteur, Directeur avant-vente et innovations, pour valider les orientations fonctionnelles et les priorités de développement.\n\nLes réunions de cadrage ont impliqué plusieurs membres de l'équipe innovation. J'ai également travaillé en lien avec les équipes commerciales pour comprendre les besoins terrain.",
    results: "Ce projet m'a permis de monter en compétences sur des problématiques e-commerce complexes : gestion multi-paiement, calculs de leasing, intégration de solutions tierces (Klarna), et synchronisation CRM.\n\nTENEX-eXiste représente une nouvelle offre commerciale stratégique pour TENEXA, positionnant l'entreprise sur le marché du leasing informatique B2B.",
    future: "Aujourd'hui, TENEX-eXiste est en cours de développement avec les fonctionnalités core opérationnelles.\n\nÀ moyen terme, la roadmap prévoit l'intégration de services additionnels (support Desk, Field Services), l'ouverture d'un portail partenaires et l'enrichissement des analytics.",
    criticalView: "Ce projet m'a confronté à la complexité d'une plateforme e-commerce B2B. Les règles métier sont nombreuses, les cas d'usage variés. J'ai appris l'importance de bien cadrer les spécifications avant de coder.\n\nL'intégration CRM m'a montré l'importance de penser \"écosystème\" dès le départ. Avec du recul, je suis fier d'avoir contribué à une nouvelle offre commerciale de A à Z.",
    relatedCompetences: ["javascript", "react", "integration-api", "relation-client", "analyse-besoin", "autonomie"],
  },
  {
    id: "tenex-workforce",
    name: "Tenex-Workforce",
    shortDescription: "Plateforme de mise en relation entreprises-techniciens, pilotée en tant que Scrum Master.",
    icon: "👷",
    presentation: "Tenex-Workforce est une plateforme numérique de mise en relation entre entreprises et techniciens qualifiés pour des missions ponctuelles ou de longue durée dans le domaine de l'infogérance et des services techniques. Inspirée de modèles comme Field Nation ou WorkMarket, elle permet aux entreprises de publier des offres, gérer leurs missions et suivre les candidatures.\n\nSur ce projet, j'interviens en tant que Scrum Master et coordinateur de l'équipe de développement, assurant le pilotage agile et la cohérence technique globale.",
    objectives: "TENEXA avait besoin d'une solution pour gérer efficacement la mise en relation avec des techniciens externes dans le cadre de ses missions d'infogérance. Le processus existant, manuel et chronophage, ne permettait pas de passer à l'échelle.\n\nL'enjeu était de créer une plateforme complète intégrant : la gestion des profils techniciens, la publication d'offres de missions, un système de matching intelligent, le suivi des interventions et la gestion des paiements.",
    steps: "La première phase a consisté à définir l'architecture technique de la plateforme. Nous avons opté pour une architecture monolithique dans un premier temps (Node.js, React, PostgreSQL sur AWS RDS), avec une roadmap de migration vers une architecture microservices.\n\nJ'ai mis en place le cadre agile pour l'équipe de développement : définition des sprints, animation des cérémonies Scrum, gestion du backlog produit.\n\nJ'ai coordonné le développement des modules clés : Espace Entreprise, Espace Technicien, Application mobile React Native, Matching algorithmique (Python), Intégration Tool4Staffing, Module de paiement Stripe.",
    actors: "J'ai travaillé en étroite collaboration avec mon tuteur pour définir les priorités produit et valider les orientations stratégiques.\n\nJ'ai coordonné une équipe de développeurs aux profils variés : développeurs front React, développeurs back Node.js, développeur Python pour l'algorithme de matching, et développeur mobile React Native.",
    results: "Ce projet m'a permis de prendre pleinement le rôle de Scrum Master sur un projet d'envergure. Animer une équipe, gérer un backlog, arbitrer les priorités, lever les blocages : autant de compétences que j'ai pu développer.\n\nTenex-Workforce est aujourd'hui utilisé en interne par TENEXA pour gérer ses propres missions d'infogérance. La plateforme a permis de fluidifier le processus de mise en relation avec les techniciens.",
    future: "Aujourd'hui, Tenex-Workforce est opérationnel en interne avec l'architecture monolithique. Les fonctionnalités core sont en production.\n\nÀ court terme, l'objectif est de finaliser la migration vers l'architecture microservices. À moyen terme, la commercialisation de la solution est prévue.",
    criticalView: "Ce projet a été une expérience très complète, combinant pilotage agile, coordination d'équipe et vision technique. Le rôle de Scrum Master m'a appris l'importance de la communication et de la facilitation.\n\nLa conception de l'architecture a été un exercice formateur. Partir sur un monolithe pour aller vite, tout en anticipant la migration microservices, demande de faire des choix pragmatiques sans sacrifier la qualité.",
    relatedCompetences: ["javascript", "react", "nodejs", "integration-api", "docker-devops", "gestion-projet"],
  },
  {
    id: "tenex-eyes",
    name: "Tenex-Eyes",
    shortDescription: "Plateforme de support technique à distance par visioconférence, développée en autonomie complète.",
    icon: "👁️",
    presentation: "Tenex-Eyes est une plateforme SaaS de support technique à distance par visioconférence. Elle permet aux équipes IT Support d'accompagner les utilisateurs en voyant exactement ce qu'ils voient, grâce à l'accès aux caméras des appareils et au partage d'écran. Un système de QR codes contextuels permet de déclencher instantanément une session d'assistance ciblée.\n\nSur ce projet, j'ai développé l'intégralité de la V0 en autonomie : de l'idée initiale à la mise en production.",
    objectives: "L'enjeu était de créer une solution permettant aux équipes IT Support de résoudre plus rapidement les problèmes en voyant concrètement la situation de l'utilisateur. Les appels téléphoniques classiques génèrent souvent des incompréhensions et des échanges chronophages.\n\nLe défi technique portait sur l'intégration de la visioconférence en temps réel, l'accès aux périphériques (caméra, micro, écran), et la compatibilité multi-devices (desktop, tablette, mobile).",
    steps: "La première phase a consisté à concevoir l'architecture de la solution et à identifier les briques technologiques. J'ai choisi d'intégrer VDO.Ninja, une solution open source de visioconférence pair-à-pair, pour sa légèreté et sa qualité.\n\nJ'ai développé le frontend en React : landing page, système d'authentification, interface de gestion des rooms avec indicateurs de disponibilité en temps réel, et intégration de VDO.Ninja.\n\nLe backend en Node.js gère l'authentification, les rooms et le système de QR codes contextuels qui permettent de lier un appel à un lieu ou un équipement spécifique.",
    actors: "Ce projet a été développé en grande autonomie, avec le soutien de mon tuteur pour les orientations stratégiques et la validation des choix techniques.\n\nJ'ai participé au déploiement chez HEC Paris : installation des QR codes sur site, configuration de la solution, et formation des équipes IT Support et des utilisateurs finaux.",
    results: "Ce projet m'a permis de démontrer ma capacité à mener un projet de bout en bout en autonomie : de l'idée à la production. C'est une validation importante de ma montée en compétences.\n\nTenex-Eyes a été déployé avec succès chez HEC Paris, apportant une amélioration significative dans la résolution des problèmes IT grâce à la vision directe de la situation.",
    future: "Aujourd'hui, Tenex-Eyes est opérationnel et utilisé chez HEC. Des retours terrain permettent d'identifier des améliorations potentielles.\n\nÀ moyen terme, l'objectif est d'enrichir la solution avec des fonctionnalités additionnelles : historique des sessions, intégration ticketing, analytics de support.",
    criticalView: "Ce projet représente une étape importante dans mon parcours : c'est la première fois que je porte un projet de A à Z en totale autonomie. De l'idée à la production, en passant par la conception, le développement et le déploiement.\n\nL'intégration de VDO.Ninja a été un défi technique intéressant : comprendre une solution open source, l'adapter à nos besoins, et gérer les problématiques de compatibilité multi-devices. C'est exactement le type de challenge qui me motive.",
    relatedCompetences: ["javascript", "react", "nodejs", "integration-api", "relation-client", "autonomie", "veille-innovation"],
  },
];

const sampleExperiences: Experience[] = [
  {
    id: "exp-1",
    type: "work",
    startDate: "2026-01-01",
    title: "Développeur Fullstack",
    organization: "TENEXA",
    logo: "https://www.tenexa.com/favicon.ico",
    location: "Amiens, France",
    website: "https://www.tenexa.com/",
    responsibility: "Développeur",
    status: "CDI",
    description: "Membre de la cellule innovation Tenex-Lab. Conception et développement de solutions SaaS (Tenex-Time, Tenex-Place, Tenex-eXiste, Tenex-Workforce, Tenex-Eyes). Pilotage de projets : chef de projet, Scrum Master, coordination d'équipes de développement. Accompagnement client : recueil des besoins, déploiement, formation. Stack technique : JavaScript, React, Node.js, PostgreSQL, Docker.",
    relatedRealisations: ["tenex-time", "tenex-place", "tenex-existe", "tenex-workforce", "tenex-eyes"],
    relatedCompetences: ["javascript", "react", "nodejs", "gestion-projet"],
  },
  {
    id: "exp-2",
    type: "work",
    startDate: "2023-11-20",
    endDate: "2025-12-31",
    title: "Développeur Fullstack",
    organization: "TENEXA",
    logo: "https://www.tenexa.com/favicon.ico",
    location: "Amiens, France",
    website: "https://www.tenexa.com/",
    status: "Alternant",
    description: "Intégration à la cellule innovation Tenex-Lab dès le début de l'alternance. Développement fullstack sur des projets variés : plateformes SaaS, intégrations API, applications web et mobile. Montée en responsabilités progressive : de développeur à chef de projet sur certains projets. Création de Tenex-Eyes en autonomie complète (idée, conception, développement, déploiement). Relation client : accompagnement des déploiements, formation des utilisateurs.",
    relatedRealisations: ["tenex-time", "tenex-eyes"],
    relatedCompetences: ["javascript", "react", "nodejs", "relation-client"],
  },
  {
    id: "exp-3",
    type: "education",
    startDate: "2023-11-20",
    endDate: "2025-12-31",
    title: "Expert en Ingénierie Logicielle (Bac+5)",
    organization: "iSCOD",
    logo: "https://www.iscod.fr/favicon.ico",
    location: "Formation en alternance",
    website: "https://www.iscod.fr/",
    description: "Formation de niveau Bac+5 préparant au titre RNCP Expert en Ingénierie Logicielle. Programme axé sur l'architecture logicielle, la gestion de projet, le développement avancé et les méthodologies agiles. Alternance réalisée chez TENEXA.",
    relatedRealisations: ["tenex-time", "tenex-place", "tenex-workforce"],
    relatedCompetences: ["gestion-projet", "autonomie"],
  },
  {
    id: "exp-4",
    type: "education",
    startDate: "2023-04-01",
    endDate: "2023-06-30",
    title: "Développeur Web Fullstack",
    organization: "Le Wagon",
    logo: "https://www.lewagon.com/favicon.ico",
    location: "Paris, France",
    website: "https://www.lewagon.com/fr",
    description: "Formation intensive de 9 semaines au métier de développeur web. Apprentissage par la pratique : algorithmes, bases de données, développement web frontend et backend, travail en équipe sur des projets concrets. Cette formation a été le déclencheur de ma reconversion vers le développement.",
    relatedRealisations: [],
    relatedCompetences: ["javascript"],
  },
  {
    id: "exp-5",
    type: "education",
    startDate: "2022-09-01",
    endDate: "2023-03-01",
    title: "BTS SCBH (Systèmes Constructifs Bois et Habitat)",
    organization: "Groupe Ozanam Lille",
    logo: "https://www.groupe-ozanam-lille.fr/favicon.ico",
    location: "Lille, France",
    website: "https://www.groupe-ozanam-lille.fr/",
    description: "Période de réflexion et d'exploration après l'école de commerce. Formation aux bases de la menuiserie et des systèmes constructifs bois : travail du bois, création d'objets, rigueur artisanale. Cette expérience, bien que différente du numérique, m'a appris la patience, la précision et le goût du travail bien fait.",
    relatedRealisations: [],
    relatedCompetences: [],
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
    relatedCompetences: [],
  },
  {
    id: "exp-7",
    type: "education",
    startDate: "2018-09-01",
    endDate: "2021-07-01",
    title: "Baccalauréat ES-S",
    organization: "Lycée Notre-Dame des Oiseaux",
    logo: "https://www.ndo.fr/favicon.ico",
    location: "Paris, France",
    website: "https://www.ndo.fr/",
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
