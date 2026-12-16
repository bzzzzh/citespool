import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {copyFile, mkdir, mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = join(root, 'dist', '.openai', 'hosting.json');
const entry = join(root, 'dist', 'server', 'index.js');
const members = ['.openai/hosting.json', 'dist/server/index.js'];
const [mode, outputArg, ...extra] = process.argv.slice(2);
assert(mode === 'package' && !extra.length, 'Expected package [path.tar]');

execFileSync(process.execPath, [join(root, 'scripts', 'build-sites.mjs')], {cwd: root, stdio: 'inherit'});
const settings = JSON.parse(await readFile(manifest, 'utf8'));
assert(typeof settings.project_id === 'string' && settings.project_id.trim(), 'Missing project_id: set SITES_PROJECT_ID to the intended owner-only Site ID');
assert(settings.capabilities?.includes('mcp') && !settings.static, 'Expected a server-backed MCP Site');

const output = resolve(outputArg || join(root, 'dist', 'sites-deploy.tar'));
const temp = await mkdtemp(join(tmpdir(), 'citespool-sites-'));
try {
  await Promise.all([mkdir(join(temp, '.openai')), mkdir(join(temp, 'dist', 'server'), {recursive: true})]);
  await Promise.all([copyFile(manifest, join(temp, members[0])), copyFile(entry, join(temp, members[1]))]);
  execFileSync('tar', ['-cf', output, '-C', temp, ...members]);
  const actual = execFileSync('tar', ['-tf', output], {encoding: 'utf8'}).trim().split('\n');
  assert.deepEqual(actual, members);
  console.log('Created deployment archive: ' + output);
} finally {
  await rm(temp, {recursive: true, force: true});
}
