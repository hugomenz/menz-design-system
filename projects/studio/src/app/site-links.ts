import type { Data } from '@angular/router';
import type { DocLocale } from '../../../../docs/content';

export const repository = 'https://github.com/hugomenz/menz-design-system';
export const siteUrl = 'https://hugomenz.github.io/menz-design-system';

export function sitePath(page: string, locale: DocLocale): string {
  if (page === 'docs' || page === 'changelog') return `/${page}/${locale}`;
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return (page ? `${prefix}/${page}` : prefix) || '/';
}

export function canonicalPath(page: string, locale: DocLocale): string {
  const path = sitePath(page, locale);
  return path === '/' ? path : path + '/';
}

export function storyLink(locale: DocLocale, id = 'documentation-guide--overview'): string {
  return `storybook/?path=/story/${id}&globals=locale:${locale}`;
}

export const routeLocale = (data: Data): DocLocale => data['locale'] ?? 'en';
