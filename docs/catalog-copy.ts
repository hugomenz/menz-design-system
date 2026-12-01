import type { ComponentSlug } from './catalog';
import { componentName } from './component-names';
import type { DocLocale } from './content';

type Localized = readonly [en: string, de: string, es: string];

const descriptions: Record<ComponentSlug, Localized> = {
  chat: [
    'Render user and assistant messages as plain text.',
    'Zeige Nutzer- und Assistentennachrichten als Klartext.',
    'Muestra mensajes del usuario y del asistente como texto plano.',
  ],
  composer: [
    'Validate, submit and cancel a prompt.',
    'Prüfe, sende und brich Nachrichten ab.',
    'Valida y envía mensajes y permite cancelar la respuesta.',
  ],
  activity: [
    'Show progress, completion, cancellation and errors.',
    'Zeige Fortschritt, Abschluss, Abbruch und Fehler.',
    'Muestra progreso, finalización, cancelación y errores.',
  ],
  'tool-approval': [
    'Review a proposed action and record a decision.',
    'Prüfe eine vorgeschlagene Aktion und erfasse eine Entscheidung.',
    'Revisa una acción propuesta y registra la decisión.',
  ],
  voice: [
    'Show listening, transcription and permission states.',
    'Zeige Zuhören, Transkription und Berechtigungen.',
    'Muestra el estado de escucha, transcripción y permisos.',
  ],
  image: [
    'Show image generation, completion and failure with retry.',
    'Zeige Bildgenerierung, Abschluss und Fehler mit erneutem Versuch.',
    'Muestra generación, resultado y errores con reintento.',
  ],
  sources: [
    'List named HTTP(S) references.',
    'Liste benannte HTTP(S)-Quellen auf.',
    'Lista referencias HTTP(S) con títulos claros.',
  ],
  button: [
    'Style a native button or link.',
    'Gestalte native Buttons und Links.',
    'Aplica estilos a un botón o enlace nativo.',
  ],
  badge: [
    'Label a status with text and tone.',
    'Kennzeichne einen Status mit Text und Ton.',
    'Identifica un estado con texto y tono.',
  ],
};
export function componentText(slug: ComponentSlug, locale: DocLocale) {
  return {
    name: componentName(slug, locale),
    description: descriptions[slug][locale === 'en' ? 0 : locale === 'de' ? 1 : 2],
  };
}

