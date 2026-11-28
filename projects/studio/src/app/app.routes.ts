import { Routes } from '@angular/router';
import { articles } from './articles';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home').then((m) => m.Home) },
  { path: 'components', loadComponent: () => import('./pages').then((m) => m.ComponentsPage) },
  ...['chat', 'composer', 'activity', 'tool-approval', 'voice', 'image', 'sources'].map((slug) => ({
    path: `components/${slug}`,
    data: { slug },
    loadComponent: () => import('./pages').then((m) => m.ComponentDoc),
  })),
  { path: 'foundations', loadComponent: () => import('./pages').then((m) => m.FoundationsPage) },
  { path: 'blog', loadComponent: () => import('./pages').then((m) => m.JournalPage) },
  ...articles.map(({ slug }) => ({
    path: `blog/${slug}`,
    data: { slug },
    loadComponent: () => import('./pages').then((m) => m.ArticlePage),
  })),
  { path: 'getting-started', loadComponent: () => import('./pages').then((m) => m.StartPage) },
  { path: 'about', loadComponent: () => import('./pages').then((m) => m.AboutPage) },
  { path: '**', loadComponent: () => import('./pages').then((m) => m.NotFoundPage) },
];
