import { AiUiLocale, aiUiMessages } from './i18n';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ChatMessage, SourceReference, safeHttpUrl } from './contracts';

@Component({
  selector: 'mz-chat-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article [attr.data-role]="message().role">
    <div class="identity">
      <span aria-hidden="true">{{ message().role === 'assistant' ? '✳' : 'H' }}</span><strong>{{
        message().role === 'assistant' ? (assistantName() ?? copy().assistant) : copy().you
      }}</strong>
    </div>
    <p>{{ message().text }}</p>
    <ng-content />
  </article>`,
  styles: [
    `
      :host {
        display: block;
      }
      article {
        padding: 0.55rem 0;
      }
      .identity {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-size: 0.85rem;
      }
      .identity span {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: var(--mz-raised, #242832);
        color: var(--mz-accent, #c1ff80);
      }
      p {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        line-height: 1.65;
        margin: 0.4rem 0 0 2.35rem;
        color: var(--mz-text, #f3f4f6);
        font-size: 0.95rem;
      }
      [data-role='user'] p {
        color: var(--mz-muted, #b7bdca);
      }
    `,
  ],
})
export class MzChatMessage {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly message = input.required<ChatMessage>();
  readonly assistantName = input<string>();
}

@Component({
  selector: 'mz-sources',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (sources().length) {
    <nav [attr.aria-label]="copy().sources">
      @for (source of sources(); track source.url) {
        @if (safeUrl(source.url); as url) {
          <a [href]="url" target="_blank" rel="noopener noreferrer">{{ source.title }}</a>
        } @else {
          <span>{{ source.title }} ({{ copy().unavailableLink }})</span>
        }
      }
    </nav>
  }`,
  styles: [
    `
      nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 0.5rem 0;
      }
      a,
      span {
        padding: 0.4rem 0.65rem;
        border: 1px solid var(--mz-line, #3b424f);
        border-radius: 6px;
        color: var(--mz-muted, #b7bdca);
        font-size: 0.8rem;
      }
      a:hover {
        color: var(--mz-text, #fff);
      }
    `,
  ],
})
export class MzSources {
  readonly locale = input<AiUiLocale>('en');
  readonly copy = computed(() => aiUiMessages(this.locale()));
  readonly sources = input<readonly SourceReference[]>([]);
  readonly safeUrl = safeHttpUrl;
}
