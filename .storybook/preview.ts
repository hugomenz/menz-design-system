import type { Preview } from '@storybook/angular';

const messages = {
  en: [
    'Component documentation',
    'Synthetic examples. No model, microphone or external action is connected.',
    'Documentation',
    'Changelog',
  ],
  de: [
    'Komponentendokumentation',
    'Synthetische Beispiele. Kein Modell, Mikrofon oder externe Aktion ist angebunden.',
    'Dokumentation',
    'Änderungsprotokoll',
  ],
  es: [
    'Documentación de componentes',
    'Ejemplos sintéticos. Sin conexión a modelos, micrófono ni acciones externas.',
    'Documentación',
    'Historial de cambios',
  ],
};
const preview: Preview = {
  globalTypes: {
    locale: {
      description: 'Component and documentation language',
      toolbar: {
        title: 'Language / Sprache / Idioma',
        icon: 'globe',
        dynamicTitle: true,
        items: [
          { value: 'en', title: 'English' },
          { value: 'de', title: 'Deutsch' },
          { value: 'es', title: 'Español' },
        ],
      },
    },
  },
  initialGlobals: { locale: 'en' },
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    controls: { expanded: true },
    options: { storySort: { order: ['Documentation', 'Foundations', 'AI UI'] } },
  },
  decorators: [
    (story, context) => {
      const locale = ['en', 'de', 'es'].includes(context.globals['locale'])
        ? (context.globals['locale'] as keyof typeof messages)
        : 'en';
      const c = messages[locale];
      const rendered = story();
      return {
        ...rendered,
        template: `<section class="mz-story" lang="${locale}"><header class="mz-story-header"><p>${c[0]} · Built and testable</p><small>${c[1]} · Mocked adapter</small><nav><a href="../docs/${locale}/" target="_top">${c[2]}</a><a href="../changelog/${locale}/" target="_top">${c[3]}</a></nav></header>${rendered.template}</section>`,
      };
    },
  ],
};
export default preview;
