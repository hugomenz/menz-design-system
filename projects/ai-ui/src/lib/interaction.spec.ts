import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { MzPromptComposer } from './composer';
import { MzToolApproval } from './tool-approval';
import { MzChatMessage } from './message';
import { Component } from '@angular/core';
import { MzVoicePanel } from './voice-panel';
import { MzImageResult } from './image-result';

@Component({
  imports: [MzVoicePanel, MzImageResult],
  template: `<form (submit)="submissions = submissions + 1; $event.preventDefault()">
    <mz-voice-panel [state]="voice" /><mz-image-result state="error" />
  </form>`,
})
class FormConsumer {
  submissions = 0;
  voice: 'idle' | 'listening' = 'idle';
}

describe('components inside a consumer form', () => {
  it('offers retry when a completed image cannot load and recovers for a new source', () => {
    const f = TestBed.createComponent(MzImageResult);
    f.componentRef.setInput('state', 'complete');
    f.componentRef.setInput('src', 'https://example.invalid/expired.png');
    f.detectChanges();
    f.nativeElement.querySelector('img').dispatchEvent(new Event('error'));
    f.detectChanges();
    expect(f.nativeElement.querySelector('img')).toBeNull();
    expect(f.nativeElement.textContent).toContain('Image unavailable');
    let retries = 0;
    f.componentInstance.retried.subscribe(() => retries++);
    f.nativeElement.querySelector('button').click();
    expect(retries).toBe(1);
    f.componentRef.setInput('src', 'assets/new-image.svg');
    f.detectChanges();
    expect(f.nativeElement.querySelector('img').getAttribute('src')).toBe('assets/new-image.svg');
  });
  it('does not submit the parent form when starting, stopping or retrying', () => {
    const f = TestBed.createComponent(FormConsumer);
    f.detectChanges();
    for (const button of f.nativeElement.querySelectorAll('button')) button.click();
    f.componentInstance.voice = 'listening';
    f.detectChanges();
    f.nativeElement.querySelector('button').click();
    expect(f.componentInstance.submissions).toBe(0);
  });
});

describe('prompt composer', () => {
  it('trims text, prevents blank sends and clears only after emitting', () => {
    const f = TestBed.createComponent(MzPromptComposer);
    const values: string[] = [];
    f.componentInstance.submitted.subscribe((v) => values.push(v));
    f.componentInstance.draft.set('  ');
    f.componentInstance.submit(new Event('submit'));
    expect(values).toEqual([]);
    f.componentInstance.draft.set(' Hello ');
    f.componentInstance.submit(new Event('submit'));
    expect(values).toEqual(['Hello']);
    expect(f.componentInstance.draft()).toBe('');
  });
  it('does not send while busy or disabled, retaining the draft', () => {
    const f = TestBed.createComponent(MzPromptComposer);
    const values: string[] = [];
    f.componentInstance.submitted.subscribe((v) => values.push(v));
    f.componentInstance.draft.set('Keep me');
    f.componentRef.setInput('busy', true);
    f.componentInstance.submit(new Event('submit'));
    expect(values).toEqual([]);
    expect(f.componentInstance.draft()).toBe('Keep me');
    f.componentRef.setInput('busy', false);
    f.componentRef.setInput('disabled', true);
    f.componentInstance.submit(new Event('submit'));
    expect(values).toEqual([]);
  });
  it('preserves IME input and Shift+Enter, emits on plain Enter', () => {
    const f = TestBed.createComponent(MzPromptComposer);
    const values: string[] = [];
    f.componentInstance.submitted.subscribe((v) => values.push(v));
    f.componentInstance.draft.set('Text');
    f.componentInstance.onKey(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true }));
    f.componentInstance.onKey(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true }));
    expect(values).toEqual([]);
    f.componentInstance.onKey(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(values).toEqual(['Text']);
  });
  it('emits cancellation from the visible stop control', () => {
    const f = TestBed.createComponent(MzPromptComposer);
    let stops = 0;
    f.componentInstance.cancelled.subscribe(() => stops++);
    f.componentRef.setInput('busy', true);
    f.detectChanges();
    const button = f.nativeElement.querySelector('button');
    expect(button.textContent).toContain('Stop');
    button.click();
    expect(stops).toBe(1);
  });
});
describe('approval and escaped content', () => {
  it('emits the requested action id and refuses decisions in terminal state', () => {
    const f = TestBed.createComponent(MzToolApproval);
    f.componentRef.setInput('actionId', 'a-42');
    const decisions: unknown[] = [];
    f.componentInstance.decided.subscribe((d) => decisions.push(d));
    f.componentInstance.decide('rejected');
    expect(decisions).toEqual([{ id: 'a-42', decision: 'rejected' }]);
    f.componentRef.setInput('state', 'rejected');
    f.componentInstance.decide('approved');
    expect(decisions).toHaveLength(1);
  });
  it('renders untrusted assistant text without creating elements', () => {
    const f = TestBed.createComponent(MzChatMessage);
    f.componentRef.setInput('message', {
      id: '1',
      role: 'assistant',
      text: '<img src=x onerror=alert(1)>',
    });
    f.detectChanges();
    expect(f.nativeElement.querySelector('img')).toBeNull();
    expect(f.nativeElement.textContent).toContain('<img src=x onerror=alert(1)>');
  });
});
