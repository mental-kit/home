export type Platform = 'pwa' | 'web' | 'android' | 'ressource';
export type Status = 'live' | 'soon';
export type Accent = 'foret' | 'prune' | 'brique' | 'ocre' | 'ciel' | 'teal';

export type App = {
  slug: string;
  name: string;
  tagline: string; // phrase courte, affichée sous le nom sur la carte
  description: string;
  kind: string; // type d'outil, affiché en label technique (monospace)
  meta: string; // affiché en métadonnée à droite
  cta: string; // libellé du lien
  accent: Accent;
  platform: Platform;
  status: Status;
  url?: string;
};

export const apps: App[] = [
  {
    slug: 'briseglace',
    name: 'Brise-Glace',
    tagline: 'Quand les mots ne viennent pas.',
    description:
      "Des questions pour engager la conversation quand les mots ne viennent pas. Filtres de sécurité émotionnelle, hors-ligne, utilisable d'une main.",
    kind: 'Conversation',
    meta: 'PWA · navigateur',
    cta: 'Ouvrir',
    accent: 'foret',
    platform: 'pwa',
    status: 'live',
    url: 'https://briseglace.mentalkit.fr',
  },
  {
    slug: 'wiki',
    name: 'Wiki',
    tagline: 'Comprendre, chercher, avancer.',
    description:
      "234 podcasts, vidéos, articles et applis, triés par des personnes concernées. Filtres par trouble, parcours guidé, numéros d'urgence contextuels.",
    kind: 'Ressources',
    meta: 'Bibliothèque · web',
    cta: 'Parcourir',
    accent: 'prune',
    platform: 'ressource',
    status: 'live',
    url: 'https://wiki.mentalkit.fr',
  },
  {
    slug: 'retaphilo',
    name: 'RétaPhilo',
    tagline: "Observer son humeur, mettre des mots dessus.",
    description:
      "Journal d'humeur, relevé de pensées TCC, plan de sécurité. Chiffré sur l'appareil, sans réseau. Aucun score, aucune série, aucun jour manqué.",
    kind: 'Journal',
    meta: 'Android · hors-ligne',
    cta: 'Découvrir',
    accent: 'brique',
    platform: 'android',
    status: 'live',
    url: 'https://retaphilo.mentalkit.fr',
  },
  {
    slug: 'nutriguide',
    name: 'NutriGuide',
    tagline: "Un compagnon simple autour de l'alimentation.",
    description:
      "Un compagnon pour penser l'alimentation autrement, selon les principes de la nutrition psychosomatique.",
    kind: 'Compagnon',
    meta: 'Web · conversationnel',
    cta: 'Ouvrir',
    accent: 'ocre',
    platform: 'web',
    status: 'live',
    url: 'https://nutriguide.mentalkit.fr',
  },
  {
    slug: 'fictions',
    name: 'Fictions',
    tagline: 'Ce que la fiction dit de la santé mentale.',
    description:
      "Séries, films, livres et BD dont l'intrigue touche à la santé mentale. Résumés reformulés, avis, avertissements sur les sujets sensibles.",
    kind: 'Recensement',
    meta: 'Web · sans suivi',
    cta: 'Parcourir',
    accent: 'teal',
    platform: 'web',
    status: 'live',
    url: 'https://fictions.mentalkit.fr',
  },
];
