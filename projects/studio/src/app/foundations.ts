import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzBadge, MzButton } from '@hugomenz/foundations';
import { translate } from '../../../../docs/catalog';
import { componentText } from '../../../../docs/catalog-copy';
import { Seo } from './seo';
import { Snippet } from './snippet';
import { siteCopy } from './site-copy';
import { routeLocale, sitePath } from './site-links';

const colorTokens = [
  ['--mz-bg', ['Page background', 'Seitenhintergrund', 'Fondo de página']],
  ['--mz-panel', ['Component surface', 'Komponentenfläche', 'Superficie de componente']],
  ['--mz-raised', ['Secondary surface', 'Sekundäre Fläche', 'Superficie secundaria']],
  ['--mz-text', ['Primary text', 'Haupttext', 'Texto principal']],
  ['--mz-muted', ['Supporting text', 'Ergänzender Text', 'Texto secundario']],
  ['--mz-line', ['Dividers and borders', 'Trennlinien und Rahmen', 'Separadores y bordes']],
  [
    '--mz-control-line',
    ['Form and control borders', 'Rahmen für Bedienelemente', 'Bordes de campos y controles'],
  ],
  ['--mz-accent', ['Primary action', 'Primäre Aktion', 'Acción principal']],
  [
    '--mz-on-accent',
    ['Text on primary actions', 'Text auf primären Aktionen', 'Texto sobre acciones principales'],
  ],
  [
    '--mz-secondary',
    ['Focus and secondary accent', 'Fokus und Sekundärfarbe', 'Foco y acento secundario'],
  ],
  ['--mz-warning', ['Warning text', 'Warntext', 'Texto de advertencia']],
  ['--mz-danger', ['Error text', 'Fehlertext', 'Texto de error']],
] as const;

const scaleTokens = [
  ['--mz-font', ['Interface font stack', 'Schriftfamilien der Oberfläche', 'Fuentes de interfaz']],
  ['--mz-mono', ['Code font stack', 'Schriftfamilien für Code', 'Fuentes para código']],
  ['--mz-radius', ['Base corner radius', 'Basis-Eckenradius', 'Radio de esquina base']],
  [
    '--mz-space-1 / 2 / 3 / 4 / 6 / 8',
    [
      'Spacing scale · 4 to 32 px',
      'Abstandsskala · 4 bis 32 px',
      'Escala de espaciado · 4 a 32 px',
    ],
  ],
] as const;

@Component({
  selector: 'studio-foundations',
  imports: [RouterLink, MzBadge, MzButton, Snippet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="page-heading">
      <h1>{{ c.foundation }}</h1>
      <p class="lead">{{ c.tokensIntro }}</p>
      <p class="reference-id"><code>&#64;hugomenz/foundations</code></p>
    </header>
    <nav class="section-nav" [attr.aria-label]="c.sections">
      <a routerLink="." fragment="preview">{{ c.tokenPreview }}</a>
      <a routerLink="." fragment="tokens">{{ c.tokens }}</a>
      <a routerLink="." fragment="primitives">{{ c.components }}</a>
    </nav>
    <div class="reference-body">
      <section class="content-section" id="preview" tabindex="-1">
        <h2>{{ c.tokenPreview }}</h2>
        <div class="example-panel">
          <div class="example-toolbar token-controls">
            <label
              >{{ c.previewTheme }}
              <select #choice (change)="setTheme(choice.value)">
                <option value="">{{ c.theme }}</option>
                <option value="light">{{ c.light }}</option>
                <option value="dark">{{ c.dark }}</option>
              </select>
            </label>
            <label
              >{{ c.radius }} <output>{{ radius() }} px</output>
              <input
                type="range"
                #size
                min="0"
                max="24"
                step="2"
                [value]="radius()"
                (input)="radius.set(size.valueAsNumber)"
              />
            </label>
          </div>
          <div class="token-stage" [attr.data-theme]="theme()" [style.--mz-radius.px]="radius()">
            <mz-badge tone="warning">{{ c.badge }}</mz-badge>
            <button mzButton type="button" (click)="saved.set(true)">{{ c.submit }}</button>
            <span class="token-status" role="status">{{ saved() ? c.saved : '' }}</span>
          </div>
        </div>
        <studio-snippet [code]="css()" [label]="c.css" [locale]="locale" />
      </section>
      <section class="content-section" id="tokens" tabindex="-1">
        <h2>{{ c.tokens }}</h2>
        <table>
          <caption>
            {{
              c.tokenColor
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ c.token }}</th>
              <th scope="col">{{ c.tokenUsage }}</th>
            </tr>
          </thead>
          <tbody>
            @for (token of colors; track token.name) {
              <tr>
                <th scope="row">
                  <span class="swatch" [style.background]="token.color" aria-hidden="true"></span
                  ><code>{{ token.name }}</code>
                </th>
                <td>{{ token.usage }}</td>
              </tr>
            }
          </tbody>
        </table>
        <table>
          <caption>
            {{
              c.tokenScale
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ c.token }}</th>
              <th scope="col">{{ c.tokenUsage }}</th>
            </tr>
          </thead>
          <tbody>
            @for (token of scale; track token.name) {
              <tr>
                <th scope="row">
                  <code>{{ token.name }}</code>
                </th>
                <td>{{ token.usage }}</td>
              </tr>
            }
          </tbody>
        </table>
      </section>
      <section class="content-section" id="primitives" tabindex="-1">
        <h2>{{ c.components }}</h2>
        <ul class="link-list">
          @for (item of primitives; track item.path) {
            <li>
              <a [routerLink]="item.path">{{ item.name }}</a>
              <p>{{ item.description }}</p>
            </li>
          }
        </ul>
      </section>
    </div>`,
})
export class FoundationsPage {
  readonly locale = routeLocale(inject(ActivatedRoute).snapshot.data);
  readonly c = siteCopy[this.locale];
  readonly colors = colorTokens.map(([name, usage]) => ({
    name,
    usage: translate(usage, this.locale),
    color: `var(${name})`,
  }));
  readonly scale = scaleTokens.map(([name, usage]) => ({
    name,
    usage: translate(usage, this.locale),
  }));
  readonly primitives = (['button', 'badge'] as const).map((slug) => ({
    path: sitePath('components/' + slug, this.locale),
    ...componentText(slug, this.locale),
  }));
  readonly radius = signal(16);
  readonly theme = signal<'light' | 'dark' | null>(null);
  readonly saved = signal(false);
  readonly css = computed(() =>
    [
      "@import '@hugomenz/foundations/tokens.css';",
      '',
      (this.theme() ? `[data-theme="${this.theme()}"]` : ':root') + ' {',
      `  --mz-radius: ${this.radius()}px;`,
      '}',
    ].join('\n'),
  );
  constructor() {
    inject(Seo).localized(this.c.foundation, this.c.tokensIntro, 'foundations', this.locale);
  }
  setTheme(value: string) {
    this.theme.set(value === 'light' || value === 'dark' ? value : null);
  }
}
