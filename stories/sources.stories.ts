import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzSources } from '@hugomenz/ai-ui';
import { copy, storyLocale } from './locale';
const meta: Meta<MzSources> = {
  title: 'AI UI/Source references',
  component: MzSources,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [MzSources] })],
  argTypes: {
    sources: {
      control: 'object',
      description:
        'SourceReference[]: { title, url }. Only HTTP(S) links are clickable. Unset uses the translated examples.',
      table: { type: { summary: 'readonly SourceReference[]' } },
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
        sources: args.sources ?? [
          { title: copy[locale].source, url: 'https://angular.dev/' },
          { title: copy[locale].invalid, url: 'javascript:void(0)' },
        ],
      },
      template: '<mz-sources [locale]="locale" [sources]="sources" />',
    };
  },
};
export default meta;
type Story = StoryObj<MzSources>;
export const SafeAndUnsupported: Story = {};
