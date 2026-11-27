/** Coordonnées publiques affichées sur le portfolio */
export const CONTACT = {
  name: 'Ange Ephraïm Ekra',
  role: 'Développeur web full-stack',
  city: 'Abidjan',
  country: "Côte d'Ivoire",
  /** Fuseau d'Abidjan, pour l'heure locale affichée */
  timeZone: 'Africa/Abidjan',
  whatsappDisplay: '+225 07 67 61 81 16',
  whatsappNumber: '2250767618116',
  email: 'ekraangeephraim@gmail.com',
  github: 'https://github.com/EKRAANGEEPHRAIM',
} as const;

/** Section « Qui je suis » */
export const ABOUT = [
  "Je suis autodidacte. J'ai appris le développement en ligne, exercice après exercice : freeCodeCamp, des tutoriels, puis mes propres projets.",
  "Je me suis spécialisé en Angular pour les écrans et en NestJS pour le serveur, avec PostgreSQL. J'aime tenir un projet de bout en bout : la base de données, l'API, l'interface, la mise en ligne.",
  "Les cinq applications de cette page sont pensées pour des situations que je connais : un salon qui prend ses rendez-vous sur WhatsApp, une boutique qui reçoit des questions le soir, un indépendant qui facture en FCFA.",
] as const;

/** Lien WhatsApp qui ouvre la conversation avec un premier message déjà écrit */
export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