export const usageNotes: Record<ComponentSlug, { usage: Localized; accessibility: Localized }> = {
  chat: {
    usage: [
      'Pass a stable ID and the speaker role. Text is escaped. Project links or actions after the message when needed.',
      'Übergib eine stabile ID und die Rolle des Absenders. Text wird maskiert. Ergänze Links oder Aktionen per Content Projection.',
      'Pasa un ID estable y el rol de quien escribe. El texto se escapa. Proyecta enlaces o acciones después del mensaje si hacen falta.',
    ],
    accessibility: [
      'Keep the speaker label visible. Announce response progress through a separate status region so a screen reader does not read each streaming chunk.',
      'Lasse die Absenderbezeichnung sichtbar. Melde Fortschritt über einen eigenen Statusbereich, damit Screenreader nicht jedes Textfragment vorlesen.',
      'Mantén visible quién escribe. Anuncia el progreso en una región de estado aparte para evitar que el lector lea cada fragmento del streaming.',
    ],
  },
  composer: {
    usage: [
      'Bind busy to the active run. The component trims the draft and emits submitted. Cancelled requests cancellation from your transport.',
      'Binde busy an den aktiven Lauf. Die Komponente kürzt Leerzeichen und löst submitted aus. Bei cancelled brichst du den Transport ab.',
      'Vincula busy con la ejecución activa. El componente elimina espacios de los extremos y emite submitted. Usa cancelled para detener el transporte.',
    ],
    accessibility: [
      'Keep a visible label. Enter sends, Shift+Enter adds a line and IME composition is respected. When the transport fails, retain the submitted prompt and expose a retry.',
      'Verwende eine sichtbare Beschriftung. Enter sendet, Umschalt+Enter erzeugt einen Zeilenumbruch und IME-Eingaben bleiben erhalten. Bewahre die Nachricht bei einem Transportfehler für den nächsten Versuch auf.',
      'Usa una etiqueta visible. Intro envía, Mayús+Intro añade una línea y se respeta la composición IME. Conserva el mensaje enviado y ofrece reintentar si falla el transporte.',
    ],
  },
  activity: {
    usage: [
      'Map provider events to RunState. On error, pass a specific recovery message and handle retried in the application.',
      'Ordne Provider-Ereignisse RunState zu. Übergib bei Fehlern einen konkreten Hinweis und behandle retried in der Anwendung.',
      'Asocia los eventos del proveedor con RunState. Si hay un error, pasa un mensaje con instrucciones y gestiona retried en la aplicación.',
    ],
    accessibility: [
      'A polite status region announces lifecycle changes. Describe the problem and next step in text. Keep the retry control near the error.',
      'Eine höfliche Live-Region meldet Zustandswechsel. Beschreibe das Problem und den nächsten Schritt im Text. Platziere den erneuten Versuch beim Fehler.',
      'Una región de estado anuncia los cambios de fase. Explica el problema y el siguiente paso por escrito. Mantén el botón de reintento junto al error.',
    ],
  },
  'tool-approval': {
    usage: [
      'Show the proposed change before asking for a decision. Treat decided as user intent. Authorize, deduplicate and audit consequential writes on the server.',
      'Zeige die geplante Änderung vor der Entscheidung. decided erfasst die Auswahl. Autorisiere und protokolliere Schreibvorgänge auf dem Server und verhindere Duplikate.',
      'Muestra el cambio propuesto antes de pedir una decisión. decided recoge la elección. Autoriza y audita las escrituras en el servidor y evita duplicados.',
    ],
    accessibility: [
      'Explain the consequence in plain text alongside the payload. Keep Approve and Reject keyboard-operable. When a decision removes the controls, place focus on the outcome or next action.',
      'Erkläre neben den Daten die Konsequenz in Klartext. Freigeben und Ablehnen müssen per Tastatur erreichbar sein. Setze den Fokus nach der Entscheidung auf das Ergebnis oder die nächste Aktion.',
      'Explica la consecuencia con lenguaje claro junto a los datos. Permite aprobar y rechazar con el teclado. Cuando la decisión quite esos controles, lleva el foco al resultado o a la siguiente acción.',
    ],
  },
  voice: {
    usage: [
      'Connect started to a user-initiated permission request, and stopped to track cleanup. Use denied when access is refused. The preview simulates every state locally.',
      'Verknüpfe started mit einer Berechtigungsanfrage nach Nutzeraktion und stopped mit dem Beenden der Audio-Tracks. Nutze denied bei verweigertem Zugriff. Die Vorschau läuft lokal.',
      'Asocia started con una solicitud de permiso iniciada por la persona y stopped con el cierre de las pistas. Usa denied al rechazar el acceso. La vista previa simula los estados en local.',
    ],
    accessibility: [
      'Show permission and processing states in text and provide a text-input alternative next to the voice control. Render the transcript where it can be reviewed before submission.',
      'Zeige Berechtigungs- und Verarbeitungszustände als Text. Biete neben der Sprachsteuerung ein Textfeld an. Zeige das Transkript vor dem Absenden zur Prüfung.',
      'Muestra por escrito los permisos y estados de procesamiento y ofrece una entrada de texto junto al control de voz. Permite revisar la transcripción antes de enviarla.',
    ],
  },
  image: {
    usage: [
      'Supply a relative asset or an explicit HTTP(S) URL. Generation and loading failures can both offer retry. Use caption for context.',
      'Übergib eine relative Datei oder eine explizite HTTP(S)-URL. Bei Generierungs- und Ladefehlern ist ein neuer Versuch möglich. Verwende caption für Kontext.',
      'Pasa una ruta relativa o una URL HTTP(S) explícita. Ofrece reintentar si falla la generación o la carga. Usa caption para dar contexto.',
    ],
    accessibility: [
      'Describe the information in the image with alt text. Reserve space while it loads and provide a text status and a keyboard-operable retry on failure.',
      'Beschreibe den Bildinhalt im Alternativtext. Reserviere Platz beim Laden und biete einen Textstatus sowie einen per Tastatur erreichbaren erneuten Versuch.',
      'Describe la información de la imagen con texto alternativo. Reserva el espacio durante la carga y ofrece un estado escrito y un reintento accesible con teclado.',
    ],
  },
  sources: {
    usage: [
      'Pass source titles and URLs explicitly. HTTP(S) entries become links; unsupported URLs remain plain text. An empty collection renders no content.',
      'Übergib Quellentitel und URLs explizit. HTTP(S)-Einträge werden verlinkt, andere bleiben Klartext. Eine leere Liste zeigt keinen Inhalt.',
      'Pasa títulos y URLs de forma explícita. Las entradas HTTP(S) se enlazan y las demás quedan como texto. La colección vacía no muestra contenido.',
    ],
    accessibility: [
      'Use titles that identify the destination. Valid links open in a new tab. Tell users when linked references open another tab.',
      'Verwende Titel, die das Ziel benennen. Gültige Links öffnen einen neuen Tab. Weise darauf hin, wenn verlinkte Quellen einen neuen Tab öffnen.',
      'Usa títulos que identifiquen el destino. Los enlaces válidos abren otra pestaña. Avisa de ese comportamiento en el contexto de las referencias.',
    ],
  },
  button: {
    usage: [
      'Use button[mzButton] for actions and a[mzButton] with href for navigation. The native element supplies form, focus and event behavior.',
      'Verwende button[mzButton] für Aktionen und a[mzButton] mit href für Navigation. Das native Element liefert Formular-, Fokus- und Ereignisverhalten.',
      'Usa button[mzButton] para acciones y a[mzButton] con href para navegar. El elemento nativo gestiona el formulario, el foco y los eventos.',
    ],
    accessibility: [
      'Name the action with visible text. Use type="button" for actions that should leave a form untouched and a native disabled button when the action is unavailable.',
      'Benutze sichtbaren Text für den Aktionsnamen. Nutze type="button" für Aktionen außerhalb des Formularversands und das native disabled bei nicht verfügbaren Aktionen.',
      'Usa texto visible para nombrar la acción. Usa type="button" para acciones que no envían un formulario y disabled cuando la acción no está disponible.',
    ],
  },
  badge: {
    usage: [
      'Project a short status label. Choose neutral, accent or warning to reinforce the label.',
      'Projiziere eine kurze Statusbezeichnung. Wähle neutral, accent oder warning zur Unterstützung des Texts.',
      'Proyecta una etiqueta de estado breve. Elige neutral, accent o warning para reforzarla.',
    ],
    accessibility: [
      'Write the status explicitly. The badge has no interaction or live region. Announce important changes using a separate status region.',
      'Schreibe den Status aus. Das Badge bietet weder Interaktion noch eine Live-Region. Melde wichtige Änderungen in einem eigenen Statusbereich.',
      'Escribe el estado de forma explícita. El indicador no añade interacción ni región viva. Anuncia cambios importantes desde una región de estado aparte.',
    ],
  },
};
