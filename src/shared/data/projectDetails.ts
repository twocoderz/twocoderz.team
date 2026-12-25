export type ProjectBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "media"; items: { src: string; alt: string }[] }
  | { type: "quote"; text: string; author?: string };

export type ProjectSectionId =
  | "context"
  | "challenge"
  | "approach"
  | "ux"
  | "ui"
  | "decisions"
  | "development"
  | "result";

export interface ProjectSection {
  id: ProjectSectionId;
  title: string;
  lead?: string;
  blocks: ProjectBlock[];
}

export interface ProjectDetailMeta {
  exitLabel?: string;
  exitValue?: string;
  exitNote?: string;
  metricLabel?: string;
  metricValue?: string;
  metricNote?: string;
  services?: string[];
  techStack?: string;
  industry?: string;
  kind?: string;
  platform?: string;
  year?: string;
  website?: string;
}

export interface ProjectDetail {
  id: string;
  heroImage: string;
  about: string;
  meta: ProjectDetailMeta;
  sections: ProjectSection[];
}

const p = (text: string): ProjectBlock => ({ type: "paragraph", text });
const ul = (items: string[]): ProjectBlock => ({ type: "list", items });
const media = (
  items: { src: string; alt: string }[],
): ProjectBlock => ({ type: "media", items });
const image = (project: string, file: string, alt: string) => ({
  src: `/images/projects/${project}/${file}.webp`,
  alt,
});

const PERSONAL_PROJECT = "Projet personnel de Rahim Ali, co-fondateur";

const focusly: ProjectDetail = {
  id: "focusly",
  heroImage: "/images/projects/focusly/couverture-1.webp",
  about:
    "Focusly est une application web de productivité. Elle réunit la liste de tâches, le minuteur de concentration, le calendrier et les statistiques, pour organiser sa journée sans passer d'un outil à l'autre.",
  meta: {
    kind: PERSONAL_PROJECT,
    year: "2025 - 2026",
    platform: "Web",
    services: ["UI/UX & Maquettes", "Développement Web"],
    techStack: "Next.js, React, TypeScript, Tailwind CSS, Supabase",
    website: "focusly-work.vercel.app",
  },
  sections: [
    {
      id: "context",
      title: "Le contexte",
      lead: "Des outils éparpillés font perdre le fil.",
      blocks: [
        p(
          "Les tâches sont dans une application, le minuteur dans une autre, et personne ne sait vraiment ce qui a été accompli dans la semaine. Focusly part de ce constat : une journée de travail tient en trois questions. Que dois-je faire ? Sur quoi je me concentre maintenant ? Où en suis-je ?",
        ),
      ],
    },
    {
      id: "challenge",
      title: "Le défi",
      lead: "Beaucoup de fonctions, sans que l'écran le montre.",
      blocks: [
        p(
          "L'application couvre un besoin large. Il fallait que chaque fonction soit facile à trouver, sans encombrer la personne qui veut simplement cocher une tâche.",
        ),
        ul([
          "Ajouter une tâche en quelques secondes, avec ou sans détails.",
          "Lancer une session de concentration depuis la tâche en cours.",
          "Rendre les progrès visibles sans demander de saisie en plus.",
        ]),
      ],
    },
    {
      id: "approach",
      title: "L'approche",
      lead: "Une seule boucle : planifier, se concentrer, regarder.",
      blocks: [
        p(
          "Tout s'organise autour de cette boucle. Les tâches et le minuteur partagent le même écran d'accueil. Les statistiques se remplissent toutes seules, à partir des sessions terminées et des tâches cochées.",
        ),
      ],
    },
    {
      id: "ux",
      title: "Le parcours",
      lead: "La même information, vue de trois façons.",
      blocks: [
        media([
          image("focusly", "tableau", "Les tâches de Focusly en tableau : à faire, en cours, terminé"),
        ]),
        p(
          "Une tâche apparaît dans la liste du jour, dans un tableau à trois colonnes ou dans le calendrier du mois. Chacun garde la vue qui lui convient, et les tâches qui reviennent chaque jour ou chaque semaine se recréent seules.",
        ),
        media([
          image("focusly", "calendrier", "Le calendrier mensuel de Focusly avec les tâches et leur priorité"),
        ]),
      ],
    },
    {
      id: "ui",
      title: "L'interface",
      lead: "Un fond clair, une seule couleur forte.",
      blocks: [
        p(
          "Le rouge est réservé aux actions principales : créer une tâche, démarrer une session. Le reste de l'écran reste neutre, pour que le regard aille d'abord à ce qu'il y a à faire.",
        ),
        media([
          image("focusly", "stats", "Les objectifs débloqués et à débloquer dans Focusly"),
        ]),
      ],
    },
    {
      id: "decisions",
      title: "Décisions importantes",
      lead: "Trois choix qui ont façonné le produit.",
      blocks: [
        ul([
          "**Encourager sans culpabiliser.** Les séries et les objectifs à débloquer récompensent la régularité.",
          "**Des données que l'on peut emporter.** L'export existe en PDF, en CSV et au format calendrier.",
          "**Le social en option.** On peut ajouter des amis et comparer ses progrès, ou ne jamais ouvrir ces pages.",
        ]),
      ],
    },
    {
      id: "development",
      title: "Développement",
      lead: "Une base solide avant les fonctions.",
      blocks: [
        p(
          "Focusly est développée avec Next.js et TypeScript. Les comptes et les données sont gérés par Supabase, avec des règles d'accès appliquées dans la base elle-même. Des tests automatisés vérifient les calculs et les parcours principaux.",
        ),
        p(
          "Le code est public : [github.com/Rahim10020/focusly](https://github.com/Rahim10020/focusly).",
        ),
      ],
    },
    {
      id: "result",
      title: "Le résultat",
      lead: "Une application en ligne, ouverte à tous.",
      blocks: [
        p(
          "Focusly est en ligne et gratuite. Vous pouvez créer un compte et l'essayer sur [focusly-work.vercel.app](https://focusly-work.vercel.app).",
        ),
      ],
    },
  ],
};

