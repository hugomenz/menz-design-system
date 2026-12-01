import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { locales, type DocLocale } from '../../../../docs/content';
import { canonicalPath, siteUrl } from './site-links';

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  localized(title: string, description: string, page: string, locale: DocLocale) {
    this.set(title, description, canonicalPath(page, locale), locale, page);
  }

  set(title: string, description: string, path: string, locale: DocLocale = 'en', page?: string) {
    this.doc.documentElement.lang = locale;
    this.doc.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
    if (page !== undefined) {
      for (const lang of [...locales, 'x-default'] as const) {
        const alternate = this.doc.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = lang;
        alternate.href = siteUrl + canonicalPath(page, lang === 'x-default' ? 'en' : lang);
        this.doc.head.appendChild(alternate);
      }
    }
    const pageTitle = `${title} | Menz UI`;
    const url = siteUrl + (path.startsWith('/') ? path : '/' + path);
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.doc.getElementById('page-structured-data')?.remove();
    if (page !== undefined) {
      const schema = this.doc.createElement('script');
      schema.id = 'page-structured-data';
      schema.type = 'application/ld+json';
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': page === 'docs' || page.startsWith('components/') ? 'TechArticle' : 'WebPage',
        headline: title,
        description,
        url,
        inLanguage: locale,
        isPartOf: { '@type': 'WebSite', name: 'Menz UI', url: siteUrl + '/' },
        author: { '@type': 'Person', name: 'Hugo Martin' },
      }).replace(/</g, '\\u003c');
      this.doc.head.appendChild(schema);
    }
    if (path === '404.html') this.meta.updateTag({ name: 'robots', content: 'noindex' });
    else this.meta.removeTag('name="robots"');
    let canonical = this.doc.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
    for (const [property, content] of Object.entries({
      'og:title': pageTitle,
      'og:description': description,
      'og:url': url,
      'og:type': 'website',
      'og:site_name': 'Menz UI',
      'og:image': siteUrl + '/social.svg',
      'og:locale': { en: 'en_US', de: 'de_DE', es: 'es_ES' }[locale],
    })) {
      this.meta.updateTag({ property, content });
    }
  }
}
