// Starts the built apps and exercises the tasks API through the frontend's proxy.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

const viteBin = new URL('../node_modules/vite/bin/vite.js', import.meta.url);

function freePort() {
  return new Promise((resolve) => {
    const server = createServer().listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

function start(args, cwd, env) {
  const child = spawn(process.execPath, args, { cwd, env: { ...process.env, ...env } });
  child.log = '';
  child.stdout.on('data', (chunk) => (child.log += chunk));
  child.stderr.on('data', (chunk) => (child.log += chunk));
  return child;
}

async function waitFor(url, child) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (child.exitCode !== null) break;
    const response = await fetch(url).catch(() => undefined);
    if (response?.ok) return response;
    await sleep(200);
  }
  throw new Error(`${url} did not become ready:\n${child.log}`);
}

const apiPort = await freePort();
const webPort = await freePort();
const web = `http://127.0.0.1:${webPort}`;
const backend = start(['dist/main.js'], 'backend', { PORT: String(apiPort) });
const frontend = start(
  [
    viteBin.pathname.replace(/^\/(?=[A-Za-z]:)/, ''),
    'preview',
    '--host',
    '127.0.0.1',
    '--port',
    String(webPort),
    '--strictPort',
  ],
  'frontend',
  { API_URL: `http://127.0.0.1:${apiPort}` },
);

try {
  const page = await waitFor(web, frontend);
  assert.match(await page.text(), /<div id="root">/);
  await waitFor(`${web}/api/tasks`, backend);

  const created = await fetch(`${web}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Smoke test' }),
  });
  assert.equal(created.status, 201);
  const tasks = await (await fetch(`${web}/api/tasks`)).json();
  assert.deepEqual(tasks, [await created.json()]);
  console.log('Frontend serves the app and reaches the backend.');
} finally {
  backend.kill();
  frontend.kill();
}
