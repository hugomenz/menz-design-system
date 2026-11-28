import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { MzBadge, MzButton } from '@hugomenz/foundations';
import { copy, storyLocale } from './locale';
const meta: Meta = {
  title: 'Foundations/Buttons and badges',
  decorators: [moduleMetadata({ imports: [MzBadge, MzButton] })],
  render: (_args, context) => ({
    props: copy[storyLocale(context.globals)],
    template:
      '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><button mzButton type="button">{{ primary }}</button><button mzButton variant="secondary" type="button">{{ secondary }}</button><button mzButton disabled>{{ disabled }}</button><mz-badge tone="accent">Built and testable</mz-badge><mz-badge tone="warning">Mocked adapter</mz-badge></div>',
  }),
};
export default meta;
export const NativeControls: StoryObj = {};
