import assert from 'node:assert/strict';
import test from 'node:test';
import {createWorker} from '../src/sites-worker.js';
const url='https://example.invalid/mcp';
const fixture='https://x.com/fixture/status/2130000000000000001';
const request=(method,params={},auth=true)=>new Request(url,{method:'POST',headers:{...(auth?{'oai-authenticated-user-id':'fixture-owner'}:{}),'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:7,method,params})});
const call=(w,name,args)=>w.fetch(request('tools/call',{name,arguments:args})).then(x=>x.json());
test('Sites MCP private handshake, receipt, and synthetic X evidence',async()=>{
 let outbound=0;
 const w=createWorker({fetch:async()=>{outbound++;throw Error('unexpected');}});
 assert.equal((await w.fetch(request('server/discover',{},false))).status,401);
 const discover=await (await w.fetch(request('server/discover'))).json();
 assert.deepEqual(discover.result.supportedVersions,['2026-07-28']);
 const listed=await (await w.fetch(request('tools/list'))).json();
 assert.deepEqual(listed.result.tools.map(t=>t.name),['citespool_health','read_x_test_fixture','search_x_posts']);
 const h=(await call(w,'citespool_health',{})).result.structuredContent;
 assert.equal(h.arbitrary_live_x_body,false);
 assert.match(h.receipt_id,/^[a-f0-9-]{36}$/);
 const sample=(await call(w,'read_x_test_fixture',{url:fixture})).result.structuredContent;
 assert.equal(sample.mode,'synthetic_fixture');
 assert.equal(sample.result.post.url,fixture);
 assert.match(sample.result.post.text,/citing evidence/);
 assert.notEqual(h.receipt_id,sample.receipt_id);
 for(const url of ['https://example.com','https://x.com/person/status/12345']){
  assert.equal((await call(w,'read_x_test_fixture',{url})).result.isError,true);
 }
 assert.equal((await call(w,'search_x_posts',{query:'password'})).result.isError,true);
 assert.equal(outbound,0);
});
test('personal search returns indexed X candidates, never page snippets',async()=>{
 const w=createWorker({fetch:async(input,init)=>{
  assert.equal(input,'https://mcp.parallel.ai/mcp');
  const body=JSON.parse(init.body);
  assert.deepEqual(body.params.arguments.search_queries,['site:x.com OpenAI Codex Windows']);
  return new Response(JSON.stringify({jsonrpc:'2.0',id:1,result:{structuredContent:{results:[
   {url:'https://example.com/about',excerpt:'do not expose'},
   {url:'https://x.com/openai/status/12345',excerpt:'not a post body'}
  ]}}}),{headers:{'content-type':'application/json'}});
 }});
 const resp=(await call(w,'search_x_posts',{query:'OpenAI Codex Windows'})).result;
 assert.equal(resp.isError,undefined);
 assert.deepEqual(resp.structuredContent.result.results.map(x=>x.url),['https://x.com/openai/status/12345']);
 assert.equal(resp.structuredContent.result.results[0].post,undefined);
 assert.doesNotMatch(JSON.stringify(resp),/not a post body|do not expose/);
});
