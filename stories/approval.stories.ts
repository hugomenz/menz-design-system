import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzToolApproval } from '@hugomenz/ai-ui';
import { fn } from 'storybook/test';
import { copy, storyLocale } from './locale';
const meta: Meta<MzToolApproval> = {
  title: 'AI UI/Tool approval',
  component: MzToolApproval,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzToolApproval] })],
  args: {
    actionId: 'synthetic-ticket-42',
    state: 'pending',
    payload: '{ "ticket": "DEMO-42", "priority": "normal" }',
    decided: fn(),
  },
  argTypes: {
    state: { control: 'select', options: ['pending', 'approved', 'rejected'] },
    locale: {
      control: false,
      description: 'AiUiLocale: en | de | es. Controlled by the language toolbar.',
    },
    actionId: {
      control: 'text',
      description: 'Required stable action ID returned in decided events.',
    },
    title: { control: 'text', description: 'Action title. Unset uses the translated sample.' },
    description: { control: 'text', description: 'Explanation of the proposed action.' },
    payload: {
      control: 'text',
      description: 'Plain text preview of the proposed payload; no HTML execution.',
    },
    notice: { control: 'text', description: 'Optional boundary or consequence notice.' },
    decided: {
      control: false,
      description:
        'ToolDecision output: { id, decision: approved | rejected }. Consumer owns execution and subsequent state.',
    },
  },
  render: (args, context) => {
    const locale = storyLocale(context.globals);
    return {
      props: {
        ...args,
        locale,
        title: args.title ?? copy[locale].title,
        description: args.description ?? copy[locale].description,
      },
      template:
        '<mz-tool-approval [locale]="locale" [actionId]="actionId" [state]="state" [title]="title" [description]="description" [payload]="payload" [notice]="notice" (decided)="decided($event)" />',
    };
  },
};
export default meta;
type Story = StoryObj<MzToolApproval>;
export const Pending: Story = {};
export const Approved: Story = { args: { state: 'approved' } };
export const Rejected: Story = { args: { state: 'rejected' } };
