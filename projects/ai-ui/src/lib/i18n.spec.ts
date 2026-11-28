import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { MzActivity } from './activity';
import { MzPromptComposer } from './composer';
import { MzToolApproval } from './tool-approval';
import { MzVoicePanel } from './voice-panel';
import { MzImageResult } from './image-result';
import { MzChatMessage, MzSources } from './message';

@Component({
  imports: [
    MzActivity,
    MzPromptComposer,
    MzToolApproval,
    MzVoicePanel,
    MzImageResult,
    MzChatMessage,
    MzSources,
  ],
  template: `<mz-chat-message [locale]="locale()" [message]="message" /><mz-sources
      [locale]="locale()"
      [sources]="sources"
    /><mz-activity [locale]="locale()" state="error" /><mz-prompt-composer
      [locale]="locale()"
    /><mz-tool-approval [locale]="locale()" actionId="demo" /><mz-voice-panel
      [locale]="locale()"
      state="denied"
    /><mz-image-result [locale]="locale()" state="error" />`,
})
class TranslatedConsumer {
  locale = signal<'es' | 'de'>('es');
  message = { id: '1', role: 'user' as const, text: 'Demo' };
  sources = [{ title: 'Demo', url: 'javascript:void(0)' }];
}

describe('runtime language in consumer components', () => {
  it('changes visible and accessible error/action labels when the locale changes', () => {
    const f = TestBed.createComponent(TranslatedConsumer);
    f.detectChanges();
    const root = f.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Reintentar respuesta');
    expect(root.textContent).toContain('Enviar mensaje');
    expect(root.textContent).toContain('Aprobar acción');
    expect(root.textContent).toContain('Permiso de micrófono denegado');
    expect(root.textContent).toContain('Reintentar imagen');
    expect(root.textContent).toContain('enlace no disponible');
    expect(root.querySelector('mz-sources nav')?.getAttribute('aria-label')).toBe(
      'Fuentes de la respuesta',
    );
    f.componentInstance.locale.set('de');
    f.detectChanges();
    expect(root.textContent).toContain('Antwort erneut versuchen');
    expect(root.textContent).toContain('Nachricht senden');
    expect(root.textContent).toContain('Aktion freigeben');
    expect(root.textContent).toContain('Mikrofonzugriff verweigert');
    expect(root.textContent).not.toContain('Enviar mensaje');
    expect(root.querySelector('mz-voice-panel section')?.getAttribute('aria-label')).toBe(
      'Spracheingabe',
    );
  });
  it('preserves a consumer text override and draft while switching language', () => {
    const f = TestBed.createComponent(MzPromptComposer);
    f.componentRef.setInput('locale', 'es');
    f.componentRef.setInput('label', 'Customer terminology');
    f.componentInstance.draft.set('Keep this draft');
    f.detectChanges();
    f.componentRef.setInput('locale', 'de');
    f.detectChanges();
    expect(f.nativeElement.textContent).toContain('Customer terminology');
    expect(f.nativeElement.querySelector('textarea').value).toBe('Keep this draft');
    expect(f.nativeElement.textContent).toContain('Nachricht senden');
  });
});
