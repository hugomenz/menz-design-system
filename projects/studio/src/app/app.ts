import { DOCUMENT, Location } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { aiSlugs, componentName } from '../../../../docs/component-names';
import { languageNames, locales, type DocLocale } from '../../../../docs/content';
import { repository, sitePath, storyLink } from './site-links';
import { siteCopy } from './site-copy';

type Theme = 'system' | 'light' | 'dark';

function routeContext(url: string): { locale: DocLocale; page: string; translated: boolean } {
  const segments = url.split(/[?#]/, 1)[0].split('/').filter(Boolean);
  if (segments[0] === 'docs' || segments[0] === 'changelog') {
    const locale = locales.find((lang) => lang === segments[1]) ?? 'en';
    return { locale, page: segments[0], translated: true };
  }
  const locale = locales.find((lang) => lang === segments[0]) ?? 'en';
  const page = (locale === 'en' ? segments : segments.slice(1)).join('/');
  return {
    locale,
    page,
    translated: page === '' || /^(?:foundations|components|playground)(?:\/|$)/.test(page),
  };
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly routeChanges = this.router.events.pipe(
    filter((event) => event instanceof NavigationEnd),
    map((event) => event.urlAfterRedirects),
  );
  private readonly current = toSignal(this.routeChanges, {
    initialValue: this.location.path() || this.router.url,
  });

  readonly fragment = computed(() => this.router.parseUrl(this.current()).fragment ?? undefined);
  readonly context = computed(() => routeContext(this.current()));
  readonly c = computed(() => siteCopy[this.context().locale]);
  readonly theme = signal<Theme>('system');
  readonly languages = locales;
  readonly languageNames = languageNames;
  readonly repository = repository;
  readonly sitePath = sitePath;
  readonly componentName = componentName;
  readonly storyLink = storyLink;
  readonly skipHref = computed(() =>
    this.location.prepareExternalUrl(this.current().split('#')[0] + '#main'),
  );
  readonly isComponentPage = computed(() => this.context().page.startsWith('components/'));
  readonly sections = computed(() => [
    { page: 'foundations', name: this.c().foundation },
    { page: 'components', name: this.c().components },
    { page: 'docs', name: this.c().docs },
    { page: 'playground', name: this.c().playground },
    { page: 'changelog', name: this.c().changelog },
  ]);
  readonly componentNav = computed(() =>
    aiSlugs.map((slug) => ({
      page: 'components/' + slug,
      name: componentName(slug, this.context().locale),
    })),
  );

  constructor() {
    let previous = this.current().split(/[?#]/, 1)[0];
    this.routeChanges.pipe(takeUntilDestroyed()).subscribe((url) => {
      const current = url.split(/[?#]/, 1)[0];
      if (previous !== current && !url.includes('#')) {
        afterNextRender({ write: () => this.focusMain() }, { injector: this.injector });
      }
      previous = current;
    });
    afterNextRender(() => {
      const current = this.doc.documentElement.dataset['theme'];
      this.theme.set(current === 'dark' || current === 'light' ? current : 'system');
    });
  }

  changeTheme(value: string) {
    if (value !== 'light' && value !== 'dark' && value !== 'system') return;
    this.theme.set(value);
    if (value === 'system') delete this.doc.documentElement.dataset['theme'];
    else this.doc.documentElement.dataset['theme'] = value;
    try {
      this.doc.defaultView?.localStorage.setItem('menz-ui.theme', value);
    } catch {
      // The current tab still uses the selected theme when storage is unavailable.
    }
  }

  focusMain() {
    this.doc.getElementById('main')?.focus({ preventScroll: true });
  }
}