const pixelpulse: ProjectDetail = {
  id: "pixelpulse",
  heroImage: "/images/projects/pixelpulse/couverture-1.webp",
  about:
    "PixelPulse est une plateforme de blog consacrée à la technologie. Les lecteurs y trouvent et commentent des articles, les auteurs les écrivent en ligne, et un espace d'administration permet de gérer l'ensemble.",
  meta: {
    kind: PERSONAL_PROJECT,
    year: "2025 - 2026",
    platform: "Web",
    services: ["UI/UX & Maquettes", "Développement Web"],
    techStack: "Next.js, React, Prisma, PostgreSQL, Tailwind CSS",
    website: "pixelpulse-blog.vercel.app",
  },
  sections: [
    {
      id: "context",
      title: "Le contexte",
      lead: "Un blog doit pouvoir vivre sans développeur.",
      blocks: [
        p(
          "Beaucoup de sites d'actualité s'arrêtent parce que publier est trop compliqué. PixelPulse a été pensé pour que la personne qui écrit soit autonome : elle rédige, ajoute ses images et publie depuis le site, sans toucher au code.",
        ),
      ],
    },
    {
      id: "challenge",
      title: "Le défi",
      lead: "Servir ceux qui lisent et ceux qui écrivent.",
      blocks: [
        p(
          "Le lecteur veut trouver vite un bon article. L'auteur veut une page blanche confortable. L'administrateur veut garder la main. Le même site devait répondre aux trois.",
        ),
        ul([
          "Retrouver un article par catégorie ou par recherche.",
          "Mettre en forme un texte sans connaissances techniques.",
          "Gérer les articles et les catégories depuis un espace réservé.",
        ]),
      ],
    },
    {
      id: "approach",
      title: "L'approche",
      lead: "La lecture d'abord.",
      blocks: [
        p(
          "La page d'accueil et la page d'article ont été dessinées en premier, car c'est ce que voit la majorité des visiteurs. Les outils d'écriture et d'administration reprennent ensuite les mêmes repères.",
        ),
      ],
    },
    {
      id: "ux",
      title: "Le parcours",
      lead: "De la liste à l'article en un geste.",
      blocks: [
        media([
          image("pixelpulse", "liste", "La liste des articles de PixelPulse, filtrée par catégorie"),
        ]),
        p(
          "Chaque article affiche sa catégorie, son temps de lecture et sa date avant même d'être ouvert. Sous le texte, les lecteurs connectés peuvent aimer et commenter.",
        ),
      ],
    },
    {
      id: "ui",
      title: "L'interface",
      lead: "Le texte au centre, le reste autour.",
      blocks: [
        media([
          image("pixelpulse", "article", "Un article ouvert sur PixelPulse, avec son titre et son image"),
        ]),
        p(
          "La colonne de lecture est étroite, les titres sont nets et la couleur sert surtout à distinguer les catégories. Le site s'adapte au téléphone, où le menu se replie.",
        ),
      ],
    },
    {
      id: "decisions",
      title: "Décisions importantes",
      lead: "Trois choix qui ont façonné le site.",
      blocks: [
        ul([
          "**Un vrai éditeur, pas un formulaire.** Images, liens et tableaux s'ajoutent directement dans le texte.",
          "**Des brouillons.** Un article peut attendre avant d'être publié.",
          "**Une administration à part.** Elle est réservée aux comptes autorisés et n'encombre pas la lecture.",
        ]),
      ],
    },
    {
      id: "development",
      title: "Développement",
      lead: "Un site complet, de la base de données à la page.",
      blocks: [
        p(
          "PixelPulse est développé avec Next.js, une base PostgreSQL et une gestion de comptes avec réinitialisation du mot de passe. Les fichiers envoyés sont contrôlés et les demandes trop fréquentes sont limitées.",
        ),
        p(
          "Le code est public : [github.com/Rahim10020/tech-pulse](https://github.com/Rahim10020/tech-pulse).",
        ),
      ],
    },
    {
      id: "result",
      title: "Le résultat",
      lead: "Un blog en ligne, prêt à être alimenté.",
      blocks: [
        p(
          "Le site est visible sur [pixelpulse-blog.vercel.app](https://pixelpulse-blog.vercel.app). La même base peut servir à un espace d'actualités pour une école, une association ou une entreprise.",
        ),
      ],
    },
  ],
};

