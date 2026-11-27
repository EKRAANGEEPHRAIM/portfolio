/**
 * Les cinq projets du portfolio. Tout le contenu affiché vient d'ici :
 * ajouter un projet = ajouter une entrée, sans toucher aux composants.
 */

export interface DemoAccess {
  /** Libellé devant l'identifiant (« Démo », « Côté commerçant »…) */
  label: string;
  login: string;
  password: string;
}

/** Ligne complémentaire sous l'accès de démo : un lien ou une valeur à copier */
export type DemoExtra =
  | { kind: 'link'; text: string; href: string; linkText: string }
  | { kind: 'code'; text: string; code: string };

/** Couleur du kita associée à un projet (pastille, filets, numéro) */
export type KitaColor = 'gold' | 'green' | 'brick' | 'ink';

export interface Project {
  /** Ancre dans la page (#maison-awa) */
  id: string;
  name: string;
  /** Ce que c'est, en une ligne (sous le titre) */
  type: string;
  /** Version courte pour le sommaire */
  summary: string;
  url: string;
  repo: string;
  screenshot: { src: string; width: number; height: number; alt: string };
  story: {
    need: string;
    built: string;
    hardest: string;
  };
  stack: string[];
  accent: KitaColor;
  demo: DemoAccess;
  extra?: DemoExtra;
}

