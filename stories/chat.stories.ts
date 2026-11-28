import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzChatMessage } from '@hugomenz/ai-ui';
import { copy, storyLocale } from './locale';
const meta: Meta<MzChatMessage> = {
  title: 'AI UI/Chat message',
  component: MzChatMessage,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzChatMessage] })],
  argTypes: {
    message: {
      control: 'object',
      description:
        'ChatMessage { id, role: user | assistant, text }. Unset uses the translated sample.',
      table: { type: { summary: 'ChatMessage' } },
    },
    assistantName: {
      control: 'text',
      description: 'Optional display name; unset uses the current language.',
    },
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
  },
  render: (args, context) => {
    const locale = storyLocale(context.globals);
    return {
      props: {
        ...args,
        locale,
        message: args.message ?? {
          id: 'sample',
          role: context.name === 'User' ? 'user' : 'assistant',
          text: copy[locale].message,
        },
      },
      template:
        '<mz-chat-message [locale]="locale" [message]="message" [assistantName]="assistantName" />',
    };
  },
};
export default meta;
type Story = StoryObj<MzChatMessage>;
export const Assistant: Story = {};
export const User: Story = {};
