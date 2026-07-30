export type Platform = 'web' | 'pwa' | 'android' | 'ressource';
export type Status = 'live' | 'soon';

export type App = {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  emoji: string;
  platform: Platform;
  status: Status;
  url?: string; // URL externe ou sous-domaine — absent si status = 'soon'
};

export const apps: App[] = [
  {
    slug: 'briseglace',
    name: 'Brise-Glace',
    description: 'Des questions pour faciliter les interactions sociales',
    longDescription:
      'PWA mobile-first avec swipe. Questions de conversation classées par thématique, filtres de sécurité émotionnelle, mode hors-ligne. Conçu avec une pair-aidante professionnelle.',
    emoji: '❄️',
    platform: 'pwa',
    status: 'live',
    url: 'https://briseglace.mentalkit.fr',
  },
  {
    slug: 'wikiperche',
    name: 'WikiPerché',
    description:
      '234 ressources en santé mentale sélectionnées par des personnes concernées',
    longDescription:
      'Bibliothèque de podcasts, vidéos, articles et applis. Filtres par section, type, troubles. Parcours guidé, favoris partageables, bandeau de crise. Projet porté avec La Maison Perchée.',
    emoji: '📚',
    platform: 'ressource',
    status: 'live',
    url: 'https://wikiperche.mentalkit.fr',
  },
  {
    slug: 'retaphilo',
    name: 'RétaPhilo',
    description: 'Compagnon thérapeutique personnel — journal, TCC, DBT',
    longDescription:
      "App Android native, 100 % locale et chiffrée. Journal d'humeur, relevé de pensées TCC, diary card DBT, plan de sécurité. Aucune donnée ne quitte l'appareil. Usage personnel uniquement.",
    emoji: '🌿',
    platform: 'android',
    status: 'live',
    url: 'https://retaphilo.mentalkit.fr', // page de présentation, pas l'app elle-même
  },
  {
    slug: 'nutriguide',
    name: 'NutriGuide',
    description: 'Compagnon nutritionnel — nutrition psychosomatique',
    longDescription:
      'Chat conversationnel basé sur les principes de la nutrition psychosomatique. Interface web avec streaming.',
    emoji: '🥗',
    platform: 'web',
    status: 'live',
    url: 'https://nutriguide.mentalkit.fr',
  },
];
