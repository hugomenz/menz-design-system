import { DOCUMENT, Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

const navigationCopy = {
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    demo: 'Demo',
    docs: 'Documentation',
    changes: 'Changelog',
    journal: 'Journal (EN)',
    dark: 'Switch to dark theme',
    light: 'Switch to light theme',
    byline: 'Independent Angular components by Hugo Martin.',
    sources: 'Source & issues',
    work: 'Work with Hugo',
    about: 'About & privacy',
  },
  de: {
    skip: 'Zum Inhalt',
    navigation: 'Hauptnavigation',
    demo: 'Demo',
    docs: 'Dokumentation',
    changes: 'Änderungsprotokoll',
    journal: 'Journal (EN)',
    dark: 'Dunkles Design wählen',
    light: 'Helles Design wählen',
    byline: 'Unabhängige Angular-Komponenten von Hugo Martin.',
    sources: 'Quellcode & Issues',
    work: 'Mit Hugo arbeiten',
    about: 'Über uns & Datenschutz',
  },
  es: {
    skip: 'Saltar al contenido',
    navigation: 'Navegación principal',
    demo: 'Demo',
    docs: 'Documentación',
    changes: 'Historial de cambios',
    journal: 'Blog (EN)',
    dark: 'Cambiar al tema oscuro',
    light: 'Cambiar al tema claro',
    byline: 'Componentes Angular independientes de Hugo Martin.',
    sources: 'Código e incidencias',
    work: 'Trabajar con Hugo',
    about: 'Acerca de y privacidad',
  },
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<a class="skip" [href]="skipHref">{{ navCopy().skip }}</a>
    <header class="site-header">
      <a class="brand" [routerLink]="homePath()" aria-label="Menz UI home"
        ><span class="mark" aria-hidden="true">m<span>:</span></span
        ><span>Menz UI<small>Angular design engineering</small></span></a
      >
      <nav [attr.aria-label]="navCopy().navigation">
        <a [routerLink]="homePath()" fragment="demo">{{ navCopy().demo }}</a>
        <a [routerLink]="['/docs', locale()]" routerLinkActive="active">{{ navCopy().docs }}</a><a
          [routerLink]="['/changelog', locale()]"
          routerLinkActive="active"
          >{{ navCopy().changes }}</a
        ><a routerLink="/blog" routerLinkActive="active">{{ navCopy().journal }}</a>
      </nav>
      <button
        class="theme-button"
        type="button"
        [attr.aria-label]="light() ? navCopy().dark : navCopy().light"
        (click)="toggleTheme()"
      >
        {{ light() ? '◐' : '◑' }}</button><a
        class="source-link"
        href="https://github.com/hugomenz/menz-design-system"
        >GitHub <span aria-hidden="true">↗</span></a
      >
    </header>
    <main id="main" tabindex="-1"><router-outlet /></main>
    <footer class="site-footer">
      <div>
        <a class="brand" [routerLink]="homePath()"
          ><span class="mark" aria-hidden="true">m<span>:</span></span
          >Menz UI</a
        >
        <p>{{ navCopy().byline }}</p>
        <p>Built and testable · Demo providers: Mocked adapter</p>
      </div>
      <nav aria-label="Footer">
        <a [routerLink]="['/docs', locale()]">{{ navCopy().docs }} · EN / DE / ES</a
        ><a
          [href]="'storybook/?path=/story/documentation-guide--overview&globals=locale:' + locale()"
          >Storybook</a
        ><a href="https://github.com/hugomenz/menz-design-system">{{ navCopy().sources }}</a
        ><a href="https://www.hugomenz.de/">{{ navCopy().work }}</a
        ><a routerLink="/about">{{ navCopy().about }}</a>
      </nav>
      <p class="footer-note">
        Make the complex feel considered.<br />Stuttgart, Germany · MIT licensed
      </p>
    </footer>`,
  styleUrl: './app.css',
})
export class App {
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly currentRoute = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.location.path() || this.router.url },
  );
  readonly locale = computed(
    () =>
      (this.currentRoute().match(/^\/(?:docs|changelog)\/(en|de|es)(?:[/?#]|$)/)?.[1] ??
        this.currentRoute().match(/^\/(de|es)(?:[/?#]|$)/)?.[1] ??
        'en') as keyof typeof navigationCopy,
  );
  readonly homePath = computed(() => (this.locale() === 'en' ? '/' : '/' + this.locale()));
  readonly navCopy = computed(() => navigationCopy[this.locale()]);
  get skipHref(): string {
    return this.location.prepareExternalUrl(this.router.url.split('#')[0] + '#main');
  }
  private readonly doc = inject(DOCUMENT);
  readonly light = signal(false);
  toggleTheme() {
    this.light.update((v) => !v);
    this.doc.documentElement.setAttribute('data-theme', this.light() ? 'light' : 'dark');
  }
}
