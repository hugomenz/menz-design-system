import express from 'express';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const app = express();
app.use('/menz-design-system', express.static(resolve('dist/studio/browser')));
const server = await new Promise((resolveServer, reject) => {
  const listener = app.listen(6006, '127.0.0.1', () => resolveServer(listener));
  listener.on('error', reject);
});
try {
  const runner = spawn(
    process.execPath,
    [
      require.resolve('@storybook/test-runner/dist/test-storybook.js'),
      '--url',
      'http://127.0.0.1:6006/menz-design-system/storybook/',
      '--maxWorkers=2',
      '--ci',
    ],
    { stdio: 'inherit' },
  );
  process.exitCode = await new Promise((resolveExit, reject) => {
    runner.on('error', reject);
    runner.on('exit', (code) => resolveExit(code ?? 1));
  });
} finally {
  await new Promise((resolveClose) => server.close(resolveClose));
}
