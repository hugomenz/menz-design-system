import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

// A separate workspace has no TypeScript paths back to the library source.
const root = process.cwd();
const consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'menz-ui-consumer-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function run(command, args, cwd = consumer) {
  execFileSync(command, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' && command.endsWith('.cmd') });
}
for (const name of ['foundations', 'ai-ui']) {
  run(npm, ['pack', path.join(root, 'dist', name), '--pack-destination', consumer], root);
}
const workspace = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const deps = Object.fromEntries(['@angular/common', '@angular/compiler', '@angular/core', '@angular/platform-browser', 'rxjs', 'tslib'].map(name => [name, workspace.dependencies[name]]));
Object.assign(deps, {
  '@hugomenz/foundations': 'file:./hugomenz-foundations-0.1.0.tgz',
  '@hugomenz/ai-ui': 'file:./hugomenz-ai-ui-0.1.0.tgz',
});
const devDeps = Object.fromEntries(['@angular/build', '@angular/compiler-cli', 'typescript'].map(name => [name, workspace.devDependencies[name]]));
fs.writeFileSync(path.join(consumer, 'package.json'), JSON.stringify({ name: 'menz-ui-consumer-check', private: true, dependencies: deps, devDependencies: devDeps }));
fs.writeFileSync(path.join(consumer, 'angular.json'), JSON.stringify({ version: 1, projects: { consumer: { projectType: 'application', root: '', sourceRoot: '', architect: { build: { builder: '@angular/build:application', options: { browser: 'main.ts', index: 'index.html', tsConfig: 'tsconfig.json', styles: ['styles.css'], outputPath: 'dist' } } } } } }));
fs.writeFileSync(path.join(consumer, 'tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'preserve', moduleResolution: 'bundler', experimentalDecorators: true, skipLibCheck: true, strict: true }, angularCompilerOptions: { strictTemplates: true }, files: ['main.ts'] }));
fs.writeFileSync(path.join(consumer, 'index.html'), '<!doctype html><html lang="en"><head><base href="/"><title>Consumer smoke check</title></head><body><consumer-root></consumer-root></body></html>');
fs.writeFileSync(path.join(consumer, 'styles.css'), "@import '@hugomenz/foundations/tokens.css';");
fs.writeFileSync(path.join(consumer, 'main.ts'), `import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { MzButton, MzBadge } from '@hugomenz/foundations';
import { MzChatMessage, MzPromptComposer, MzActivity, MzToolApproval, MzVoicePanel, MzImageResult, MzSources, reduceRun } from '@hugomenz/ai-ui';
@Component({ selector: 'consumer-root', imports: [MzButton, MzBadge, MzChatMessage, MzPromptComposer, MzActivity, MzToolApproval, MzVoicePanel, MzImageResult, MzSources], template: \`<button mzButton>Native button</button><mz-badge>Built and testable</mz-badge><mz-chat-message [message]="{id:'1',role:'assistant',text:'Hello'}"/><mz-prompt-composer/><mz-activity [state]="run.state"/><mz-tool-approval actionId="synthetic"/><mz-voice-panel/><mz-image-result/><mz-sources [sources]="[]"/>\` })
class Consumer { run = reduceRun({state:'idle',text:''},{type:'start'}); }
bootstrapApplication(Consumer);`);
run(npm, ['install', '--ignore-scripts', '--no-audit', '--no-fund']);
run(process.execPath, [path.join(root, 'node_modules/@angular/cli/bin/ng.js'), 'build']);
console.log('Verified tarball installation, every public component and exported CSS tokens in an independent Angular consumer.');
