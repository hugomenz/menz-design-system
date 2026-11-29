import type { DocLocale } from './content';

export const componentNames = {
  chat: ['Chat message', 'Chatnachricht', 'Mensaje de chat'],
  composer: ['Prompt composer', 'Nachrichteneingabe', 'Editor de mensajes'],
  activity: ['Response activity', 'Antwortaktivität', 'Actividad de respuesta'],
  'tool-approval': ['Tool approval', 'Aktionsfreigabe', 'Aprobación de acciones'],
  voice: ['Voice panel', 'Spracheingabe', 'Panel de voz'],
  image: ['Image result', 'Bildergebnis', 'Resultado de imagen'],
  sources: ['Source references', 'Quellenverweise', 'Referencias'],
  button: ['Button', 'Button', 'Botón'],
  badge: ['Badge', 'Badge', 'Indicador'],
} as const;

export type ComponentSlug = keyof typeof componentNames;
export const componentSlugs = Object.keys(componentNames) as ComponentSlug[];
export const aiSlugs = componentSlugs.filter((slug) => slug !== 'button' && slug !== 'badge');
export const componentName = (slug: ComponentSlug, locale: DocLocale) =>
  componentNames[slug][locale === 'en' ? 0 : locale === 'de' ? 1 : 2];
