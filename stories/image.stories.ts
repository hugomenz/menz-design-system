import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzImageResult } from '@hugomenz/ai-ui';
import { fn } from 'storybook/test';
import { copy, storyLocale } from './locale';
const meta: Meta<MzImageResult> = {
  title: 'AI UI/Image result',
  component: MzImageResult,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzImageResult] })],
  args: { state: 'idle', src: './sample-art.svg', retried: fn() },
  argTypes: {
    state: { control: 'select', options: ['idle', 'generating', 'complete', 'error'] },
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
    src: {
      control: 'text',
      description: 'HTTP(S), blob or relative image URL; unsafe schemes render the failure state.',
    },
    alt: { control: 'text', description: 'Accessible description of the result.' },
    caption: {
      control: 'text',
      description: 'Visible caption. Unset uses the translated example.',
    },
    retried: {
      control: false,
      description: 'void output requesting another attempt; the adapter owns the request.',
    },
  },
  render: (args, context) => {
    const locale = storyLocale(context.globals);
    return {
      props: { ...args, locale, caption: args.caption ?? copy[locale].caption },
      template:
        '<mz-image-result [locale]="locale" [state]="state" [src]="src" [alt]="alt" [caption]="caption" (retried)="retried()" />',
    };
  },
};
export default meta;
type Story = StoryObj<MzImageResult>;
export const Ready: Story = {};
export const Generating: Story = { args: { state: 'generating' } };
export const Complete: Story = { args: { state: 'complete' } };
export const Error: Story = { args: { state: 'error' } };
export const UnsafeUrl: Story = { args: { state: 'complete', src: 'javascript:void(0)' } };
