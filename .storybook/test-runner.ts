import type { TestRunnerConfig } from '@storybook/test-runner';

const componentSelectors: Record<string, string> = {
  'ai-ui-chat-message': 'mz-chat-message',
  'ai-ui-prompt-composer': 'mz-prompt-composer',
  'ai-ui-response-activity': 'mz-activity',
  'ai-ui-tool-approval': 'mz-tool-approval',
  'ai-ui-voice-panel': 'mz-voice-panel',
  'ai-ui-image-result': 'mz-image-result',
  'ai-ui-source-references': 'mz-sources',
};

const config: TestRunnerConfig = {
  async postVisit(page, context) {
    const selector = componentSelectors[context.id.split('--')[0]];
    if (!selector) return;
    const content = await page.locator(`#storybook-root ${selector}`).textContent();
    if (!content?.trim()) {
      throw new Error(`${context.id}: package component did not render. Check standalone imports.`);
    }
  },
};

export default config;
