export const locales = ['en', 'de', 'es'] as const;
export type DocLocale = (typeof locales)[number];
export const languageNames = { en: 'English', de: 'Deutsch', es: 'Español' };
export const docsCopy = {
  en: {
    title: 'Build AI interfaces with Angular.',
    eyebrow: 'Menz UI / Documentation',
    intro:
      'Reusable Angular components for conversations, voice, image results and human approval. Try them on this page, then explore the API and individual states in Storybook.',
    try: 'Try the demo',
    playground: 'Try the components here',
    demoNote:
      'Switch between chat, approval, voice and image. Responses and actions are simulated; no account or API key is required.',
    open: 'Open Storybook',
    changes: 'Changelog',
    language: 'Documentation language',
    install: 'Install the source packages',
    installText:
      'The packages are not published to npm. Clone the repository, build the libraries, then install both generated tarballs in an Angular 21.2 application. Node 22.12+ is required on the Node 22 line.',
    use: 'Connect your application',
    useText:
      'Import a standalone component and the foundation tokens. Set locale to en, de or es; your application owns model access, authentication and transport cancellation. Events describe user intent and do not execute external actions.',
    catalogue: 'Component explorer',
    states: 'Make every state inspectable',
    stateText:
      'Storybook includes idle, streaming, complete, cancelled, error, permission-denied and approval states where applicable. Use Controls to vary inputs, Actions to inspect emitted events and the language toolbar to change component text. No microphone or AI provider is connected.',
    boundaries: 'Integration responsibilities',
    boundaryItems: [
      'Keep credentials and authorization on the server.',
      'Validate inputs and correlate responses with the current run.',
      'Deduplicate consequential writes, bound retries and preserve an audit trail.',
      'Request permission before recording; support text input and cancellation.',
    ],
    releaseTitle: 'Version history',
    unreleased: 'Website update · 2026-11-28',
    sourceVersion: '0.1.0 source baseline',
    releaseNote:
      'Website and source history. Packages are not published to npm. All provider demos use simulated data.',
    added: 'Added',
    initial: 'Initial source implementation',
    updates: [
      'Interactive demos directly on the landing page and in documentation, with English, German and Spanish interfaces.',
      'Navigation uses the requested language from the first HTML response, before JavaScript starts.',
      'Storybook explorer for foundations and all seven AI UI components.',
      'English, German and Spanish documentation, changelogs and component labels.',
      'Language input on all AI UI components, including accessible names and status messages.',
      'GitHub verification and a combined Studio + Storybook Pages artifact.',
    ],
    baseline: [
      'Two Angular libraries with semantic tokens, native buttons and badges.',
      'Conversation, composer, activity, tool approval, voice, image and source components.',
      'Deterministic demo providers, behavior tests and a separate package consumer.',
      'Studio with component guides and an engineering journal.',
    ],
    journal: 'Engineering journal (English)',
    source: 'Source code',
    storyLanguageNote:
      'The language toolbar translates our documentation and examples. Storybook’s own editor controls remain in English.',
    components: [
      'Chat message',
      'Prompt composer',
      'Response activity',
      'Tool approval',
      'Voice panel',
      'Image result',
      'Source references',
    ],
    descriptions: [
      'Escaped text for user and assistant messages.',
      'Submit, validate and cancel a prompt.',
      'Make progress, completion and failure explicit.',
      'Review a proposed action before a server decision.',
      'Present listening, transcription and permission states.',
      'Display generation, failure, retry and a completed image.',
      'Link explicit HTTP(S) references with clear titles.',
    ],
  },
  de: {
    title: 'KI-Oberflächen mit Angular entwickeln.',
    eyebrow: 'Menz UI / Dokumentation',
    intro:
      'Wiederverwendbare Angular-Komponenten für Gespräche, Sprache, Bilder und menschliche Freigaben. Probiere sie direkt hier aus und erkunde danach API und einzelne Zustände in Storybook.',
    try: 'Demo ausprobieren',
    playground: 'Komponenten direkt ausprobieren',
    demoNote:
      'Wechsle zwischen Chat, Freigabe, Sprache und Bild. Antworten und Aktionen sind simuliert; kein Konto oder API-Schlüssel ist erforderlich.',
    open: 'Storybook öffnen',
    changes: 'Änderungsprotokoll',
    language: 'Sprache der Dokumentation',
    install: 'Quellpakete installieren',
    installText:
      'Die Pakete sind nicht auf npm veröffentlicht. Klone das Repository, baue die Bibliotheken und installiere beide erzeugten Tarballs in einer Angular-21.2-Anwendung. In der Node-22-Reihe ist mindestens 22.12 erforderlich.',
    use: 'Deine Anwendung anbinden',
    useText:
      'Importiere eine Standalone-Komponente und die Basis-Tokens. Setze locale auf en, de oder es. Deine Anwendung übernimmt Modellzugriff, Authentifizierung und Transportabbruch. Events beschreiben Nutzerabsichten und führen keine externen Aktionen aus.',
    catalogue: 'Komponenten erkunden',
    states: 'Jeden Zustand prüfbar machen',
    stateText:
      'Storybook zeigt je nach Komponente Bereitschaft, Streaming, Abschluss, Abbruch, Fehler, verweigerte Berechtigungen und Freigaben. Mit Controls änderst du Inputs, mit Actions prüfst du Events und mit der Sprachleiste die Komponententexte. Kein Mikrofon oder KI-Anbieter ist angebunden.',
    boundaries: 'Verantwortung der Anwendung',
    boundaryItems: [
      'Zugangsdaten und Autorisierung bleiben auf dem Server.',
      'Validiere Eingaben und ordne Antworten dem aktuellen Lauf zu.',
      'Verhindere doppelte Schreibvorgänge, begrenze Wiederholungen und führe eine Audit-Historie.',
      'Hole vor Aufnahmen eine Erlaubnis ein; ermögliche Texteingabe und Abbruch.',
    ],
    releaseTitle: 'Versionsverlauf',
    unreleased: 'Website-Update · 2026-11-28',
    sourceVersion: '0.1.0 Quellcode-Basis',
    releaseNote:
      'Website- und Quellcode-Historie. Pakete sind nicht auf npm veröffentlicht. Alle Anbieter-Demos nutzen simulierte Daten.',
    added: 'Hinzugefügt',
    initial: 'Erste Quellcode-Implementierung',
    updates: [
      'Interaktive Demos direkt auf der Startseite und in der Dokumentation, auf Deutsch, Englisch und Spanisch.',
      'Die Navigation nutzt bereits in der ersten HTML-Antwort die gewählte Sprache, bevor JavaScript startet.',
      'Storybook für Foundations und alle sieben KI-UI-Komponenten.',
      'Dokumentation, Änderungsprotokolle und Komponententexte auf Englisch, Deutsch und Spanisch.',
      'Sprach-Input für alle KI-UI-Komponenten, einschließlich zugänglicher Namen und Statusmeldungen.',
      'GitHub-Prüfungen und ein gemeinsames Pages-Artefakt für Studio und Storybook.',
    ],
    baseline: [
      'Zwei Angular-Bibliotheken mit semantischen Tokens, nativen Buttons und Badges.',
      'Komponenten für Gespräche, Eingabe, Aktivität, Freigaben, Sprache, Bilder und Quellen.',
      'Deterministische Demo-Anbieter, Verhaltenstests und ein separater Paket-Consumer.',
      'Studio mit Komponentenleitfäden und einem technischen Journal.',
    ],
    journal: 'Technisches Journal (Englisch)',
    source: 'Quellcode',
    storyLanguageNote:
      'Die Sprachleiste übersetzt unsere Dokumentation und Beispiele. Die Editor-Bedienelemente von Storybook bleiben englisch.',
    components: [
      'Chatnachricht',
      'Nachrichteneingabe',
      'Antwortaktivität',
      'Aktionsfreigabe',
      'Spracheingabe',
      'Bildergebnis',
      'Quellenverweise',
    ],
    descriptions: [
      'Maskierter Text für Nutzer- und Assistentennachrichten.',
      'Nachrichten prüfen, senden und abbrechen.',
      'Fortschritt, Abschluss und Fehler sichtbar machen.',
      'Eine vorgeschlagene Aktion vor der Serverentscheidung prüfen.',
      'Zuhören, Transkription und Berechtigungen darstellen.',
      'Generierung, Fehler, Wiederholung und fertige Bilder anzeigen.',
      'Explizite HTTP(S)-Quellen mit klaren Titeln verlinken.',
    ],
  },
  es: {
    title: 'Crea interfaces de IA con Angular.',
    eyebrow: 'Menz UI / Documentación',
    intro:
      'Componentes Angular reutilizables para conversaciones, voz, imágenes y aprobación humana. Pruébalos en esta página y consulta después la API y los estados individuales en Storybook.',
    try: 'Probar la demo',
    playground: 'Prueba los componentes aquí',
    demoNote:
      'Alterna entre chat, aprobación, voz e imagen. Las respuestas y acciones son simuladas; no necesitas cuenta ni clave de API.',
    open: 'Abrir Storybook',
    changes: 'Historial de cambios',
    language: 'Idioma de la documentación',
    install: 'Instalar los paquetes desde el código',
    installText:
      'Los paquetes todavía no están publicados en npm. Clona el repositorio, compila las librerías e instala los dos tarballs generados en una aplicación Angular 21.2. En la rama Node 22 se requiere al menos 22.12.',
    use: 'Conecta tu aplicación',
    useText:
      'Importa un componente standalone y los tokens base. Usa locale con en, de o es. Tu aplicación controla el acceso al modelo, la autenticación y la cancelación del transporte. Los eventos expresan la intención del usuario y no ejecutan acciones externas.',
    catalogue: 'Explorador de componentes',
    states: 'Inspecciona cada estado',
    stateText:
      'Storybook incluye reposo, streaming, finalización, cancelación, error, permisos denegados y aprobación según el componente. Usa Controls para modificar inputs, Actions para inspeccionar eventos y el selector de idioma para cambiar los textos. No se conecta ningún micrófono ni proveedor de IA.',
    boundaries: 'Responsabilidades de la aplicación',
    boundaryItems: [
      'Mantén credenciales y autorización en el servidor.',
      'Valida entradas y asocia las respuestas a la ejecución actual.',
      'Evita escrituras duplicadas, limita reintentos y conserva un historial de auditoría.',
      'Pide permiso antes de grabar; permite texto y cancelación.',
    ],
    releaseTitle: 'Historial de versiones',
    unreleased: 'Actualización web · 2026-11-28',
    sourceVersion: '0.1.0 base de código',
    releaseNote:
      'Historial de la web y del código. Los paquetes no están publicados en npm. Todas las demos de proveedores usan datos simulados.',
    added: 'Añadido',
    initial: 'Implementación inicial',
    updates: [
      'Demos interactivas dentro de la portada y la documentación, en español, alemán e inglés.',
      'La navegación llega en el idioma elegido desde el primer HTML, antes de iniciar JavaScript.',
      'Storybook para los componentes base y los siete componentes de IA.',
      'Documentación, changelogs y textos de componentes en español, alemán e inglés.',
      'Input de idioma en todos los componentes de IA, incluidos nombres accesibles y mensajes de estado.',
      'Verificaciones en GitHub y un artefacto Pages conjunto con Studio y Storybook.',
    ],
    baseline: [
      'Dos librerías Angular con tokens semánticos, botones nativos y badges.',
      'Componentes de conversación, entrada, actividad, aprobación, voz, imágenes y fuentes.',
      'Proveedores de demostración deterministas, pruebas de comportamiento y un consumidor independiente.',
      'Studio con guías de componentes y un blog técnico.',
    ],
    journal: 'Blog técnico (inglés)',
    source: 'Código fuente',
    storyLanguageNote:
      'El selector traduce nuestra documentación y los ejemplos. Los controles del editor de Storybook permanecen en inglés.',
    components: [
      'Mensaje de chat',
      'Editor de mensajes',
      'Actividad de respuesta',
      'Aprobación de acciones',
      'Panel de voz',
      'Resultado de imagen',
      'Referencias',
    ],
    descriptions: [
      'Texto escapado para mensajes del usuario y del asistente.',
      'Validar, enviar y cancelar un mensaje.',
      'Mostrar progreso, finalización y errores.',
      'Revisar una acción antes de la decisión del servidor.',
      'Representar escucha, transcripción y permisos.',
      'Mostrar generación, error, reintento e imagen terminada.',
      'Enlazar referencias HTTP(S) explícitas con títulos claros.',
    ],
  },
};
export const componentStories = [
  'chat-message--assistant',
  'prompt-composer--ready',
  'response-activity--streaming',
  'tool-approval--pending',
  'voice-panel--permission-denied',
  'image-result--complete',
  'source-references--safe-and-unsupported',
];
export const installCode =
  'git clone https://github.com/hugomenz/menz-design-system.git\ncd menz-design-system\nnpm ci\nnpm run build:packages\nnpm run pack:packages\n# In your Angular 21.2 app:\nnpm install /path/to/hugomenz-foundations-0.1.0.tgz /path/to/hugomenz-ai-ui-0.1.0.tgz';
export const usageCode =
  'import { MzPromptComposer } from \'@hugomenz/ai-ui\';\n// Add MzPromptComposer to your standalone imports.\n// Global CSS: @import \'@hugomenz/foundations/tokens.css\';\n\n<mz-prompt-composer\n  locale="es"\n  [busy]="busy()"\n  (submitted)="send($event)"\n  (cancelled)="abort()"\n/>';
