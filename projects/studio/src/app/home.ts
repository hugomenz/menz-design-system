import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzButton } from '@hugomenz/foundations';
import { Demo } from './demo';
import { ComponentList } from './components';
import { Snippet } from './snippet';
import { Seo } from './seo';
import { repository, routeLocale, sitePath } from './site-links';
import { siteCopy } from './site-copy';

@Component({
  selector: 'studio-home',
  imports: [RouterLink, MzButton, Demo, Snippet, ComponentList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="page-heading home-heading">
      <h1>{{ c.homeTitle }}</h1>
      <p class="lead">{{ c.homeIntro }}</p>
      <div class="action-row">
        <a mzButton [routerLink]="path('components')">{{ c.browse }}</a>
        <a class="text-action" [routerLink]="path('docs')">{{ c.install }}</a>
      </div>
    </header>
    <section class="home-example" id="demo" aria-labelledby="example-heading">
      <div class="section-bar">
        <h2 id="example-heading">{{ c.sampleHeading }}</h2>
        <a [routerLink]="path('playground')"
          >{{ c.openPlayground }} <span aria-hidden="true">→</span></a
        >
      </div>
      <div class="sample-layout">
        <studio-demo [locale]="locale" [compact]="true" />
        <div class="sample-code">
          <studio-snippet [code]="template" [label]="c.example" [locale]="locale" />
          <a [routerLink]="path('components/composer')"
            ><code>mz-prompt-composer</code> <span aria-hidden="true">→</span></a
          >
        </div>
      </div>
    </section>
    <section class="home-library" aria-labelledby="catalog-heading">
      <div class="section-bar">
        <h2 id="catalog-heading">{{ c.components }}</h2>
        <a [href]="repository + '/blob/main/CHANGELOG.md'">{{ c.version }} <code>0.1.0</code></a>
      </div>
      <studio-component-list [locale]="locale" />
    </section>`,
})
export class Home {
  readonly locale = routeLocale(inject(ActivatedRoute).snapshot.data);
  readonly c = siteCopy[this.locale];
  readonly repository = repository;
  readonly path = (page: string) => sitePath(page, this.locale);
  readonly template = [
    '<mz-activity',
    `  locale="${this.locale}"`,
    '  [state]="run().state"',
    '  (retried)="retry()"',
    '/>',
    '',
    '<mz-prompt-composer',
    `  locale="${this.locale}"`,
    '  [busy]="isStreaming()"',
    '  (submitted)="send($event)"',
    '  (cancelled)="stop()"',
    '/>',
  ].join('\n');

  constructor() {
    inject(Seo).localized(this.c.homeTitle, this.c.homeIntro, '', this.locale);
  }
}
