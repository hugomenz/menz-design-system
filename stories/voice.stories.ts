import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzVoicePanel } from '@hugomenz/ai-ui';
import { fn } from 'storybook/test';
import { copy, storyLocale } from './locale';
const meta: Meta<MzVoicePanel> = {
  title: 'AI UI/Voice panel',
  component: MzVoicePanel,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzVoicePanel] })],
  args: { state: 'idle', started: fn(), stopped: fn() },
  argTypes: {
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
    transcript: {
      control: 'text',
      description: 'Transcript text. Unset uses a translated sample in the complete state.',
    },
    startLabel: { control: 'text', description: 'Optional start button label.' },
    started: {
      control: false,
      description: 'void output: requests recording; the component does not access a microphone.',
    },
    stopped: {
      control: false,
      description: 'void output: requests the consumer to stop recording.',
    },
    state: {
      control: 'select',
      options: ['idle', 'listening', 'processing', 'complete', 'denied', 'error'],
    },
  },
  render: (args, context) => {
    const locale = storyLocale(context.globals);
    return {
      props: {
        ...args,
        locale,
        transcript: args.transcript ?? (args.state === 'complete' ? copy[locale].transcript : ''),
      },
      template:
        '<mz-voice-panel [locale]="locale" [state]="state" [transcript]="transcript" [startLabel]="startLabel" (started)="started()" (stopped)="stopped()" />',
    };
  },
};
export default meta;
type Story = StoryObj<MzVoicePanel>;
export const Ready: Story = {};
export const Listening: Story = { args: { state: 'listening' } };
export const Processing: Story = { args: { state: 'processing' } };
export const Transcript: Story = { args: { state: 'complete' } };
export const PermissionDenied: Story = { args: { state: 'denied' } };
export const Error: Story = { args: { state: 'error' } };
