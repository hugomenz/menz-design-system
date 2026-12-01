import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Seo } from './seo';
import { articles } from './articles';

@Component({
  selector: 'studio-journal',
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="page-intro">
      <h1>Engineering journal</h1>
      <p>Decisions, tradeoffs and reusable ideas from building Angular interfaces.</p>
    </section>
    <section class="journal-list">
      @for (article of articles; track article.slug) {
        <a class="journal-entry" [routerLink]="'/blog/' + article.slug"
          ><div>
            {{ article.category }}<br /><time [attr.datetime]="article.publishedAt">{{
              article.publishedAt | date: 'd MMMM y' : 'UTC'
            }}</time>
          </div>
          <div>
            <h2>{{ article.title }}</h2>
            <p>{{ article.summary }}</p>
          </div>
          <span>Read</span></a
        >
      }
    </section>`,
})
export class JournalPage {
  readonly articles = articles;
  constructor() {
    inject(Seo).set(
      'Angular & Design Systems journal',
      'Engineering notes on Angular component contracts, AI interface state machines and purposeful motion by Hugo Martin.',
      'blog/',
    );
  }
}

@Component({
  selector: 'studio-article',
  imports: [RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="prose article">
    <a class="text-link" routerLink="/blog">All journal entries</a>
    <p class="article-meta">
      {{ article.category }} ·
      <time [attr.datetime]="article.publishedAt">{{
        article.publishedAt | date: 'd MMMM y' : 'UTC'
      }}</time>
      · Hugo Martin
    </p>
    <h1>{{ article.title }}</h1>
    <p class="lead">{{ article.summary }}</p>
    @for (section of article.sections; track section.heading) {
      <h2>{{ section.heading }}</h2>
      <p>{{ section.text }}</p>
      @if ($any(section).code) {
        <pre><code>{{$any(section).code}}</code></pre>
      }
    }
    <hr />
    <p>
      These notes describe the independent Menz UI implementation. Explore the source and
      interactive examples to evaluate the scope.
    </p>
    <a class="text-link" routerLink="/components">Explore the components</a>
  </article>`,
})
export class ArticlePage {
  readonly article = articles.find((x) => x.slug === inject(ActivatedRoute).snapshot.data['slug'])!;
  constructor() {
    inject(Seo).set(this.article.title, this.article.summary, `blog/${this.article.slug}/`);
  }
}

@Component({
  selector: 'studio-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="prose">
    <h1>About Menz UI</h1>
    <p class="lead">
      Menz UI is a personal Angular Design Systems project by Hugo Martin, based in the Stuttgart
      region.
    </p>
    <h2>The engineering focus</h2>
    <p>
      My professional work includes developing and maintaining an Angular component library,
      component APIs, documentation, tests and developer tooling. This project is an original public
      implementation. It contains no proprietary employer code or internal documentation and is not
      affiliated with Angular or my employer.
    </p>
    <h2>Implementation status</h2>
    <p>
      The Angular packages and interactive UI are Built and testable. Showcase responses, voice and
      image behavior use a Mocked adapter. They are not customer deployments or a connected AI
      service.
    </p>
    <h2>Privacy in this demo</h2>
    <p>
      Demo prompts stay in the current browser page and disappear on reload. The application does
      not send them to a model or backend, request microphone access, set analytics cookies or save
      transcripts. External links take you to their respective services. Hosting requests may be
      processed by GitHub Pages under GitHub’s privacy statement.
    </p>
    <p>
      <a
        href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
        >GitHub general privacy statement</a
      >
    </p>
    <h2>Work together</h2>
    <p>
      For Angular, component-library and Design Systems enquiries, visit
      <a href="https://www.hugomenz.de/">my professional website</a>. Scope and availability are
      agreed for each engagement.
    </p>
    <h2>License & feedback</h2>
    <p>
      Source code is offered under the MIT license. Report reproducible issues and accessibility
      problems in
      <a href="https://github.com/hugomenz/menz-design-system/issues">the GitHub repository</a>.
    </p>
  </article>`,
})
export class AboutPage {
  constructor() {
    inject(Seo).set(
      'About Hugo Martin & this project',
      'Independent Angular Design Systems work, implementation status, privacy behavior and project contact.',
      'about/',
    );
  }
}

@Component({
  selector: 'studio-not-found',
  imports: [RouterLink],
  template: `<section class="page-intro">
    <h1>Page not found</h1>
    <a class="text-link" routerLink="/components">Explore the components</a>
  </section>`,
})
export class NotFoundPage {
  constructor() {
    inject(Seo).set(
      'Page not found',
      'The requested page does not exist. Explore the Menz UI components.',
      '404.html',
    );
  }
}
