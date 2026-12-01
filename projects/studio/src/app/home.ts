import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DocLocale, languageNames, locales } from '../../../../docs/content';
import { homeCopy } from './home-copy';
import { MzButton, MzBadge } from '@hugomenz/foundations';
import { Demo } from './demo';
import { Seo } from './seo';
@Component({
  selector: 'studio-home',
  imports: [RouterLink, MzButton, MzBadge, Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<nav class="home-languages" [attr.aria-label]="c().language">
      @for (lang of languages; track lang) {
        <a
          [routerLink]="homePath(lang)"
          [attr.lang]="lang"
          [attr.hreflang]="lang"
          [attr.aria-current]="lang === locale() ? 'page' : null"
          >{{ languageNames[lang] }}</a
        >
      }
    </nav>
    <section class="hero">
      <div class="hero-copy">
        <div class="release">
          <span class="angular-symbol" aria-hidden="true">A</span>{{ c().release }}
        </div>
        <h1>
          {{ c().title }}<br /><span>{{ c().titleEnd }}</span>
        </h1>
        <p class="hero-lead">
          {{ c().lead }}
        </p>
        <div class="hero-actions">
          <a mzButton [routerLink]="homePath(locale())" fragment="demo">{{ c().try }} ↓</a
          ><a mzButton variant="quiet" [routerLink]="['/docs', locale()]">{{ c().docs }}</a>
        </div>
        <div class="hero-facts">
          @for (fact of c().facts; track fact) {
            <span>{{ fact }}</span>
          }
        </div>
      </div>
      <div class="hero-preview" id="demo" tabindex="-1">
        <div class="orbit" aria-hidden="true"></div>
        <h2 class="demo-heading">{{ c().demo }} <span aria-hidden="true">↘</span></h2>
        <studio-demo [locale]="locale()" />
        <p class="preview-caption">
          {{ c().caption }}
        </p>
      </div>
    </section>
    <section class="manifesto">
      <p>{{ c().intro }}</p>
      <h2>{{ c().heading }}</h2>
      <div class="principles">
        <div>
          <span class="principle-icon" aria-hidden="true">◌</span>
          <h3>{{ c().principles[0][0] }}</h3>
          <p>
            {{ c().principles[0][1] }}
          </p>
        </div>
        <div>
          <span class="principle-icon" aria-hidden="true">⌘</span>
          <h3>{{ c().principles[1][0] }}</h3>
          <p>
            {{ c().principles[1][1] }}
          </p>
        </div>
        <div>
          <span class="principle-icon" aria-hidden="true">⌑</span>
          <h3>{{ c().principles[2][0] }}</h3>
          <p>{{ c().principles[2][1] }}</p>
        </div>
      </div>
    </section>
    <section class="collection">
      <div class="section-heading">
        <h2>{{ c().collection }}</h2>
        <a class="text-link" [routerLink]="['/docs', locale()]">{{ c().guide }}</a>
      </div>
      <a class="package-row" routerLink="/foundations"
        ><div class="package-art foundation-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <div>
          <mz-badge>Foundations</mz-badge>
          <h3>{{ c().foundations }}</h3>
          <p>
            {{ c().foundationText }}
          </p>
          <code>&#64;hugomenz/foundations</code>
        </div>
        <span class="row-link">{{ c().foundationLink }} ↗</span></a
      ><a class="package-row" [routerLink]="['/docs', locale()]"
        ><div class="package-art ai-art" aria-hidden="true">
          <span>✳</span>
          <div class="art-lines"><i></i><i></i><i></i></div>
        </div>
        <div>
          <mz-badge tone="accent">AI UI</mz-badge>
          <h3>{{ c().ai }}</h3>
          <p>
            {{ c().aiText }}
          </p>
          <code>&#64;hugomenz/ai-ui</code>
        </div>
        <span class="row-link">{{ c().aiLink }} ↗</span></a
      >
      <a class="experiment-row" href="https://hugomenz.github.io/menz-elemental-motion/">
        <div>
          <span class="experiment-kind">Built and testable · {{ c().experimentKind }}</span>
          <h3>Elemental Motion</h3>
          <p>{{ c().experimentText }}</p>
        </div>
        <span>{{ c().experimentLink }} ↗</span>
      </a>
    </section>
    <section class="engineering">
      <div>
        <mz-badge>Built and testable</mz-badge>
        <h2>{{ c().engineering }}</h2>
        <p>
          {{ c().bio }}
        </p>
        <p>
          {{ c().reuse }}
        </p>
        <a mzButton variant="secondary" href="https://github.com/hugomenz/menz-design-system">{{
          c().source
        }}</a>
      </div>
      <pre
        [attr.aria-label]="c().example"
      ><code><span class="code-purple">import</span> {{ '{' }} MzPromptComposer {{ '}' }}
  <span class="code-purple">from</span> <span class="code-green">'&#64;hugomenz/ai-ui'</span>;

&lt;<span class="code-green">mz-prompt-composer</span>
  locale="{{ locale() }}"
  [busy]="isGenerating()"
  (submitted)="send($event)"
  (cancelled)="abort()"
/&gt;</code></pre>
    </section>
    <section class="journal-preview">
      <div class="section-heading">
        <h2>{{ c().journal }}</h2>
        <a class="text-link" routerLink="/blog">{{ c().journalLink }}</a>
      </div>
      <a class="article-row" routerLink="/blog/ai-components-are-state-machines"
        ><span>Engineering · 28 Nov 2026</span>
        <h3 lang="en">An AI component is a state machine first.</h3>
        <span>{{ c().read }} ↗</span></a
      ><a class="article-row" routerLink="/blog/angular-component-contracts"
        ><span>Angular · 28 Nov 2026</span>
        <h3 lang="en">A useful component API leaves room for the application.</h3>
        <span>{{ c().read }} ↗</span></a
      >
    </section>`,
})
export class Home {
  private readonly route = inject(ActivatedRoute);
  private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  readonly locale = computed(() => (this.data()['locale'] ?? 'en') as DocLocale);
  readonly c = computed(() => homeCopy[this.locale()]);
  readonly languages = locales;
  readonly languageNames = languageNames;
  homePath(locale: DocLocale) {
    return locale === 'en' ? '/' : '/' + locale;
  }
  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set(
        this.c().seo,
        this.c().description,
        this.locale() === 'en' ? '' : this.locale() + '/',
        this.locale(),
        'home',
      ),
    );
  }
}
