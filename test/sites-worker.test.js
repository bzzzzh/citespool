import assert from 'node:assert/strict';
import test from 'node:test';
import {createWorker} from '../src/sites-worker.js';
const url='https://example.invalid/mcp';
const id='2130000000000000001', link='https://x.com/fixture/status/'+id;
const enabled={CITESPOOL_PRIVATE_FX_READ:'1'};
const request=(method,params={},auth=true)=>new Request(url,{method:'POST',headers:{...(auth?{'oai-authenticated-user-id':'fixture-owner'}:{}),'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:7,method,params})});
const call=(w,name,args,env)=>w.fetch(request('tools/call',{name,arguments:args}),env).then(x=>x.json());
const data=(id)=>({code:200,status:{id,text:'Example source material for a unit test only',author:{screen_name:'fixture'}}});
test('owner-private Sites read uses the same FxEmbed exact-ID route, never forwards auth, and labels coverage',async()=>{
 let outbound=0;
 const w=createWorker({fetch:async(input,init)=>{
  outbound++;
  assert.equal(input,'https://api.fxtwitter.com/2/status/'+id);
  assert.equal(init.redirect,'manual');
  assert.match(init.headers['user-agent'],/CiteSpool/);
  assert.deepEqual(Object.keys(init.headers).sort(),['accept','user-agent']);
  return Response.json(data(id));
 }});
 assert.equal((await w.fetch(request('server/discover',{},false))).status,401);
 const discover=await (await w.fetch(request('server/discover'))).json();
 assert.deepEqual(discover.result.supportedVersions,['2026-07-28']);
 const listed=await (await w.fetch(request('tools/list'))).json();
 assert.deepEqual(listed.result.tools.map(t=>t.name),['citespool_health','read_x_post','search_x_posts']);
 const health=(await call(w,'citespool_health',{},enabled)).result.structuredContent;
 assert.equal(health.read,'fxembed_public_post');
 assert.match(health.receipt_id,/^[a-f0-9-]{36}$/);
 const disabled=(await call(w,'read_x_post',{url:link,include_diagnostics:true})).result.structuredContent;
 assert.equal(disabled.status,'provider_disabled');
 const invalid=(await call(w,'read_x_post',{url:'https://example.com/about',include_diagnostics:true},enabled)).result.structuredContent;
 assert.equal(invalid.status,'invalid_x_url');
 assert.equal(outbound,0);
 const rendered=(await call(w,'read_x_post',{url:link+'?tracking=ignore'},enabled)).result;
 assert.deepEqual(rendered.content,[{type:'text',text:'@fixture\n\nExample source material for a unit test only\n\n[原帖 / Original post]('+link+')'}]);
 assert.equal(rendered.structuredContent,undefined);
 assert.doesNotMatch(JSON.stringify(rendered),/receipt_id|provider_url|version|attempts/);
 assert.equal(outbound,1);
 const debug=(await call(w,'read_x_post',{url:link,include_diagnostics:true},enabled)).result;
 assert.equal(debug.content.length,2);
 assert.equal(JSON.parse(debug.content[1].text).receipt_id,debug.structuredContent.receipt_id);
 assert.equal(JSON.parse(debug.content[1].text).untrusted_post_text,undefined);
});
test('wrong IDs and provider denials, redirects or outages stop without a fallback',async()=>{
 const cases=[
  [()=>Response.json(data('2130000000000000002')),'identity_mismatch'],
  [()=>new Response(null,{status:403}),'source_denied'],
  [()=>new Response(null,{status:429}),'rate_limited'],
  [()=>new Response(null,{status:302,headers:{location:'https://example.invalid/'}}),'source_redirect'],
  [()=>new Response(null,{status:502}),'source_unavailable'],
  [()=>Response.json({...data(id),status:{...data(id).status,truncated:true}}),'post_retrieved'],
 ];
 for(const [mock,status] of cases){
  let outbound=0;
  const w=createWorker({fetch:async()=>{outbound++;return mock();}});
  const response=(await call(w,'read_x_post',{url:link,include_diagnostics:true},enabled)).result;
 const r=response.structuredContent;
  assert.equal(r.status,status);
  assert.equal(outbound,1);
  if(status==='post_retrieved'){assert.equal(r.coverage,'excerpt');assert.match(response.content[0].text,/Text may be incomplete/);}
  else assert.equal(r.untrusted_post_text,undefined);
 }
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
 const args={query:'OpenAI Codex Windows'};
 const resp=(await call(w,'search_x_posts',args)).result;
 assert.equal(resp.isError,undefined);
 assert.match(resp.content[0].text,/Candidate links/);
 assert.match(resp.content[0].text,/https:\/\/x.com\/openai\/status\/12345/);
 assert.equal(resp.structuredContent,undefined);
 assert.doesNotMatch(JSON.stringify(resp),/not a post body|do not expose|receipt_id|version|fact_check/);
 const diagnostic=(await call(w,'search_x_posts',{...args,include_diagnostics:true})).result;
 assert.equal(diagnostic.structuredContent.result.results[0].url,'https://x.com/openai/status/12345');
 assert.match(diagnostic.structuredContent.receipt_id,/^[a-f0-9-]{36}$/);
});
test('default errors contain no integration diagnostics',async()=>{
 const w=createWorker({fetch:async()=>new Response(null,{status:503})});
 const responses=await Promise.all([
  call(w,'read_x_post',{url:'https://example.com'},enabled),
  call(w,'read_x_post',{url:link},enabled),
  call(w,'search_x_posts',{query:'site:x.com example'},enabled)
 ]);
 for(const {result} of responses){
  assert.equal(result.isError,true);
  assert.equal(result.structuredContent,undefined);
  assert.doesNotMatch(JSON.stringify(result),/receipt_id|provider_url|version|attempts|schema_version/);
 }
});
