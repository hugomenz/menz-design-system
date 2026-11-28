import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  set(title: string, description: string, path: string, locale = 'en', translatedSection?: string) {
    this.doc.documentElement.lang = locale;
    this.doc.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
    if (translatedSection) {
      for (const lang of ['en', 'de', 'es', 'x-default']) {
        const alternate = this.doc.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = lang;
        const language = lang === 'x-default' ? 'en' : lang;
        const translatedPath =
          translatedSection === 'home'
            ? language === 'en'
              ? ''
              : language + '/'
            : `${translatedSection}/${language}/`;
        alternate.href = `https://hugomenz.github.io/menz-design-system/${translatedPath}`;
        this.doc.head.appendChild(alternate);
      }
    }
    this.title.setTitle(`${title} | Menz UI`);
    this.meta.updateTag({ name: 'description', content: description });
    const url = `https://hugomenz.github.io/menz-design-system/${path}`;
    let canonical = this.doc.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);
    for (const [property, content] of Object.entries({
      'og:title': `${title} | Menz UI`,
      'og:description': description,
      'og:url': url,
      'og:type': 'website',
      'og:image': 'https://hugomenz.github.io/menz-design-system/social.svg',
    }))
      this.meta.updateTag({ property, content });
  }
}
