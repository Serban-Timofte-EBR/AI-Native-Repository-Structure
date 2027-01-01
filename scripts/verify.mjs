// Runs every check. Prints one line per check, and full output only for failures.
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';

const MAX_LINES = 80;
const { workspaces } = JSON.parse(readFileSync('package.json', 'utf8'));
const scope = process.argv[2];

if (scope && !workspaces.includes(scope)) {
  console.error(`Unknown workspace "${scope}". Use one of: ${workspaces.join(', ')}`);
  process.exit(1);
}

const target = scope ?? '.';
const inWorkspaces = (script) => `npm run ${script} --if-present ${scope ? `-w ${scope}` : '-ws'}`;

const checks = {
  format: `npx --no-install prettier --check --log-level warn ${target}`,
  lint: `npx --no-install eslint --max-warnings 0 ${target}`,
  typecheck: inWorkspaces('typecheck'),
  test: inWorkspaces('test'),
  build: inWorkspaces('build'),
  ...(!scope && {
    unused: 'npx --no-install knip',
    readiness: 'npm run readiness',
    smoke: 'npm run smoke',
  }),
};

function run(command) {
  return new Promise((resolve) => {
    let output = '';
    const child = spawn(command, { shell: true, env: { ...process.env, NO_COLOR: '1' } });
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => resolve({ ok: code === 0, output }));
  });
}

let failed = false;
for (const [name, command] of Object.entries(checks)) {
  const started = Date.now();
  const { ok, output } = await run(command);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} ${((Date.now() - started) / 1000).toFixed(1)}s`);
  if (ok) continue;
  failed = true;
  const lines = output.trim().split('\n');
  if (lines.length > MAX_LINES) console.log(`... ${lines.length - MAX_LINES} lines omitted`);
  console.log(`${lines.slice(-MAX_LINES).join('\n')}\nRe-run: ${command}\n`);
}
process.exit(failed ? 1 : 0);
