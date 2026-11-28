import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzActivity } from '@hugomenz/ai-ui';
import { fn } from 'storybook/test';
import { storyLocale } from './locale';
const meta: Meta<MzActivity> = {
  title: 'AI UI/Response activity',
  component: MzActivity,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzActivity] })],
  args: { state: 'idle', retried: fn() },
  argTypes: {
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
    error: { control: 'text', description: 'Optional error message override.' },
    retried: { control: false, description: 'void output requesting another attempt.' },
    state: { control: 'select', options: ['idle', 'streaming', 'complete', 'cancelled', 'error'] },
  },
  render: (args, context) => ({
    props: { ...args, locale: storyLocale(context.globals) },
    template:
      '<mz-activity [locale]="locale" [state]="state" [error]="error" (retried)="retried()" />',
  }),
};
export default meta;
type Story = StoryObj<MzActivity>;
export const Ready: Story = {};
export const Streaming: Story = { args: { state: 'streaming' } };
export const Complete: Story = { args: { state: 'complete' } };
export const Cancelled: Story = { args: { state: 'cancelled' } };
export const Error: Story = { args: { state: 'error' } };
