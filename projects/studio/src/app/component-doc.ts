import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { apiUnions, catalog, optionLabels, translate } from '../../../../docs/catalog';
import { componentText, usageNotes } from '../../../../docs/catalog-copy';
import { ComponentPreview } from './component-preview';
import { componentExample } from './examples';
import { Seo } from './seo';
import { Snippet } from './snippet';
import { siteCopy } from './site-copy';
import { repository, routeLocale, sitePath, storyLink } from './site-links';

@Component({
  selector: 'studio-component-doc',
  imports: [RouterLink, ComponentPreview, Snippet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './component-doc.html',
})
export class ComponentDoc {
  private readonly route = inject(ActivatedRoute).snapshot;
  readonly locale = routeLocale(this.route.data);
  readonly c = siteCopy[this.locale];
  readonly entry = catalog.find((entry) => entry.slug === this.route.data['slug'])!;
  readonly info = componentText(this.entry.slug, this.locale);
  readonly catalogPath = sitePath(
    this.entry.package === 'ai-ui' ? 'components' : 'foundations',
    this.locale,
  );
  readonly story = storyLink(this.locale, this.entry.story);
  readonly source = `${repository}/blob/main/projects/${this.entry.package}/src/lib/${this.entry.source}`;
  readonly code = componentExample(this.entry, this.locale);
  readonly typeDefinition = apiUnions[this.entry.slug];
  readonly usage = translate(usageNotes[this.entry.slug].usage, this.locale);
  readonly accessibility = translate(usageNotes[this.entry.slug].accessibility, this.locale);
  readonly labels = this.entry.options.map((option) =>
    translate(optionLabels[option], this.locale),
  );
  readonly sections = [
    { id: 'preview', label: this.c.preview },
    { id: 'usage', label: this.c.usage },
    { id: 'api', label: this.c.api },
    { id: 'accessibility', label: this.c.access },
  ];

  constructor() {
    inject(Seo).localized(
      this.info.name + ' · Angular',
      this.info.description + ' ' + this.usage,
      'components/' + this.entry.slug,
      this.locale,
    );
  }
}
