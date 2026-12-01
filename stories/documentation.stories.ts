import type { Meta, StoryObj } from '@storybook/angular';
import { docsCopy, installCode, usageCode } from '../docs/content';
import { storyLocale } from './locale';
const meta: Meta = {
  title: 'Documentation/Guide',
  render: (_args, context) => ({
    props: { c: docsCopy[storyLocale(context.globals)], install: installCode, usage: usageCode },
    template:
      '<h1>{{ c.title }}</h1><p>{{ c.intro }}</p><h2>{{ c.install }}</h2><p>{{ c.installText }}</p><pre><code>{{ install }}</code></pre><h2>{{ c.use }}</h2><p>{{ c.useText }}</p><pre><code>{{ usage }}</code></pre><h2>{{ c.states }}</h2><p>{{ c.stateText }}</p><p>{{ c.storyLanguageNote }}</p>',
  }),
};
export default meta;
export const Overview: StoryObj = {};
export const Changelog: StoryObj = {
  render: (_args, context) => ({
    props: { c: docsCopy[storyLocale(context.globals)] },
    template:
      '<h1>{{ c.releaseTitle }}</h1><p>{{ c.releaseNote }}</p><h2>{{ c.nextVersion }}</h2><ul>@for(entry of c.redesign; track entry){<li>{{ entry }}</li>}</ul><h2>{{ c.unreleased }}</h2><ul>@for(entry of c.updates; track entry){<li>{{ entry }}</li>}</ul><h2>{{ c.sourceVersion }} · 2026-11-28</h2><ul>@for(entry of c.baseline; track entry){<li>{{ entry }}</li>}</ul>',
  }),
};