const murmur: ProjectDetail = {
  id: "murmur",
  heroImage: "/images/projects/murmur/couverture.webp",
  about:
    "Murmur est une application Android pour enregistrer une idée à la voix en quelques secondes, puis la retrouver au bon moment. Elle fonctionne sans compte et sans connexion : les enregistrements restent sur le téléphone.",
  meta: {
    kind: PERSONAL_PROJECT,
    year: "2026",
    platform: "Android",
    services: ["UI/UX & Maquettes", "Applications Mobiles"],
    techStack: "Flutter, Dart, SQLite",
    website: "murmur-landing-three.vercel.app",
  },
  sections: [
    {
      id: "context",
      title: "Le contexte",
      lead: "Une idée arrive rarement devant un clavier.",
      blocks: [
        p(
          "Elle arrive en marchant, en cuisinant, au milieu d'une conversation. Le temps d'ouvrir une application de notes et de choisir un dossier, elle est partie. Murmur réduit ce moment à un seul bouton.",
        ),
      ],
    },
    {
      id: "challenge",
      title: "Le défi",
      lead: "Ne jamais perdre un enregistrement.",
      blocks: [
        p(
          "La plupart des outils demandent un titre ou une catégorie avant d'enregistrer. Murmur fait l'inverse : l'idée est d'abord mise en sécurité, le rangement vient après, si on le souhaite.",
        ),
        ul([
          "Enregistrer en un geste, avec un état toujours visible.",
          "Fonctionner sans réseau, partout.",
          "Faire revenir les idées oubliées sans envahir le téléphone de notifications.",
        ]),
      ],
    },
    {
      id: "approach",
      title: "L'approche",
      lead: "Murmurer, garder, redécouvrir.",
      blocks: [
        p(
          "Chaque idée peut ensuite être écoutée, renommée, suivie par un statut ou associée à un rappel. Une courte session de redécouverte propose jusqu'à trois idées anciennes à réécouter.",
        ),
      ],
    },
    {
      id: "ux",
      title: "Le parcours",
      lead: "Trois écrans pour comprendre, un bouton pour commencer.",
      blocks: [
        media([
          image("murmur", "onboarding-1", "Premier écran de présentation de Murmur"),
          image("murmur", "onboarding-2", "Deuxième écran de présentation : tout reste sur le téléphone"),
          image("murmur", "onboarding-3", "Troisième écran de présentation : les rappels"),
        ]),
        p(
          "La présentation dit l'essentiel : à quoi sert l'application, où vont les enregistrements et comment fonctionnent les rappels. Elle peut être passée à tout moment.",
        ),
      ],
    },
    {
      id: "ui",
      title: "L'interface",
      lead: "Une couleur, une action.",
      blocks: [
        media([
          image("murmur", "recording", "Enregistrement d'une idée en cours dans Murmur"),
          image("murmur", "home", "La liste des idées enregistrées dans Murmur"),
          image("murmur", "settings-light", "Les réglages de Murmur en thème clair"),
        ]),
        p(
          "Le jaune signale l'action principale et presque rien d'autre. L'application existe en français et en anglais, en thème clair et en thème sombre.",
        ),
      ],
    },
    {
      id: "decisions",
      title: "Décisions importantes",
      lead: "Trois choix qui protègent l'utilisateur.",
      blocks: [
        ul([
          "**Rien n'est envoyé.** Pas de compte, pas de serveur, pas de mesure d'audience.",
          "**Des rappels discrets.** La notification ne dévoile pas le contenu de l'idée.",
          "**Une sauvegarde que l'on maîtrise.** Tout s'exporte dans un fichier, qui peut être restauré ensuite.",
        ]),
      ],
    },
    {
      id: "development",
      title: "Développement",
      lead: "La fiabilité avant les fonctions.",
      blocks: [
        p(
          "L'application est développée avec Flutter. Le son est écrit sur le téléphone avant toute autre information, et une sauvegarde est entièrement contrôlée avant d'être restaurée. Des tests automatisés couvrent ces étapes.",
        ),
        p(
          "Le code est public : [github.com/Rahim10020/murmur.app](https://github.com/Rahim10020/murmur.app).",
        ),
      ],
    },
    {
      id: "result",
      title: "Le résultat",
      lead: "Une application terminée, avec sa page de téléchargement.",
      blocks: [
        media([
          image("murmur", "page-de-telechargement", "La page de téléchargement de Murmur"),
        ]),
        p(
          "Murmur est gratuite et se télécharge depuis [sa page de présentation](https://murmur-landing-three.vercel.app), que nous avons aussi conçue et développée.",
        ),
      ],
    },
  ],
};