export const PROJECTS: Project[] = [
  {
    id: 'maison-awa',
    name: 'Maison Awa',
    type: 'Site et réservation en ligne pour un salon de coiffure',
    summary: 'Réservation en ligne pour un salon de coiffure',
    url: 'https://app-reservation-three.vercel.app',
    repo: 'https://github.com/EKRAANGEEPHRAIM/App-Reservation',
    screenshot: {
      src: 'assets/maison-awa.jpg',
      width: 800,
      height: 609,
      alt: "Page d'accueil de Maison Awa : « L'art de la tresse et du soin, sur rendez-vous »",
    },
    story: {
      need: 'Un salon qui prend ses rendez-vous par téléphone et WhatsApp perd des clientes : oublis, doubles réservations, appels manqués pendant une tresse.',
      built:
        'Le site du salon et une réservation en trois étapes : prestation et coiffeuse, jour et heure, confirmation. Paiement par carte ou au salon. Chaque coiffeuse confirme ses rendez-vous depuis son espace.',
      hardest:
        "Ne proposer que les créneaux vraiment libres : les horaires de chaque coiffeuse, la durée de la prestation et les rendez-vous déjà pris. Et refuser côté serveur un créneau réservé entre-temps par quelqu'un d'autre.",
    },
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe'],
    accent: 'gold',
    demo: { label: 'Démo', login: 'client@demo.app', password: 'Demo2026!' },
    extra: { kind: 'code', text: 'Carte de test', code: '4242 4242 4242 4242' },
  },
  {
    id: 'akwaba',
    name: 'Akwaba',
    type: 'Assistant de service client avec IA, pour les petites entreprises',
    summary: "Assistant IA qui répond aux clients d'une boutique",
    url: 'https://ai-p-latform-o77d.vercel.app',
    repo: 'https://github.com/EKRAANGEEPHRAIM/AI-PLatform',
    screenshot: {
      src: 'assets/akwaba.jpg',
      width: 800,
      height: 600,
      alt: "Page d'accueil d'Akwaba : « La boutique est fermée. Les clients, eux, écrivent encore. »",
    },
    story: {
      need: "Le soir, les mêmes questions arrivent : « vous livrez à Yopougon ? », « je peux payer avec Wave ? ». Personne n'est là pour répondre, et le client achète ailleurs.",
      built:
        "Une bulle de chat à coller en une ligne sur n'importe quel site. L'assistant répond avec les prix, les horaires et les conditions écrits par l'entreprise. Le lendemain, le commerçant relit tout ce qu'on lui a demandé.",
      hardest:
        "Empêcher l'IA d'inventer un prix ou une promesse, et la faire passer la main au commerçant quand l'information manque. Puis tenir quand le fournisseur d'IA sature : limites par visiteur, nouvelles tentatives automatiques.",
    },
    stack: ['Angular', 'NestJS', 'PostgreSQL', "API d'IA"],
    accent: 'green',
    demo: { label: 'Côté commerçant', login: 'demo@akwaba.app', password: 'Demo2026!' },
    extra: {
      kind: 'link',
      text: 'Écrivez à la boutique fictive sur',
      href: 'https://ai-p-latform-o77d.vercel.app/demo',
      linkText: '/demo',
    },
  },
  {
    id: 'reglo',
    name: 'Réglo',
    type: 'Facturation en FCFA et en euros pour les indépendants',
    summary: 'Facturation en FCFA pour indépendants',
    url: 'https://freeance-h-ub.vercel.app',
    repo: 'https://github.com/EKRAANGEEPHRAIM/Freeance-HUb',
    screenshot: {
      src: 'assets/reglo.jpg',
      width: 800,
      height: 597,
      alt: "Page d'accueil de Réglo : « Facturez ce soir. Encaissez cette semaine. » avec une facture tamponnée « Payée »",
    },
    story: {
      need: "Beaucoup d'indépendants font leurs factures sur Word, perdent le fil des paiements et n'osent pas relancer un client qui tarde à payer.",
      built:
        'Un registre des clients, des projets et des factures, en FCFA ou en euros, à envoyer par WhatsApp et à régler par Mobile Money. Quand un paiement traîne, la relance est déjà écrite.',
      hardest:
        'Une numérotation de factures propre à chaque indépendant, sans doublon même quand deux factures sont créées en même temps. Et des montants en FCFA affichés correctement partout.',
    },
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Tailwind'],
    accent: 'brick',
    demo: { label: 'Démo', login: 'demo@reglo.app', password: 'Demo2026!' },
  },
  {
    id: 'kora',
    name: 'Kora',
    type: "Gestion des projets clients d'une agence digitale, avec assistant IA",
    summary: "Gestion des projets clients d'une agence",
    url: 'https://management-enterprise-amb9.vercel.app',
    repo: 'https://github.com/EKRAANGEEPHRAIM/Management-Enterprise',
    screenshot: {
      src: 'assets/kora.jpg',
      width: 800,
      height: 600,
      alt: 'Tableau Kanban de Kora pour le projet « Boutique Adjoua — site e-commerce », avec les tâches en retard en rouge',
    },
    story: {
      need: 'Une agence qui mène plusieurs projets clients en parallèle perd du temps à savoir où en est chacun, et encore plus à rédiger le compte-rendu du vendredi.',
      built:
        'Un espace par agence, avec les rôles de chacun. Un tableau Kanban par projet client, où les retards ressortent en rouge. Un assistant qui rédige la mise à jour pour le client à partir des tâches réelles.',
      hardest:
        "Que l'assistant parle des vrais dossiers et pas de généralités : lui donner les données de l'espace, afficher sa réponse au fil de l'écriture, et limiter son usage pour garder le coût sous contrôle.",
    },
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Socket.IO'],
    accent: 'ink',
    demo: { label: 'Démo', login: 'demo@kora.app', password: 'Demo2026!' },
  },
  {
    id: 'devmirror',
    name: 'DevMirror',
    type: 'Espace de travail partagé pour développeurs : projets, tâches, objectifs, notes',
    summary: 'Espace de travail partagé pour développeurs',
    url: 'https://real-dev-mirror-5q1b.vercel.app',
    repo: 'https://github.com/EKRAANGEEPHRAIM/REAL-DEV-MIRROR',
    screenshot: {
      src: 'assets/devmirror.jpg',
      width: 800,
      height: 600,
      alt: 'Tableau de bord de DevMirror : projets actifs, tâches en retard, objectifs et dernières notes',
    },
    story: {
      need: "Je voulais un espace de travail pour tout le monde : plusieurs personnes sur le même projet, chacune avec ses droits, sans s'éparpiller entre cinq outils.",
      built:
        'Projets, tâches en Kanban, objectifs, notes et recherche. Des équipes avec des rôles (éditeur ou lecteur) et des invitations par e-mail. En français et en anglais, en clair et en sombre.',
      hardest:
        'Le back-end. Chaque requête vérifie qui a le droit de voir ou de modifier quoi. Les invitations expirent et ne sont jamais stockées en clair. Et des tests automatiques tournent à chaque modification avant la mise en ligne.',
    },
    stack: ['Angular 22', 'NestJS', 'Prisma', 'Playwright', 'GitHub Actions'],
    accent: 'gold',
    demo: { label: 'Démo', login: 'demo@devmirror.dev', password: 'DemoDevMirror2026' },
  },
];

/** Adresse sans le protocole, affichée dans la barre du cadre de capture */
export function hostOf(url: string): string {
  return new URL(url).host;
}
