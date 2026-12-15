import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const files=path=>readdirSync(new URL(path,root)).sort();

test('account guidance package is unbound and excludes deployment/auth configuration',()=>{
  assert.deepEqual(files('./'),['README.md','plugin.json','skills','test']);
  const manifest=JSON.parse(read('plugin.json'));
  assert.deepEqual(manifest,{$schema:'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    name:'citespool-research',version:'0.1.0',
    description:'Private guidance template for finding public X posts and composing source-grounded research briefs.'});
  assert.deepEqual(files('skills/'),['citespool-research']);
  assert.deepEqual(files('skills/citespool-research/'),['SKILL.md']);
  assert.deepEqual(files('test/'),['package-layout.test.mjs']);
});

test('bundled bilingual skill describes natural routing and keeps evidence separate',()=>{
  const s=read('skills/citespool-research/SKILL.md');
  const m=s.match(/^---\r?\nname: ([-a-z0-9]+)\r?\ndescription: ([^\r\n]+)\r?\n---(?:\r?\n)/);
  assert.ok(m);assert.equal(m[1],'citespool-research');
  assert.match(m[2],/public X/);assert.match(m[2],/目标/);
  for(const rule of ['Read a post','Find on X','What does this mean for my goal?',
    'original public post first','available, authorized','indexed snippet is not the body',
    'keep any goal or personal context in the conversation','never auto-send','synthetic demonstration'])
    assert.ok(s.toLowerCase().includes(rule.toLowerCase()),'Missing '+rule);
  assert.doesNotMatch(s,/https?:\/\/|plugin_asdk_app[0-9a-z_]+|appgprj_[0-9a-z]+|Bearer [\w.-]+/i);
  assert.match(read('README.md'),/neither installs a plugin nor exposes new tools/);
  assert.match(read('README.md'),/Do not guess its internal format/);
  assert.match(read('README.md'),/End users run no command/);
});
