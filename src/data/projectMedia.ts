
/** Real captures of each build, composed into covers by device frame. Folder name → project id. */
const captured = import.meta.glob<string>(['../assets/*/*.webp', '!../assets/neon-rail/*.webp'], { eager: true, import: 'default' });
const CAPTURE_FOLDERS: Record<string, string> = {
  'mediface-health-record': 'mediface',
  'liveclip-ai': 'liveclip-ai',
  'rivo-fitness-duels': 'rivo',
  'nextchair-barbershop-queue': 'nextchair',
  'tablereturn-restaurant-rewards': 'tablereturn',
  'striatum-4-symposium-platform': 'striatum',
  's4skillup': 's4skillup',
  'kamayuu-card-game': 'kamayuu',
  'tempo-word-game': 'tempo',
  'thaai-clinic-website': 'thaai-clinic',
};
const capture = (folder: string, name: string) => captured[`../assets/${folder}/${name}.webp`];

/** Bundled screenshots per project, shared by the desktop and mobile case studies. */
export const projectMedia: Record<string, { hero?: string; story?: string; glimpses?: string[]; thumb?: string }> = {
  ...Object.fromEntries(Object.entries(CAPTURE_FOLDERS).map(([id, folder]) => [id, {
    hero: capture(folder, 'hero'),
    story: capture(folder, 'story'),
    thumb: capture(folder, 'thumb'),
    glimpses: [1, 2, 3, 4].map((n) => capture(folder, `glimpse${n}`)).filter(Boolean),
  }])),
};

/** Per-project colours for covers and stages. Anything not listed uses the studio teal. */
export const PROJECT_THEMES: Record<string, { bg: string; accent: string; dark?: boolean }> = {
  'mediface-health-record': { bg: '#EAF1FB', accent: '#1E4FA3' },
  's4skillup': { bg: '#E8EDFF', accent: '#2946E9' },
  'thaai-clinic-website': { bg: '#FBE4EE', accent: '#E11D48' },
  'striatum-4-symposium-platform': { bg: '#E8F1FB', accent: '#1D4ED8' },
  'kamayuu-card-game': { bg: '#1C1712', accent: '#CA8A04', dark: true },
  'tempo-word-game': { bg: '#FFF1E6', accent: '#E85D22' },
  'liveclip-ai': { bg: '#F3EEE5', accent: '#B8322A' },
  'rivo-fitness-duels': { bg: '#16181A', accent: '#FF6A2B', dark: true },
  'nextchair-barbershop-queue': { bg: '#F5EBDD', accent: '#9C3B1E' },
  'tablereturn-restaurant-rewards': { bg: '#F6EDE2', accent: '#8E3A1F' },
};
export const projectTheme = (id: string) => PROJECT_THEMES[id] ?? { bg: '#E2F1ED', accent: '#0F8B75' };
