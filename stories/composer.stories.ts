import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzPromptComposer, aiUiMessages } from '@hugomenz/ai-ui';
import { expect, fn, userEvent, within } from 'storybook/test';
import { storyLocale } from './locale';
const meta: Meta<MzPromptComposer> = {
  title: 'AI UI/Prompt composer',
  component: MzPromptComposer,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzPromptComposer] })],
  args: { busy: false, disabled: false, maxLength: 4000, submitted: fn(), cancelled: fn() },
  argTypes: {
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
    label: {
      control: 'text',
      description: 'Optional accessible field label; unset uses the selected language.',
    },
    placeholder: { control: 'text', description: 'Optional field placeholder.' },
    busy: {
      control: 'boolean',
      description: 'Disables editing and exposes Stop while a response is pending.',
    },
    disabled: { control: 'boolean', description: 'Disables editing and submission.' },
    maxLength: { control: 'number', description: 'Maximum draft length; default 4000.' },
    submitted: {
      control: false,
      description: 'string output: nonempty, trimmed message; clears the draft.',
    },
    cancelled: {
      control: false,
      description: 'void output: consumer must cancel its own request.',
    },
  },
  render: (args, context) => ({
    props: { ...args, locale: storyLocale(context.globals) },
    template:
      '<mz-prompt-composer [locale]="locale" [label]="label" [placeholder]="placeholder" [busy]="busy" [disabled]="disabled" [maxLength]="maxLength" (submitted)="submitted($event)" (cancelled)="cancelled()" />',
  }),
};
export default meta;
type Story = StoryObj<MzPromptComposer>;
export const Ready: Story = {
  play: async ({ canvasElement, globals, args }) => {
    const canvas = within(canvasElement);
    const c = aiUiMessages(storyLocale(globals));
    await expect(canvas.getByRole('button', { name: c.send })).toBeDisabled();
    await userEvent.type(canvas.getByRole('textbox'), 'Synthetic request');
    await userEvent.click(canvas.getByRole('button', { name: c.send }));
    await expect(args.submitted).toHaveBeenCalledWith('Synthetic request');
    await expect(canvas.getByRole('textbox')).toHaveValue('');
  },
};
export const Generating: Story = { args: { busy: true } };
export const Disabled: Story = { args: { disabled: true } };
