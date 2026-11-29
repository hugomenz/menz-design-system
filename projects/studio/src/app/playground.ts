import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Demo, demoModes } from './demo';
import { Seo } from './seo';
import { siteCopy } from './site-copy';
import { routeLocale } from './site-links';

@Component({
  selector: 'studio-playground',
  imports: [Demo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="page-heading">
      <h1>{{ c.playground }}</h1>
      <p class="lead">{{ c.playgroundIntro }}</p>
    </header>
    <div class="playground-body">
      <p class="notice">{{ c.simulation }}</p>
      <studio-demo [locale]="locale" [initialMode]="initialMode" />
    </div>`,
})
export class PlaygroundPage {
  private readonly route = inject(ActivatedRoute).snapshot;
  readonly locale = routeLocale(this.route.data);
  readonly c = siteCopy[this.locale];
  readonly initialMode =
    demoModes.find((v) => v === this.route.queryParamMap.get('scenario')) ?? 'chat';
  constructor() {
    inject(Seo).localized(this.c.playground, this.c.playgroundIntro, 'playground', this.locale);
  }
}
