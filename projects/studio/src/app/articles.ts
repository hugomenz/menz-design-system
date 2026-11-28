export const articles = [
  {
    slug: 'ai-components-are-state-machines',
    publishedAt: '2026-11-28',
    title: 'An AI component is a state machine first.',
    category: 'Engineering',
    summary: 'Design cancellation, recovery and approval before polishing a loading indicator.',
    sections: [
      {
        heading: 'Start with what can happen',
        text: 'A response is not simply loading or finished. It may be interrupted by the person, fail after a partial result, or wait for approval. If these situations are absent from the component contract, they tend to become scattered booleans in the application. In this library, RunState makes idle, streaming, complete, cancelled and error explicit.',
      },
      {
        heading: 'Late events still happen',
        text: 'Stopping the visual indicator does not stop a network stream. The application should abort its request and reject events from earlier runs. The reduceRun helper ignores chunks after a terminal state. For a real transport, also attach a run identifier so an old response cannot contaminate a new run.',
        code: 'const controller = new AbortController();\n// Pass controller.signal to your server request.\n// On stop: controller.abort();\n// Reject chunks whose runId is no longer current.',
      },
      {
        heading: 'Approval is an application boundary',
        text: 'A button click is a request to approve an action. It is not server authorization. The tool component emits an action identifier and decision; the server must verify the current user, permissions, request integrity and whether that action has already executed. Never trust an approved status supplied by a browser.',
      },
      {
        heading: 'Make failures reproducible',
        text: 'The showcase uses deterministic mock responses and deliberately exposes failure controls. That lets someone test stop, retry, denied microphone access and rejection without paying for an API or sharing personal data. These tests establish UI behavior, not the reliability of a production model integration.',
      },
    ],
  },
  {
    slug: 'angular-component-contracts',
    publishedAt: '2026-11-28',
    title: 'A useful component API leaves room for the application.',
    category: 'Angular',
    summary: 'Typed inputs and outputs separate reusable interaction from application policy.',
    sections: [
      {
        heading: 'Give each component a narrow responsibility',
        text: 'The prompt composer owns its draft, keyboard behavior and empty-input validation. It emits trimmed text. It does not own the conversation database, provider key, model choice or billing. That makes it useful in a support tool, a writing application or an internal assistant without adding a configuration flag for every product decision.',
      },
      {
        heading: 'Expose intent through typed events',
        text: 'ToolDecision carries an action id and either approved or rejected. The application decides what that means for its transport and audit trail. Signal inputs describe the current presentation state; outputs describe an intention. Keeping these two directions explicit makes a component easier to test and reason about.',
        code: "interface ToolDecision {\n  readonly id: string;\n  readonly decision: 'approved' | 'rejected';\n}",
      },
      {
        heading: 'Keep native semantics',
        text: 'The foundation button is a directive on a real button or anchor. It adds a visual treatment while preserving native behavior. A button still needs its appropriate type, an icon-only control needs a useful accessible name, and a navigation action should remain a link. A design system should help the browser do its job.',
      },
      {
        heading: 'Document the limits alongside the example',
        text: 'The voice panel does not acquire microphone permission. The image result does not generate an image. The sources component accepts explicit HTTP(S) links and does not establish their trustworthiness. Stating these limits is part of a usable API, because consumers need to know which responsibilities remain in their application.',
      },
    ],
  },
  {
    slug: 'motion-with-a-purpose',
    publishedAt: '2026-11-28',
    title: 'Motion should explain a change, not compete with it.',
    category: 'Design systems',
    summary:
      'Build a distinctive interface with a small motion budget and a complete reduced-motion path.',
    sections: [
      {
        heading: 'Use motion for a real state',
        text: 'A voice waveform can make an active listening state legible. A permanent blinking dot on an idle mock interface cannot prove anything about connectivity. In Menz UI, activity animation is bound to the provided state. The demo labels the provider as mocked rather than implying a live connection.',
      },
      {
        heading: 'Keep the work small',
        text: 'The showcase uses CSS gradients, simple transforms and a small number of decorative shapes. It does not need a canvas renderer or a large animation package. That is a deliberate implementation choice, not proof of a universal performance score. Build budgets catch payload growth; real device measurements remain useful before a production release.',
      },
      {
        heading: 'Reduced motion is another complete presentation',
        text: 'When prefers-reduced-motion is enabled, animated waveforms and progress decoration stop. Text still communicates listening or generating, and all controls remain available. Reducing motion should not hide the information someone needs to finish their task.',
        code: '@media (prefers-reduced-motion: reduce) {\n  .wave.listening i { animation: none; }\n}',
      },
      {
        heading: 'Test the uncomfortable cases',
        text: 'Long translated labels, zoomed text, narrow screens and keyboard focus often reveal more than a hero screenshot. Inspect the complete page, then exercise one failure path. The resulting evidence is more useful than calling an interface accessible without a defined scope of testing.',
      },
    ],
  },
] as const;
