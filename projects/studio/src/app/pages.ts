import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzBadge, MzButton } from '@hugomenz/foundations';
import { Demo } from './demo';
import { Seo } from './seo';
import { articles } from './articles';

export const componentDocs = [
  {
    slug: 'chat',
    name: 'Chat message',
    symbol: '↳',
    tag: 'mz-chat-message',
    description:
      'Render user and assistant messages as plain text, with a projected area for additional content.',
    inputs: 'message: ChatMessage (required); assistantName: string',
    outputs: 'None',
    usage: '<mz-chat-message [message]="message" />',
    note: 'Text is escaped by Angular. Rich Markdown is intentionally not parsed. Validate content in your application.',
  },
  {
    slug: 'composer',
    name: 'Prompt composer',
    symbol: '⌨',
    tag: 'mz-prompt-composer',
    description:
      'A labelled composer with empty-input validation, keyboard handling, sending and cancellation.',
    inputs:
      'busy: boolean; disabled: boolean; label: string; placeholder: string; maxLength: number',
    outputs: 'submitted: string; cancelled: void',
    usage:
      '<mz-prompt-composer [busy]="busy()" (submitted)="send($event)" (cancelled)="abort()" />',
    note: 'Enter sends; Shift + Enter inserts a new line. Composition events are preserved. The consumer owns transport cancellation.',
  },
  {
    slug: 'activity',
    name: 'Response activity',
    symbol: '◌',
    tag: 'mz-activity',
    description:
      'Describe the complete run lifecycle without implying access to a model’s hidden reasoning.',
    inputs: 'state: RunState; error: string',
    outputs: 'retried: void',
    usage: '<mz-activity [state]="run().state" (retried)="retry()" />',
    note: 'Status text uses a polite live region. Do not announce every streaming token.',
  },
  {
    slug: 'tool-approval',
    name: 'Tool approval',
    symbol: '⌘',
    tag: 'mz-tool-approval',
    description: 'Put a proposed action, its payload and the human decision in one place.',
    inputs:
      'actionId: string (required); state: ApprovalState; title, description, payload, notice: string',
    outputs: 'decided: ToolDecision',
    usage:
      '<mz-tool-approval actionId="ticket-42" [state]="approval()" (decided)="review($event)" />',
    note: 'This component never executes a tool. The server must authorize, deduplicate and audit the action.',
  },
  {
    slug: 'voice',
    name: 'Voice panel',
    symbol: '≋',
    tag: 'mz-voice-panel',
    description: 'Show listening, processing, transcription and permission-denied states.',
    inputs: 'state: VoiceState; transcript: string; startLabel: string',
    outputs: 'started: void; stopped: void',
    usage:
      '<mz-voice-panel [state]="voiceState()" (started)="requestMicrophone()" (stopped)="stopCapture()" />',
    note: 'No browser permission or recording API is called by the package. Acquire permission in response to user intent, stop tracks and provide a text alternative.',
  },
  {
    slug: 'image',
    name: 'Image result',
    symbol: '▧',
    tag: 'mz-image-result',
    description: 'A stable image frame for generation, failure, retry and completed results.',
    inputs: 'state: ImageState; src: string; alt: string; caption: string',
    outputs: 'retried: void',
    usage:
      '<mz-image-result [state]="imageState()" [src]="imageUrl()" alt="A descriptive alternative" (retried)="retryImage()" />',
    note: 'Use a meaningful alt description. HTTP(S) and relative image URLs are accepted; JavaScript and data URLs are rejected.',
  },
  {
    slug: 'sources',
    name: 'Source references',
    symbol: '⌁',
    tag: 'mz-sources',
    description: 'A compact list of external references with explicit titles.',
    inputs: 'sources: readonly SourceReference[]',
    outputs: 'None',
    usage: '<mz-sources [sources]="references" />',
    note: 'Only HTTP(S) references become links. A rendered citation is not evidence that the model used or verified its source.',
  },
] as const;

