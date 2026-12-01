import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MzButton } from '@hugomenz/foundations';
import { buildCode, docsCopy, installTarballsCode, usageCode } from '../../../../docs/content';
import { Seo } from './seo';
import { Snippet } from './snippet';
import { siteCopy } from './site-copy';
import { routeLocale, sitePath, storyLink } from './site-links';

@Component({
  selector: 'studio-documentation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MzButton, Snippet],
  templateUrl: './documentation.html',
})
export class DocumentationPage {
  private readonly data = inject(ActivatedRoute).snapshot.data;
  readonly locale = routeLocale(this.data);
  readonly changelog = this.data['page'] === 'changelog';
  readonly c = siteCopy[this.locale];
  readonly copy = docsCopy[this.locale];
  readonly path = (page: string) => sitePath(page, this.locale);
  readonly story = storyLink(
    this.locale,
    this.changelog ? 'documentation-guide--changelog' : undefined,
  );
  readonly title = this.changelog ? this.copy.releaseTitle : this.c.docsTitle;
  readonly buildCode = buildCode;
  readonly installCode = installTarballsCode;
  readonly stylesCode = "@import '@hugomenz/foundations/tokens.css';";
  readonly useCode = usageCode.replace('locale="es"', `locale="${this.locale}"`);
  constructor() {
    inject(Seo).localized(
      this.title,
      this.changelog ? this.copy.releaseNote : this.copy.installText,
      this.changelog ? 'changelog' : 'docs',
      this.locale,
    );
  }
}
