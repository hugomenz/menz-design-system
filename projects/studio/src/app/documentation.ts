import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzButton, MzBadge } from '@hugomenz/foundations';
import {
  componentStories,
  docsCopy,
  DocLocale,
  installCode,
  languageNames,
  locales,
  usageCode,
} from '../../../../docs/content';
import { Seo } from './seo';
import { Demo } from './demo';

@Component({
  selector: 'studio-documentation',
  imports: [RouterLink, MzButton, MzBadge, Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="documentation">
    <nav class="doc-languages" [attr.aria-label]="c().language">
      @for (lang of languages; track lang) {
        <a
          [routerLink]="'/' + section() + '/' + lang"
          [attr.lang]="lang"
          [attr.hreflang]="lang"
          [attr.aria-current]="lang === locale() ? 'page' : null"
          >{{ languageNames[lang] }}</a
        >
      }
    </nav>
    <header class="doc-hero">
      <p class="eyebrow">{{ c().eyebrow }}</p>
      <h1>{{ changelog() ? c().releaseTitle : c().title }}</h1>
      <p class="lead">{{ changelog() ? c().releaseNote : c().intro }}</p>
      <div class="button-row">
        @if (!changelog()) {
          <a mzButton [routerLink]="['/docs', locale()]" fragment="demo">{{ c().try }} ↓</a>
        }
        <a mzButton variant="secondary" [href]="storybook()">{{ c().open }} ↗</a
        ><a
          mzButton
          variant="secondary"
          [routerLink]="'/' + (changelog() ? 'docs' : 'changelog') + '/' + locale()"
          >{{ changelog() ? c().eyebrow : c().changes }}</a
        >
      </div>
    </header>
    @if (changelog()) {
      <section>
        <mz-badge tone="accent">{{ c().unreleased }}</mz-badge>
        <h2>{{ c().added }}</h2>
        <ul>
          @for (entry of c().updates; track entry) {
            <li>{{ entry }}</li>
          }
        </ul>
      </section>
      <section>
        <mz-badge>{{ c().sourceVersion }}</mz-badge>
        <p><time datetime="2026-11-28">2026-11-28</time></p>
        <h2>{{ c().initial }}</h2>
        <ul>
          @for (entry of c().baseline; track entry) {
            <li>{{ entry }}</li>
          }
        </ul>
      </section>
    } @else {
      <section id="demo" tabindex="-1">
        <h2>{{ c().playground }}</h2>
        <p>{{ c().demoNote }}</p>
        <div class="embedded-demo"><studio-demo [locale]="locale()" /></div>
      </section>
      <section>
        <h2>{{ c().catalogue }}</h2>
        <div class="doc-cards">
          @for (story of stories; track story; let i = $index) {
            <a [href]="storybook(story)"
              ><span class="doc-number">0{{ i + 1 }}</span>
              <h3>{{ c().components[i] }}</h3>
              <p>{{ c().descriptions[i] }}</p>
              <span aria-hidden="true">↗</span></a
            >
          }
        </div>
      </section>
      <section>
        <h2>{{ c().install }}</h2>
        <p>{{ c().installText }}</p>
        <pre><code>{{ install }}</code></pre>
      </section>
      <section>
        <h2>{{ c().use }}</h2>
        <p>{{ c().useText }}</p>
        <pre><code>{{ usage }}</code></pre>
      </section>
      <section>
        <h2>{{ c().states }}</h2>
        <p>{{ c().stateText }}</p>
        <p class="caption">{{ c().storyLanguageNote }}</p>
      </section>
      <section>
        <h2>{{ c().boundaries }}</h2>
        <ul>
          @for (item of c().boundaryItems; track item) {
            <li>{{ item }}</li>
          }
        </ul>
        <mz-badge>Built and testable</mz-badge> <mz-badge tone="warning">Mocked adapter</mz-badge>
      </section>
    }
    <nav class="doc-links">
      <a href="https://github.com/hugomenz/menz-design-system">{{ c().source }}</a><a
        routerLink="/blog"
        >{{ c().journal }}</a
      >
    </nav>
  </article>`,
  styles: [
    `
      .documentation {
        max-width: 1080px;
        margin: auto;
        padding: 48px 32px 100px;
      }
      .doc-languages {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .doc-languages a {
        padding: 10px 16px;
        border: 1px solid var(--mz-line);
        border-radius: 40px;
        color: var(--mz-muted);
      }
      .doc-languages a[aria-current='page'] {
        color: var(--mz-bg);
        background: var(--mz-accent);
        border-color: var(--mz-accent);
      }
      .doc-hero {
        padding: 48px 0 32px;
      }
      .doc-hero h1 {
        font-size: clamp(36px, 5vw, 66px);
        line-height: 1.07;
        max-width: 850px;
        margin: 12px 0 24px;
        letter-spacing: -0.045em;
      }
      .eyebrow {
        font: 12px var(--mz-mono);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--mz-secondary);
      }
      .lead {
        font-size: 19px;
        max-width: 800px;
        color: var(--mz-muted);
        line-height: 1.6;
      }
      .button-row {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 28px;
      }
      section {
        padding: 32px 0;
        border-top: 1px solid var(--mz-line);
      }
      section h2 {
        font-size: 28px;
      }
      section p,
      li {
        color: var(--mz-muted);
        line-height: 1.7;
      }
      li {
        margin-bottom: 8px;
      }
      pre {
        background: var(--mz-panel);
        border: 1px solid var(--mz-line);
        border-radius: 12px;
        padding: 24px;
        overflow-x: auto;
        font: 13px/1.7 var(--mz-mono);
      }
      .doc-cards {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
      }
      .embedded-demo {
        max-width: 780px;
        margin: 24px auto 0;
      }
      .doc-cards a {
        padding: 24px;
        background: var(--mz-panel);
        border: 1px solid var(--mz-line);
        border-radius: 16px;
        color: var(--mz-text);
        transition: border-color 0.15s;
      }
      .doc-cards a:hover {
        border-color: var(--mz-accent);
      }
      .doc-cards h3 {
        font-size: 18px;
      }
      .doc-cards p {
        font-size: 14px;
      }
      .doc-number {
        color: var(--mz-secondary);
        font: 12px var(--mz-mono);
      }
      .doc-links {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        padding-top: 32px;
      }
      .doc-links a {
        color: var(--mz-accent);
      }
      .caption {
        font-size: 13px;
      }
      a:focus-visible {
        outline: 2px solid var(--mz-accent);
        outline-offset: 5px;
      }
      @media (max-width: 700px) {
        .documentation {
          padding: 28px 20px 60px;
        }
        .doc-cards {
          grid-template-columns: 1fr;
        }
        .doc-hero {
          padding-top: 32px;
        }
        pre {
          padding: 16px;
          font-size: 12px;
        }
      }
    `,
  ],
})
export class DocumentationPage {
  private readonly route = inject(ActivatedRoute);
  private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  readonly locale = computed(() => this.data()['locale'] as DocLocale);
  readonly changelog = computed(() => this.data()['changelog'] === true);
  readonly section = computed(() => (this.changelog() ? 'changelog' : 'docs'));
  readonly c = computed(() => docsCopy[this.locale()]);
  readonly languages = locales;
  readonly languageNames = languageNames;
  readonly stories = componentStories;
  readonly install = installCode;
  readonly usage = usageCode;
  storybook(story?: string) {
    return `storybook/?path=/story/${story ? 'ai-ui-' + story : 'documentation-guide--overview'}&globals=locale:${this.locale()}`;
  }
  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set(
        this.changelog() ? this.c().releaseTitle : this.c().title,
        this.changelog() ? this.c().releaseNote : this.c().intro,
        `${this.section()}/${this.locale()}/`,
        this.locale(),
        this.section(),
      ),
    );
  }
}