const habitTracker: ProjectDetail = {
  id: "habit-tracker",
  heroImage: "/images/projects/habittracker/couverture.webp",
  about:
    "R_HabitTracker est une application mobile de suivi d'habitudes. On choisit ce que l'on veut faire régulièrement, on le coche chaque jour, et l'application montre les progrès au fil des semaines.",
  meta: {
    kind: PERSONAL_PROJECT,
    year: "2025 - 2026",
    platform: "Mobile",
    services: ["UI/UX & Maquettes", "Applications Mobiles"],
    techStack: "Flutter, Dart, SQLite",
  },
  sections: [
    {
      id: "context",
      title: "Le contexte",
      lead: "Commencer est facile, continuer l'est moins.",
      blocks: [
        p(
          "On abandonne souvent une habitude parce qu'on ne voit plus le chemin parcouru. R_HabitTracker rend ce chemin visible, jour après jour.",
        ),
      ],
    },
    {
      id: "challenge",
      title: "Le défi",
      lead: "Motiver sans devenir une corvée.",
      blocks: [
        p(
          "Une application que l'on ouvre tous les jours doit se faire oublier. Créer une habitude et la valider devaient prendre le moins de temps possible.",
        ),
        ul([
          "Choisir tous les jours ou seulement certains jours de la semaine.",
          "Suivre un objectif chiffré, comme un nombre de verres d'eau ou de pages.",
          "Recevoir un rappel, seulement si on le demande.",
        ]),
      ],
    },
    {
      id: "approach",
      title: "L'approche",
      lead: "Voir, cocher, progresser.",
      blocks: [
        p(
          "L'écran d'accueil montre les habitudes du jour. Un geste suffit pour les valider. Le reste, statistiques et historique, se consulte quand on en a envie.",
        ),
      ],
    },
    {
      id: "ux",
      title: "Le parcours",
      lead: "Un seul formulaire, sans étape inutile.",
      blocks: [
        media([
          image("habittracker", "habit-3", "Écran d'accueil de R_HabitTracker avant la première habitude"),
          image("habittracker", "habit-2", "Création d'une habitude dans R_HabitTracker"),
          image("habittracker", "habit-1", "Détail d'une habitude avec sa série et son historique"),
        ]),
        p(
          "Le nom, la catégorie et la fréquence tiennent sur un écran. La page de détail affiche ensuite la série en cours, le record et l'historique sur un calendrier.",
        ),
      ],
    },
    {
      id: "decisions",
      title: "Décisions importantes",
      lead: "Trois choix pour tenir dans la durée.",
      blocks: [
        ul([
          "**Montrer plutôt que compter.** Un calendrier coloré se lit plus vite qu'un tableau de chiffres.",
          "**Fêter les petites victoires.** Une animation accompagne les habitudes accomplies.",
          "**Tout garder sur le téléphone.** L'application fonctionne sans connexion et sans compte.",
        ]),
      ],
    },
    {
      id: "development",
      title: "Développement",
      lead: "Rapide, même sans réseau.",
      blocks: [
        p(
          "L'application est développée avec Flutter, avec une base de données locale. Sur Android, un widget affiche les habitudes du jour directement sur l'écran d'accueil du téléphone. Les thèmes clair et sombre sont inclus.",
        ),
        p(
          "Le code est public : [github.com/Rahim10020/HabitTracker-Mkoko-](https://github.com/Rahim10020/HabitTracker-Mkoko-).",
        ),
      ],
    },
    {
      id: "result",
      title: "Le résultat",
      lead: "Une application qui fait une chose, et la fait bien.",
      blocks: [
        p(
          "R_HabitTracker aide à tenir une habitude et à voir ses progrès. L'application n'est pas encore publiée sur les stores : nous pouvons vous la montrer sur un téléphone.",
        ),
      ],
    },
  ],
};

export const projectDetailsData: Record<string, ProjectDetail> = {
  focusly,
  pixelpulse,
  murmur,
  "habit-tracker": habitTracker,
};

export function findProjectDetailById(
  projectId: string,
): ProjectDetail | undefined {
  return projectDetailsData[projectId];
}
