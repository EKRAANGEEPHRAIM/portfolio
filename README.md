# Ange Ephraïm Ekra — portfolio

Développeur web full-stack (Angular, NestJS, PostgreSQL) en Côte d'Ivoire.
Cette page présente cinq applications complètes, en ligne, avec leurs comptes de démonstration.

| Projet | En une phrase | Démo | Code |
| --- | --- | --- | --- |
| Maison Awa | Site et réservation en ligne pour un salon de coiffure | [app-reservation-three.vercel.app](https://app-reservation-three.vercel.app) | [App-Reservation](https://github.com/EKRAANGEEPHRAIM/App-Reservation) |
| Akwaba | Assistant de service client avec IA pour les petites entreprises | [ai-p-latform-o77d.vercel.app](https://ai-p-latform-o77d.vercel.app) | [AI-PLatform](https://github.com/EKRAANGEEPHRAIM/AI-PLatform) |
| Réglo | Facturation en FCFA et en euros pour les indépendants | [freeance-h-ub.vercel.app](https://freeance-h-ub.vercel.app) | [Freeance-HUb](https://github.com/EKRAANGEEPHRAIM/Freeance-HUb) |
| Kora | Gestion des projets clients d'une agence, avec assistant IA | [management-enterprise-amb9.vercel.app](https://management-enterprise-amb9.vercel.app) | [Management-Enterprise](https://github.com/EKRAANGEEPHRAIM/Management-Enterprise) |
| DevMirror | Espace de travail partagé pour développeurs | [real-dev-mirror-5q1b.vercel.app](https://real-dev-mirror-5q1b.vercel.app) | [REAL-DEV-MIRROR](https://github.com/EKRAANGEEPHRAIM/REAL-DEV-MIRROR) |

## Identité visuelle

Tirée du **pagne kita** tissé : noir, or, vert profond, brique et écru. Les bandes tissées
(`app-kita-band`, un motif SVG) rythment la page comme les bandes cousues d'un pagne, et chaque projet
porte l'une des couleurs. Le monogramme « AE » (`app-monogram`) sert de logo et d'icône d'onglet.
Titres en Archivo très large et très gras, étiquettes en JetBrains Mono.

## Comment le site est construit

**Angular 22, pré-rendu au build (SSG).** Le visiteur reçoit une page HTML complète, lisible
immédiatement et par les moteurs de recherche ; Angular reprend ensuite la page sans la reconstruire
(hydratation). Aucun serveur à héberger : le résultat est un site statique.

- **Une page, sans routeur** : la navigation se fait par ancres, ce qui garde le JavaScript léger
  (environ 57 Ko compressés).
- **Le contenu est séparé de l'affichage** : les cinq projets sont décrits dans
  [`src/app/data/projects.ts`](src/app/data/projects.ts), un fichier typé. Ajouter un projet,
  c'est ajouter une entrée, sans toucher aux composants.
- **Composants** : en-tête, présentation, sommaire, étude de cas (une par projet), méthode, contact.
  Tous en `OnPush`, avec des signaux et des `input()`.
- **Animations sans risque** : la directive `appReveal` ne masque, dans le navigateur, que les blocs
  encore sous l'écran. Le HTML pré-rendu reste toujours visible, et rien ne bouge pour qui préfère
  moins d'animations.

```
src/app/
├─ data/          contact.ts, projects.ts (le contenu)
├─ layout/        site-header.ts
├─ sections/      hero, project-index, project-case, method, contact-section
└─ shared/        kita-band, monogram, reveal.directive
```

## Développer

```bash
npm install
npm start          # http://localhost:4200
npm test           # tests (Vitest)
npm run build      # pages statiques dans dist/portfolio/browser
```

**Mise en ligne :** importer le dépôt sur Vercel ; `vercel.json` indique la commande et le dossier de sortie.

## Contact

WhatsApp +225 07 67 61 81 16 · ekraangeephraim@gmail.com
