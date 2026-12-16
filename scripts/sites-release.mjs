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
assert(['package', 'verify'].includes(mode) && !extra.length && (mode === 'package' || !outputArg), 'Expected package [path.tar] or verify');

execFileSync(process.execPath, [join(root, 'scripts', 'build-sites.mjs')], {cwd: root, stdio: 'inherit'});
const settings = JSON.parse(await readFile(manifest, 'utf8'));
assert(typeof settings.project_id === 'string' && settings.project_id.trim(), 'Missing project_id: set SITES_PROJECT_ID to the intended owner-only Site ID');
assert(settings.capabilities?.includes('mcp') && !settings.static, 'Expected a server-backed MCP Site');

const bundle = await readFile(entry, 'utf8');
const {default: worker} = await import('data:text/javascript;base64,' + Buffer.from(bundle).toString('base64'));
assert.equal(typeof worker?.fetch, 'function');
const localMcpUrl = 'https://sites-verification.invalid/mcp';
const denied = await worker.fetch(new Request(localMcpUrl, {method: 'POST'}));
assert.equal(denied.status, 401, 'Local Worker must reject unauthenticated calls');
let id = 0;
async function call(method, params) {
  const requestId = ++id;
  const response = await worker.fetch(new Request(localMcpUrl, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'oai-authenticated-user-id': 'local-verification-fixture'},
    body: JSON.stringify({jsonrpc: '2.0', id: requestId, method, params}),
  }));
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.id, requestId);
  assert(!data.error, 'Local Worker returned an RPC error');
  return data.result;
}
const list = await call('tools/list');
assert.deepEqual(list.tools.map(t => t.name).sort(), ['citespool_health', 'read_x_post', 'search_x_posts']);
const health = await call('tools/call', {name: 'citespool_health', arguments: {}});
assert.equal(health.structuredContent?.tool, 'citespool_health');
assert.equal(health.structuredContent?.read, 'disabled', 'Local verification must not enable a data provider');

if (mode === 'package') {
  const output = resolve(outputArg || join(root, 'dist', 'sites-deploy.tar'));
  const temp = await mkdtemp(join(tmpdir(), 'citespool-sites-'));
  try {
    await Promise.all([mkdir(join(temp, '.openai')), mkdir(join(temp, 'dist', 'server'), {recursive: true})]);
    await Promise.all([copyFile(manifest, join(temp, members[0])), copyFile(entry, join(temp, members[1]))]);
    execFileSync('tar', ['-cf', output, '-C', temp, ...members]);
    const actual = execFileSync('tar', ['-tf', output], {encoding: 'utf8'}).trim().split('\n');
    assert.deepEqual(actual, members);
    console.log('Created and checked archive: ' + output);
  } finally {
    await rm(temp, {recursive: true, force: true});
  }
}
console.log('Local check passed: built manifest, Worker, MCP health, and tool list.');
console.log('Not run: online MCP health/read/search and ordinary ChatGPT plugin use.');
