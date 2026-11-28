import { DOCUMENT, Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<a class="skip" [href]="skipHref">Skip to content</a>
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Menz UI home"
        ><span class="mark" aria-hidden="true">m<span>:</span></span
        ><span>Menz UI<small>Angular design engineering</small></span></a
      >
      <nav aria-label="Main navigation">
        <a routerLink="/components" routerLinkActive="active">Components</a
        ><a routerLink="/foundations" routerLinkActive="active">Foundations</a
        ><a routerLink="/blog" routerLinkActive="active">Journal</a>
      </nav>
      <button
        class="theme-button"
        type="button"
        [attr.aria-label]="light() ? 'Switch to dark theme' : 'Switch to light theme'"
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
        <a class="brand" routerLink="/"
          ><span class="mark" aria-hidden="true">m<span>:</span></span
          >Menz UI</a
        >
        <p>Independent Angular components by Hugo Martin.</p>
        <p>Built and testable · Demo providers: Mocked adapter</p>
      </div>
      <nav aria-label="Footer">
        <a routerLink="/getting-started">Get started</a
        ><a href="https://github.com/hugomenz/menz-design-system">Source & issues</a
        ><a href="https://www.hugomenz.de/en/angular-development/">Work with Hugo</a
        ><a routerLink="/about">About & privacy</a>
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
