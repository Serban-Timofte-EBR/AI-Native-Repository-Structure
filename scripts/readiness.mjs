// Checks the automated items of docs/ai-readiness.md. Usage: npm run readiness [-- <repository path>]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? '.');
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], {
  cwd: root,
  encoding: 'utf8',
})
  .split('\n')
  .filter((file) => file && existsSync(path.join(root, file)));
const has = (file) => files.includes(file);
const read = (file) => (has(file) ? readFileSync(path.join(root, file), 'utf8') : '');
const lines = (file) => read(file).trimEnd().split('\n').length;
const packageJson = (dir) => JSON.parse(read(path.posix.join(dir, 'package.json')) || '{}');

const rootPackage = packageJson('.');
const workspaces = Array.isArray(rootPackage.workspaces) ? rootPackage.workspaces : [];
const instructions = files.filter((file) => path.posix.basename(file) === 'AGENTS.md');
const skills = files.filter((file) =>
  /^\.(agents|github|claude)\/skills\/[^/]+\/SKILL\.md$/.test(file),
);
const docs = files.filter((file) => file.endsWith('.md'));

/** Runs `find` on every doc and prefixes each problem with the file it is in. */
const inDocs = (find) => docs.flatMap((file) => find(read(file), file).map((p) => `${file}: ${p}`));

function brokenLinks(text, file) {
  return [...text.matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)/g)]
    .map(([, link]) => link)
    .filter((link) => !existsSync(path.join(root, path.dirname(file), link)));
}

function brokenPaths(text) {
  return [...text.matchAll(/`([\w.@-]+(?:\/[\w.@-]+)*\/?)`/g)]
    .map(([, token]) => token)
    .filter(
      (token) => token.includes('/') && files.some((f) => f.startsWith(`${token.split('/')[0]}/`)),
    )
    .filter((token) => !existsSync(path.join(root, token)));
}

function brokenCommands(text) {
  return [...text.matchAll(/\bnpm (?:run ([\w:-]+)|(test|start)\b)([^`\n]*)/g)]
    .filter(([, script, alias, rest]) => {
      const workspace = rest.match(/-w ([\w@/-]+)/)?.[1];
      return !packageJson(workspace ?? '.').scripts?.[script ?? alias];
    })
    .map(([command]) => command.trim());
}

function skillProblems(file) {
  const text = read(file);
  const name = path.posix.basename(path.posix.dirname(file));
  const problems = [];
  if (!new RegExp(`^---\\n(?:.*\\n)*?name: ${name}\\n`).test(text))
    problems.push('name must match folder');
  if (!/^description: .{20,}/m.test(text)) problems.push('missing description');
  if (!/^## Done when$/m.test(text)) problems.push('missing "Done when" section');
  if (lines(file) > 60) problems.push('longer than 60 lines');
  return problems.map((problem) => `${file}: ${problem}`);
}

const missing = (list) => list.filter((file) => !has(file)).map((file) => `missing ${file}`);
const workflows = files.filter((file) => /^\.github\/workflows\/.*\.ya?ml$/.test(file)).map(read);

/** Each check returns a list of problems; an empty list passes. Keys are the IDs in docs/ai-readiness.md. */
const checks = {
  A1: () =>
    has('AGENTS.md') && lines('AGENTS.md') <= 80 ? [] : ['AGENTS.md missing or over 80 lines'],
  A2: () => missing(workspaces.map((dir) => `${dir}/AGENTS.md`)),
  A3: () =>
    instructions
      .map((file) => file.replace('AGENTS.md', 'CLAUDE.md'))
      .filter((file) => read(file).trim() !== '@AGENTS.md')
      .map((file) => `${file} must contain only @AGENTS.md`),
  A4: () => inDocs(brokenLinks),
  A5: () => inDocs(brokenPaths),
  A6: () => inDocs(brokenCommands),
  B1: () =>
    ['build', 'test', 'pull-request']
      .filter((topic) => !skills.some((file) => file.split('/')[2].includes(topic)))
      .map((topic) => `no skill for ${topic}`),
  B2: () => skills.flatMap(skillProblems),
  B3: () =>
    skills
      .filter((file) => !read('AGENTS.md').includes(file))
      .map((f) => `AGENTS.md does not list ${f}`),
  C1: () => (rootPackage.scripts?.verify ? [] : ['no root "verify" script']),
  C2: () =>
    workflows.some((text) => text.includes('npm run verify')) ? [] : ['CI does not run verify'],
  C3: () =>
    workspaces
      .filter((dir) => packageJson(dir).scripts?.test)
      .filter(
        (dir) => !files.some((f) => f.startsWith(`${dir}/`) && /\.(test|spec)\.tsx?$/.test(f)),
      )
      .map((dir) => `${dir} has a test script but no tests`),
  D1: () =>
    /"strict": true/.test(read('tsconfig.base.json') + read('tsconfig.json'))
      ? []
      : ['strict is off'],
  D2: () =>
    files.some((f) => /^eslint\.config\.\w+$/.test(f)) &&
    files.some((f) => f.startsWith('.prettierrc'))
      ? []
      : ['ESLint or Prettier config missing'],
  E1: () => [
    ...missing(['package-lock.json']),
    ...(rootPackage.engines?.node ? [] : ['engines.node not set']),
  ],
  E2: () =>
    files.some((f) => /^\.github\/pull_request_template\.md$/i.test(f))
      ? []
      : ['no pull request template'],
};

let failures = 0;
for (const [id, check] of Object.entries(checks)) {
  const problems = check();
  if (problems.length === 0) continue;
  failures++;
  console.log(`FAIL ${id}\n${problems.map((problem) => `  ${problem}`).join('\n')}`);
}
const total = Object.keys(checks).length;
console.log(`${total - failures}/${total} automated readiness checks pass`);
process.exit(failures ? 1 : 0);
