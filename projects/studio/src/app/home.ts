import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MzButton, MzBadge } from '@hugomenz/foundations';
import { Demo } from './demo';
import { Seo } from './seo';
@Component({
  selector: 'studio-home',
  imports: [RouterLink, MzButton, MzBadge, Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="hero">
      <div class="hero-copy">
        <div class="release">
          <span class="angular-symbol" aria-hidden="true">A</span>Angular components · v0.1.0
        </div>
        <h1>Interfaces for<br />what comes <span>next.</span></h1>
        <p class="hero-lead">
          A design system with an Angular heart.<br />Composable foundations and thoughtful UI for
          AI conversations, voice and human decisions.
        </p>
        <div class="hero-actions">
          <a mzButton routerLink="/docs/en">Explore the documentation</a
          ><a mzButton variant="quiet" routerLink="/getting-started">Get started</a>
        </div>
        <div class="hero-facts">
          <span>Standalone</span><span>Typed contracts</span><span>CSS tokens</span>
        </div>
      </div>
      <div class="hero-preview">
        <div class="orbit" aria-hidden="true"></div>
        <studio-demo />
        <p class="preview-caption">
          <span>Real Angular components.</span> Synthetic responses. Try every state.
        </p>
      </div>
    </section>
    <section class="manifesto">
      <p>Good AI interfaces need more than a chat bubble.</p>
      <h2>Make the waiting clear.<br />Keep the person in control.</h2>
      <div class="principles">
        <div>
          <span class="principle-icon" aria-hidden="true">◌</span>
          <h3>Every state has a place</h3>
          <p>
            Streaming, cancellation, denied permissions and recovery are part of the component
            contract.
          </p>
        </div>
        <div>
          <span class="principle-icon" aria-hidden="true">⌘</span>
          <h3>Your model. Your boundaries.</h3>
          <p>
            Bring your own backend. Presentation components emit events; your server owns
            authorization and provider access.
          </p>
        </div>
        <div>
          <span class="principle-icon" aria-hidden="true">⌑</span>
          <h3>Made for Angular teams</h3>
          <p>Signal inputs, typed outputs, OnPush rendering and a small, explicit public API.</p>
        </div>
      </div>
    </section>
    <section class="collection">
      <div class="section-heading">
        <h2>Two packages.<br />One visual language.</h2>
        <a class="text-link" routerLink="/getting-started">Read the integration guide</a>
      </div>
      <a class="package-row" routerLink="/foundations"
        ><div class="package-art foundation-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div>
          <mz-badge>Foundations</mz-badge>
          <h3>The small things,<br />done consistently.</h3>
          <p>
            Semantic colors, spacing, typography, native buttons and status badges. Change the
            theme, keep the contract.
          </p>
          <code>&#64;hugomenz/foundations</code>
        </div>
        <span class="row-link">Explore foundations ↗</span></a
      ><a class="package-row" routerLink="/components"
        ><div class="package-art ai-art" aria-hidden="true">
          <span>✳</span>
          <div class="art-lines"><i></i><i></i><i></i></div>
        </div>
        <div>
          <mz-badge tone="accent">AI interfaces</mz-badge>
          <h3>Intelligence meets<br />interaction.</h3>
          <p>
            Conversation, prompt composition, sources, tool approval, voice and image result
            components.
          </p>
          <code>&#64;hugomenz/ai-ui</code>
        </div>
        <span class="row-link">Explore AI components ↗</span></a
      >
    </section>
    <section class="engineering">
      <div>
        <mz-badge>Built and testable</mz-badge>
        <h2>Designed to be read.<br />Built to be reused.</h2>
        <p>
          This is an independent project by Hugo Martin, an Angular frontend engineer working with
          component libraries and Design Systems.
        </p>
        <p>
          Inspect the source, run the examples and use the package builds in your own Angular
          application. Provider integrations are intentionally yours to implement.
        </p>
        <a mzButton variant="secondary" href="https://github.com/hugomenz/menz-design-system"
          >Inspect the repository</a
        >
      </div>
      <pre
        aria-label="Angular usage example"
      ><code><span class="code-purple">import</span> {{ '{' }} MzPromptComposer {{ '}' }}
  <span class="code-purple">from</span> <span class="code-green">'&#64;hugomenz/ai-ui'</span>;

<span class="code-muted">// Your component template</span>
&lt;<span class="code-green">mz-prompt-composer</span>
  [busy]="isGenerating()"
  (submitted)="send($event)"
  (cancelled)="abort()"
/&gt;</code></pre>
    </section>
    <section class="journal-preview">
      <div class="section-heading">
        <h2>Notes from the workbench.</h2>
        <a class="text-link" routerLink="/blog">Read the journal</a>
      </div>
      <a class="article-row" routerLink="/blog/ai-components-are-state-machines"
        ><span>Engineering · 28 Nov 2026</span>
        <h3>An AI component is a state machine first.</h3>
        <span>Read article ↗</span></a
      ><a class="article-row" routerLink="/blog/angular-component-contracts"
        ><span>Angular · 28 Nov 2026</span>
        <h3>A useful component API leaves room for the application.</h3>
        <span>Read article ↗</span></a
      >
    </section>`,
})
export class Home {
  constructor() {
    inject(Seo).set(
      'Angular Design Systems & AI Components',
      'Independent Angular component libraries by Hugo Martin. Explore typed AI UI, design tokens, interactive examples and engineering articles.',
      '',
    );
  }
}
