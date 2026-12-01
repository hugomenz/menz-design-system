import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { MzBadge, MzButton } from '@hugomenz/foundations';
import {
  MzActivity,
  MzChatMessage,
  MzImageResult,
  MzPromptComposer,
  MzSources,
  MzToolApproval,
  MzVoicePanel,
  type ChatMessage,
  type ToolDecision,
} from '@hugomenz/ai-ui';
import {
  type CatalogEntry,
  type PreviewOption,
  optionLabels,
  translate,
} from '../../../../docs/catalog';
import type { DocLocale } from '../../../../docs/content';
import { demoCopy } from './demo-copy';
import { sampleImage, toolId, toolPayload } from './examples';
import { siteCopy } from './site-copy';

@Component({
  selector: 'studio-component-preview',
  imports: [
    MzBadge,
    MzButton,
    MzActivity,
    MzChatMessage,
    MzImageResult,
    MzPromptComposer,
    MzSources,
    MzToolApproval,
    MzVoicePanel,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './component-preview.html',
})
export class ComponentPreview {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly doc = inject(DOCUMENT);
  readonly entry = input.required<CatalogEntry>();
  readonly locale = input.required<DocLocale>();
  readonly c = computed(() => siteCopy[this.locale()]);
  readonly copy = computed(() => demoCopy[this.locale()]);
  readonly option = linkedSignal<PreviewOption>(() => this.entry().options[0]);
  readonly event = signal('');
  readonly sampleImage = sampleImage;
  readonly toolId = toolId;
  readonly toolPayload = toolPayload;
  readonly label = (key: PreviewOption) => translate(optionLabels[key], this.locale());

  readonly message = computed<ChatMessage>(() => ({
    id: 'example',
    role: this.option() === 'user' ? 'user' : 'assistant',
    text:
      this.option() === 'plainText'
        ? '<strong>DEMO-42</strong>'
        : this.option() === 'user'
          ? this.copy().prompt
          : this.copy().hello,
  }));
  readonly sources = computed(() => {
    if (this.option() === 'empty') return [];
    const valid = [
      { title: this.copy().source, url: 'https://angular.dev/guide/components/inputs' },
    ];
    return this.option() === 'mixed'
      ? [...valid, { title: 'DEMO-42', url: 'urn:example:demo-42' }]
      : valid;
  });
  readonly buttonVariant = computed(() => {
    const option = this.option();
    return option === 'secondary' || option === 'quiet' ? option : 'primary';
  });

  state<T extends CatalogEntry>(entry: T): T['options'][number] {
    return entry.options.find((state) => state === this.option()) ?? entry.options[0];
  }

  select(value: string) {
    const option = this.entry().options.find((state) => state === value);
    if (option) {
      this.option.set(option);
      this.event.set('');
    }
  }

  react(event: string, next?: PreviewOption, target = 'select') {
    const active = this.doc.activeElement;
    this.event.set(event);
    if (!next) return;
    this.option.set(next);
    if (active && this.host.nativeElement.contains(active)) {
      afterNextRender(
        {
          mixedReadWrite: () => {
            if (this.doc.activeElement === this.doc.body) {
              this.host.nativeElement.querySelector<HTMLElement>(target)?.focus();
            }
          },
        },
        { injector: this.injector },
      );
    }
  }

  decide(event: ToolDecision) {
    this.react('decided(' + JSON.stringify(event) + ')', event.decision);
  }
}
