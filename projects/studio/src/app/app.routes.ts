import { Routes } from '@angular/router';
import { componentSlugs } from '../../../../docs/component-names';
import { locales } from '../../../../docs/content';
import { articles } from './articles';
import { sitePath } from './site-links';

const loadHome = () => import('./home').then((m) => m.Home);
const loadComponents = () => import('./components').then((m) => m.ComponentsPage);
const loadReference = () => import('./component-doc').then((m) => m.ComponentDoc);
const loadFoundations = () => import('./foundations').then((m) => m.FoundationsPage);
const loadPlayground = () => import('./playground').then((m) => m.PlaygroundPage);
const loadDocumentation = () => import('./documentation').then((m) => m.DocumentationPage);

export const routes: Routes = [
  { path: 'docs', pathMatch: 'full', redirectTo: 'docs/en' },
  { path: 'changelog', pathMatch: 'full', redirectTo: 'changelog/en' },
  { path: 'getting-started', pathMatch: 'full', redirectTo: 'docs/en' },
  ...locales.flatMap((locale) => {
    const page = (key: string) => ({
      path: sitePath(key, locale).slice(1),
      data: { locale, page: key },
    });
    return [
      { ...page(''), pathMatch: 'full' as const, loadComponent: loadHome },
      { ...page('docs'), loadComponent: loadDocumentation },
      { ...page('changelog'), loadComponent: loadDocumentation },
      { ...page('playground'), loadComponent: loadPlayground },
      { ...page('foundations'), loadComponent: loadFoundations },
      { ...page('components'), loadComponent: loadComponents },
      ...componentSlugs.map((slug) => ({
        ...page('components/' + slug),
        data: { locale, page: 'components/' + slug, slug },
        loadComponent: loadReference,
      })),
    ];
  }),
  { path: 'blog', loadComponent: () => import('./pages').then((m) => m.JournalPage) },
  ...articles.map(({ slug }) => ({
    path: `blog/${slug}`,
    data: { slug },
    loadComponent: () => import('./pages').then((m) => m.ArticlePage),
  })),
  { path: 'about', loadComponent: () => import('./pages').then((m) => m.AboutPage) },
  { path: '**', loadComponent: () => import('./pages').then((m) => m.NotFoundPage) },
];
