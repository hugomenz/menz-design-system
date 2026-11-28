import { describe, it, expect } from 'vitest';
import { reduceRun, safeHttpUrl, safeImageUrl, RunSnapshot } from './contracts';
describe('run lifecycle', () => {
  const idle: RunSnapshot = { state: 'idle', text: '' };
  it('collects chunks then completes', () => {
    let r = reduceRun(idle, { type: 'start' });
    r = reduceRun(r, { type: 'chunk', text: 'Hello' });
    r = reduceRun(r, { type: 'chunk', text: ' world' });
    expect(reduceRun(r, { type: 'complete' })).toEqual({ state: 'complete', text: 'Hello world' });
  });
  it.each(['cancel', 'complete'] as const)('rejects late chunks after %s', (type) => {
    const terminal = reduceRun({ state: 'streaming', text: 'Partial' }, { type });
    expect(reduceRun(terminal, { type: 'chunk', text: ' stale' })).toEqual(terminal);
  });
  it('preserves partial output on error and starts clean on retry', () => {
    const failed = reduceRun(
      { state: 'streaming', text: 'Partial' },
      { type: 'fail', message: 'Timeout' },
    );
    expect(failed).toEqual({ state: 'error', text: 'Partial', error: 'Timeout' });
    expect(reduceRun(failed, { type: 'chunk', text: ' stale' })).toEqual(failed);
    expect(reduceRun(failed, { type: 'start' })).toEqual({ state: 'streaming', text: '' });
  });
  it('does not cancel or complete an idle run', () => {
    expect(reduceRun(idle, { type: 'cancel' })).toEqual(idle);
    expect(reduceRun(idle, { type: 'complete' })).toEqual(idle);
  });
  it('can reset any terminal state', () =>
    expect(reduceRun({ state: 'error', text: 'x', error: 'bad' }, { type: 'reset' })).toEqual(
      idle,
    ));
});
describe('rendered links and images', () => {
  it.each([
    'javascript:alert(1)',
    'data:text/html,test',
    'file:///etc/passwd',
    '//outside.example/x',
    'bad url',
  ])('rejects unsafe source %s', (url) => expect(safeHttpUrl(url)).toBeNull());
  it('accepts explicit web references', () =>
    expect(safeHttpUrl('https://angular.dev/guide')).toBe('https://angular.dev/guide'));
  it('accepts relative image assets but rejects script URLs', () => {
    expect(safeImageUrl('/sample.svg')).toBe('/sample.svg');
    expect(safeImageUrl('./sample.svg')).toBe('./sample.svg');
    expect(safeImageUrl('assets/sample.svg')).toBe('assets/sample.svg');
    expect(safeImageUrl('')).toBeNull();
    expect(safeImageUrl('data:image/svg+xml,test')).toBeNull();
    expect(safeImageUrl('/\\tracker.example/img')).toBeNull();
    expect(safeImageUrl('javascript:alert(1)')).toBeNull();
    expect(safeImageUrl('//tracker.example/img')).toBeNull();
  });
});
