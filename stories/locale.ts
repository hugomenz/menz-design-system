import type { AiUiLocale } from '@hugomenz/ai-ui';
export function storyLocale(globals: Record<string, unknown>): AiUiLocale {
  return globals['locale'] === 'de' || globals['locale'] === 'es' ? globals['locale'] : 'en';
}
export const copy = {
  en: {
    message: 'Review the proposed workflow before continuing.',
    prompt: 'Summarise this synthetic support request.',
    title: 'Create a support ticket',
    description: 'Check the draft. This example records a local decision only.',
    caption: 'Original local SVG sample; no image generation request.',
    transcript: 'Schedule a review of the workflow.',
    source: 'Angular documentation',
    invalid: 'Unsupported URL example',
    primary: 'Continue',
    secondary: 'Back',
    disabled: 'Disabled',
  },
  de: {
    message: 'Prüfe den vorgeschlagenen Workflow, bevor du fortfährst.',
    prompt: 'Fasse diese synthetische Supportanfrage zusammen.',
    title: 'Supportticket erstellen',
    description: 'Prüfe den Entwurf. Dieses Beispiel erfasst nur eine lokale Entscheidung.',
    caption: 'Lokales SVG-Beispiel; keine Anfrage zur Bildgenerierung.',
    transcript: 'Plane eine Prüfung des Workflows.',
    source: 'Angular-Dokumentation',
    invalid: 'Beispiel einer nicht unterstützten URL',
    primary: 'Weiter',
    secondary: 'Zurück',
    disabled: 'Deaktiviert',
  },
  es: {
    message: 'Revisa el flujo propuesto antes de continuar.',
    prompt: 'Resume esta solicitud de soporte sintética.',
    title: 'Crear un ticket de soporte',
    description: 'Revisa el borrador. Este ejemplo solo registra una decisión local.',
    caption: 'Ejemplo SVG local; no se solicita generación de imágenes.',
    transcript: 'Programa una revisión del flujo.',
    source: 'Documentación de Angular',
    invalid: 'Ejemplo de URL no admitida',
    primary: 'Continuar',
    secondary: 'Volver',
    disabled: 'Desactivado',
  },
};