@Component({
  selector: 'studio-components',
  imports: [RouterLink, MzBadge, Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="page-intro">
      <mz-badge tone="accent">&#64;hugomenz/ai-ui</mz-badge>
      <h1>Pieces that work<br />better together.</h1>
      <p>Seven standalone components. Explicit states. No provider dependency.</p>
    </section>
    <section class="component-layout">
      <nav class="component-list" aria-label="Component catalogue">
        @for (item of docs; track item.slug) {
          <a [routerLink]="'/components/' + item.slug"
            ><span aria-hidden="true">{{ item.symbol }}</span>
            <div>
              <h2>{{ item.name }}</h2>
              <code>{{ item.tag }}</code>
            </div>
            <span aria-hidden="true">↗</span></a
          >
        }
      </nav>
      <div>
        <studio-demo />
        <p class="caption">
          The showcase consumes the compiled library’s public API. Every example runs locally with a
          Mocked adapter.
        </p>
        <a class="text-link" routerLink="/getting-started">Install from the package builds</a>
      </div>
    </section>`,
})
export class ComponentsPage {
  readonly docs = componentDocs;
  constructor() {
    inject(Seo).set(
      'AI UI components for Angular',
      'Explore reusable Angular conversation, prompt, voice, image and tool approval components with explicit UI state contracts.',
      'components/',
    );
  }
}

@Component({
  selector: 'studio-component-doc',
  imports: [RouterLink, MzBadge, Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="doc-layout">
    <aside>
      <a class="text-link" routerLink="/components">All components</a>
      @for (item of docs; track item.slug) {
        <a
          [routerLink]="'/components/' + item.slug"
          [attr.aria-current]="item.slug === doc.slug ? 'page' : null"
          >{{ item.name }}</a
        >
      }
    </aside>
    <article>
      <mz-badge>Built and testable</mz-badge>
      <h1>{{ doc.name }}</h1>
      <p class="lead">{{ doc.description }}</p>
      <code class="package-name">&#64;hugomenz/ai-ui</code>
      <p><a class="text-link" routerLink="/docs/en">Storybook · English / Deutsch / Español</a></p>
      <h2>Usage</h2>
      <pre><code>{{doc.usage}}</code></pre>
      <h2>Public contract</h2>
      <p>
        All AI UI components accept <code>locale: 'en' | 'de' | 'es'</code> (default: English).
        Explicit text inputs override translated defaults.
      </p>
      <dl class="api-table">
        <dt>Selector</dt>
        <dd>
          <code>{{ doc.tag }}</code>
        </dd>
        <dt>Inputs</dt>
        <dd>{{ doc.inputs }}</dd>
        <dt>Outputs</dt>
        <dd>{{ doc.outputs }}</dd>
      </dl>
      <h2>Integration & accessibility</h2>
      <p>{{ doc.note }}</p>
      <h2>Explore the states</h2>
      <studio-demo />
    </article>
  </div>`,
})
export class ComponentDoc {
  readonly docs = componentDocs;
  readonly doc = componentDocs.find(
    (x) => x.slug === inject(ActivatedRoute).snapshot.data['slug'],
  )!;
  constructor() {
    inject(Seo).set(
      `${this.doc.name} · Angular component`,
      this.doc.description,
      `components/${this.doc.slug}/`,
    );
  }
}

@Component({
  selector: 'studio-foundations',
  imports: [MzButton, MzBadge, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="page-intro">
      <mz-badge>&#64;hugomenz/foundations</mz-badge>
      <h1>A system.<br />Not a skin.</h1>
      <p>
        Semantic tokens keep the interface coherent. Native elements keep its behavior familiar.
      </p>
    </section>
    <section class="foundation-grid">
      <div>
        <h2>Change the accent.</h2>
        <p>
          The same components, with a different set of tokens. The light/dark switch in the header
          applies to the whole site.
        </p>
        <div class="swatch-options" aria-label="Preview accent">
          @for (color of colors; track color.name) {
            <button
              [style.background]="color.value"
              [attr.aria-label]="color.name"
              [attr.aria-pressed]="accent() === color.value"
              (click)="accent.set(color.value)"
            >
              <span>{{ color.name }}</span>
            </button>
          }
        </div>
        <label class="range-label"
          >Corner radius <output>{{ radius() }} px</output
          ><input
            type="range"
            aria-label="Corner radius"
            min="0"
            max="28"
            [value]="radius()"
            (input)="radius.set(+$any($event.target).value)"
        /></label>
      </div>
      <div
        class="token-preview"
        [style.--mz-accent]="accent()"
        [style.--mz-on-accent]="'#162016'"
        [style.--mz-radius]="radius() + 'px'"
      >
        <mz-badge tone="accent">Preview</mz-badge>
        <h3>Your system, in every detail.</h3>
        <p>Readable contrast, consistent spacing and a deliberate interaction hierarchy.</p>
        <div class="button-row">
          <button mzButton (click)="feedback.set('Primary action activated')">Primary action</button
          ><button
            mzButton
            variant="secondary"
            (click)="feedback.set('Secondary action activated')"
          >
            Secondary</button
          ><button mzButton disabled>Disabled</button>
        </div>
        <p role="status">{{ feedback() }}</p>
      </div>
    </section>
    <section class="token-section">
      <h2>The token vocabulary</h2>
      <div class="token-grid">
        @for (token of tokens; track token.name) {
          <div>
            <span [style.background]="'var(' + token.name + ')'"></span
            ><code>{{ token.name }}</code>
            <p>{{ token.use }}</p>
          </div>
        }
      </div>
      <h2>Small public surface</h2>
      <dl class="api-table">
        <dt>MzButton</dt>
        <dd>
          <code>button[mzButton], a[mzButton]</code><br />variant: primary | secondary | quiet. Use
          a native button for actions and an anchor for navigation.
        </dd>
        <dt>MzBadge</dt>
        <dd>
          <code>mz-badge</code><br />tone: neutral | accent | warning. Project visible text so
          status is never color alone.
        </dd>
        <dt>tokens.css</dt>
        <dd>Semantic color, space, radius and font variables. Import once in the consuming app.</dd>
      </dl>
      <pre><code>&#64;import '&#64;hugomenz/foundations/tokens.css';

:root {{'{'}}
  --mz-radius: 12px;
  --mz-font: system-ui, sans-serif;
{{'}'}}</code></pre>
      <a class="text-link" routerLink="/getting-started">Read the installation guide</a>
    </section>`,
})
export class FoundationsPage {
  readonly accent = signal('#c1ff80');
  readonly radius = signal(16);
  readonly feedback = signal('Choose a button to inspect its interaction.');
  readonly colors = [
    { name: 'Lime', value: '#c1ff80' },
    { name: 'Lilac', value: '#c5b7ff' },
    { name: 'Ice', value: '#9de5ef' },
    { name: 'Peach', value: '#ffc4a1' },
  ];
  readonly tokens = [
    { name: '--mz-bg', use: 'Page canvas' },
    { name: '--mz-panel', use: 'Component surfaces' },
    { name: '--mz-text', use: 'Primary content' },
    { name: '--mz-muted', use: 'Secondary content' },
    { name: '--mz-accent', use: 'Primary interaction' },
    { name: '--mz-secondary', use: 'Focus and supporting accent' },
  ];
  constructor() {
    inject(Seo).set(
      'Angular design system foundations',
      'Explore semantic CSS tokens, accessible native button styling and status badges. Customize the interactive theme preview.',
      'foundations/',
    );
  }
}

@Component({
  selector: 'studio-journal',
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="page-intro">
      <p>Engineering journal</p>
      <h1>Notes from<br />the workbench.</h1>
      <p>Decisions, tradeoffs and reusable ideas from building Angular interfaces.</p>
    </section>
    <section class="journal-list">
      @for (article of articles; track article.slug) {
        <a class="journal-entry" [routerLink]="'/blog/' + article.slug"
          ><div>
            {{ article.category }}<br /><time [attr.datetime]="article.publishedAt">{{
              article.publishedAt | date: 'd MMMM y' : 'UTC'
            }}</time>
          </div>
          <div>
            <h2>{{ article.title }}</h2>
            <p>{{ article.summary }}</p>
          </div>
          <span>Read ↗</span></a
        >
      }
    </section>`,
})
export class JournalPage {
  readonly articles = articles;
  constructor() {
    inject(Seo).set(
      'Angular & Design Systems journal',
      'Engineering notes on Angular component contracts, AI interface state machines and purposeful motion by Hugo Martin.',
      'blog/',
    );
  }
}

@Component({
  selector: 'studio-article',
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="prose article">
    <a class="text-link" routerLink="/blog">All journal entries</a>
    <p class="article-meta">
      {{ article.category }} ·
      <time [attr.datetime]="article.publishedAt">{{
        article.publishedAt | date: 'd MMMM y' : 'UTC'
      }}</time>
      · Hugo Martin
    </p>
    <h1>{{ article.title }}</h1>
    <p class="lead">{{ article.summary }}</p>
    @for (section of article.sections; track section.heading) {
      <h2>{{ section.heading }}</h2>
      <p>{{ section.text }}</p>
      @if ($any(section).code) {
        <pre><code>{{$any(section).code}}</code></pre>
      }
    }
    <hr />
    <p>
      These notes describe the independent Menz UI implementation. Explore the source and
      interactive examples to evaluate the scope.
    </p>
    <a class="text-link" routerLink="/components">Explore the components</a>
  </article>`,
})
export class ArticlePage {
  readonly article = articles.find((x) => x.slug === inject(ActivatedRoute).snapshot.data['slug'])!;
  constructor() {
    inject(Seo).set(this.article.title, this.article.summary, `blog/${this.article.slug}/`);
  }
}

@Component({
  selector: 'studio-start',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="prose">
    <p>Integration guide</p>
    <h1>From source<br />to your app.</h1>
    <p class="lead">
      Two Angular packages, distributed from this repository. Version 0.1.0 is not published to npm.
    </p>
    <h2>Build the packages</h2>
    <p>
      Use Node.js 22.12 or later in the Node 22 line and an Angular 21.2 application (tested with
      21.2.26). Compatibility with other Angular major versions is not verified.
    </p>
    <pre><code>git clone https://github.com/hugomenz/menz-design-system.git
cd menz-design-system
npm ci
npm run build
npm test
npm run pack:packages</code></pre>
    <h2>Install in a consuming Angular application</h2>
    <p>
      Copy both generated tarballs into your application, then install them together. Package and
      peer dependencies remain explicit.
    </p>
    <pre><code>npm install ./hugomenz-foundations-0.1.0.tgz ./hugomenz-ai-ui-0.1.0.tgz</code></pre>
    <p>Import the tokens in your global stylesheet:</p>
    <pre><code>&#64;import '&#64;hugomenz/foundations/tokens.css';</code></pre>
    <p>
      Import standalone components in your Angular component and bind typed events to your
      application.
    </p>
    <pre><code>import {{'{'}} MzPromptComposer {{'}'}} from '&#64;hugomenz/ai-ui';

&#64;Component({{'{'}}
  imports: [MzPromptComposer],
  template: &#96;&lt;mz-prompt-composer
    [busy]="busy()"
    (submitted)="send($event)"
    (cancelled)="abort()" /&gt;&#96;
{{'}'}})</code></pre>
    <h2>Connect your own provider</h2>
    <ol>
      <li>Send the prompt to your backend. Keep credentials and authorization on the server.</li>
      <li>
        Map your transport to RunState, VoiceState or ImageState. Scope events to a run identifier.
      </li>
      <li>
        Abort transport on cancellation and ignore stale chunks. Preserve the last prompt for an
        explicit retry.
      </li>
      <li>Authorize tool actions server-side with an idempotency key and an audit trail.</li>
      <li>Test permission denial, network failure and rejection as well as the happy path.</li>
    </ol>
    <h2>What this release includes</h2>
    <p>
      Reusable UI, typed contracts, semantic tokens, deterministic demonstration adapters, behavior
      tests and a static documentation site. Speech recognition, model APIs, persistence,
      authentication and production observability belong to the consuming application.
    </p>
    <a class="text-link" routerLink="/components">Browse the public API</a>
  </article>`,
})
export class StartPage {
  constructor() {
    inject(Seo).set(
      'Get started with the Angular packages',
      'Build and install Menz UI packages from source. Learn the Angular version requirements, public API and server integration boundaries.',
      'getting-started/',
    );
  }
}

@Component({
  selector: 'studio-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="prose">
    <h1>Independent work.<br />Inspectable decisions.</h1>
    <p class="lead">
      Menz UI is a personal Angular Design Systems project by Hugo Martin, based in the Stuttgart
      region.
    </p>
    <h2>The engineering focus</h2>
    <p>
      My professional work includes developing and maintaining an Angular component library,
      component APIs, documentation, tests and developer tooling. This project is an original public
      implementation. It contains no proprietary employer code or internal documentation and is not
      affiliated with Angular or my employer.
    </p>
    <h2>Implementation status</h2>
    <p>
      The Angular packages and interactive UI are Built and testable. Showcase responses, voice and
      image behavior use a Mocked adapter. They are not customer deployments or a connected AI
      service.
    </p>
    <h2>Privacy in this demo</h2>
    <p>
      Demo prompts stay in the current browser page and disappear on reload. The application does
      not send them to a model or backend, request microphone access, set analytics cookies or save
      transcripts. External links take you to their respective services. Hosting requests may be
      processed by GitHub Pages under GitHub’s privacy statement.
    </p>
    <p>
      <a
        href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
        >GitHub general privacy statement</a
      >
    </p>
    <h2>Work together</h2>
    <p>
      For Angular, component-library and Design Systems enquiries, visit
      <a href="https://www.hugomenz.de/en/angular-development/">my professional website</a>. Scope
      and availability are agreed for each engagement.
    </p>
    <h2>License & feedback</h2>
    <p>
      Source code is offered under the MIT license. Report reproducible issues and accessibility
      problems in
      <a href="https://github.com/hugomenz/menz-design-system/issues">the GitHub repository</a>.
    </p>
  </article>`,
})
export class AboutPage {
  constructor() {
    inject(Seo).set(
      'About Hugo Martin & this project',
      'Independent Angular Design Systems work, implementation status, privacy behavior and project contact.',
      'about/',
    );
  }
}

@Component({
  selector: 'studio-not-found',
  imports: [RouterLink],
  template: `<section class="page-intro">
    <p>404</p>
    <h1>This page is<br />not in the system.</h1>
    <a class="text-link" routerLink="/components">Explore the components</a>
  </section>`,
})
export class NotFoundPage {
  constructor() {
    inject(Seo).set(
      'Page not found',
      'The requested page does not exist. Explore the Menz UI components.',
      '404.html',
    );
  }
}
