export type Platform = 'pwa' | 'web' | 'android' | 'ressource';
export type Status = 'live' | 'soon';
export type Accent = 'foret' | 'prune' | 'brique' | 'ocre' | 'ciel';

export type App = {
  slug: string;
  name: string;
  description: string;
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
    description:
      "Des questions pour engager la conversation quand les mots ne viennent pas. Filtres de sécurité émotionnelle, hors-ligne, utilisable d'une main.",
    meta: 'PWA · navigateur',
    cta: 'Ouvrir',
    accent: 'foret',
    platform: 'pwa',
    status: 'live',
    url: 'https://briseglace.mentalkit.fr',
  },
  {
    slug: 'wikiperche',
    name: 'WikiPerché',
    description:
      "234 podcasts, vidéos, articles et applis, triés par des personnes concernées. Filtres par trouble, parcours guidé, numéros d'urgence contextuels.",
    meta: 'Bibliothèque · web',
    cta: 'Parcourir',
    accent: 'prune',
    platform: 'ressource',
    status: 'live',
    url: 'https://wikiperche.mentalkit.fr',
  },
  {
    slug: 'retaphilo',
    name: 'RétaPhilo',
    description:
      "Journal d'humeur, relevé de pensées TCC, plan de sécurité. Chiffré sur l'appareil, sans réseau. Aucun score, aucune série, aucun jour manqué.",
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
    description:
      "Un compagnon pour penser l'alimentation autrement, selon les principes de la nutrition psychosomatique.",
    meta: 'Web · conversationnel',
    cta: 'Ouvrir',
    accent: 'ocre',
    platform: 'web',
    status: 'live',
    url: 'https://nutriguide.mentalkit.fr',
  },
];
