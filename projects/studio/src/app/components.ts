import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzButton } from '@hugomenz/foundations';
import { catalog } from '../../../../docs/catalog';
import { componentText } from '../../../../docs/catalog-copy';
import type { DocLocale } from '../../../../docs/content';
import { Seo } from './seo';
import { siteCopy } from './site-copy';
import { routeLocale, sitePath } from './site-links';

@Component({
  selector: 'studio-component-list',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ul class="component-index">
    @for (item of results(); track item.slug) {
      <li>
        <a [routerLink]="path('components/' + item.slug)">
          <span class="index-name"
            ><strong>{{ item.name }}</strong
            ><code>{{ item.selector }}</code></span
          >
          <span class="index-description">{{ item.description }}</span>
          <span class="index-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    }
  </ul>`,
})
export class ComponentList {
  readonly locale = input.required<DocLocale>();
  readonly query = input('');
  readonly items = computed(() =>
    catalog.map((entry) => ({ ...entry, ...componentText(entry.slug, this.locale()) })),
  );
  readonly results = computed(() => {
    const query = this.query()
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
    return this.items().filter((entry) => {
      const text = `${entry.name} ${entry.selector} ${entry.package} ${entry.symbol}`;
      return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .includes(query);
    });
  });
  readonly path = (page: string) => sitePath(page, this.locale());
}

@Component({
  selector: 'studio-components',
  imports: [ComponentList, MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="page-heading">
      <h1>{{ c.components }}</h1>
      <p class="lead">{{ c.catalogueIntro }}</p>
    </header>
    <div class="catalog-filter">
      <label for="component-filter">{{ c.search }}</label>
      <div class="action-row">
        <input
          #filter
          id="component-filter"
          type="search"
          [value]="query()"
          [placeholder]="c.searchHint"
          (input)="query.set(filter.value)"
        />
        <button type="button" mzButton variant="quiet" (click)="query.set(''); filter.focus()">
          {{ c.clear }}
        </button>
      </div>
    </div>
    <studio-component-list #list [locale]="locale" [query]="query()" />
    <p class="catalog-results" role="status">
      @if (list.results().length === 0) {
        {{ c.noMatches }}
      } @else {
        {{ c.found }}: {{ list.results().length }}
      }
    </p>`,
})
export class ComponentsPage {
  readonly locale = routeLocale(inject(ActivatedRoute).snapshot.data);
  readonly c = siteCopy[this.locale];
  readonly query = signal('');
  constructor() {
    inject(Seo).localized(this.c.components, this.c.catalogueIntro, 'components', this.locale);
  }
}
