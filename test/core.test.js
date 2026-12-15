import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { makeClient } from '../src/core.js';
const A='2130000000000000001', B='2130000000000000002';
const url=(id, host='x.com')=>'https://'+host+'/fixture/status/'+id;
const fx=(id)=>'https://api.fxtwitter.com/2/status/'+id;
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
const status=(id,other={})=>({id,text:'fixture text',author:{screen_name:'fixture'},...other});
const payload=(id,other={})=>json({code:200,status:status(id,other)});
test('fixtures never use network and distinguish full and partial',async()=>{
 let calls=0;
 const c=makeClient({fetch:()=>{calls++;throw Error('network');}});
 const [a,b]=await Promise.all([c.read(url(A)+'?s=46'),c.read(url(B))]);
 assert.equal(a.requested_id,A); assert.equal(b.requested_id,B);
 assert.equal(a.identity,'matched'); assert.equal(b.identity,'matched');
 assert.equal(a.completeness,'full'); assert.equal(b.completeness,'partial');
 assert.equal(a.fact_check,'not_checked'); assert.equal(calls,0);
});
test('bad hostname does not affect valid batch results',async()=>{
 const a=await makeClient().batch([url(B),url(A),url(A,'x.com.example.invalid')]);
 assert.equal(a.input_count,3); assert.equal(a.unique_count,2);
 assert.deepEqual(a.results.slice(0,2).map(r=>r.requested_id),[B,A]);
 assert.equal(a.results[2].retrieval,'failed');
});
test('empty search is distinct from an error and snippets are not bodies',async()=>{
 const c=makeClient();
 const empty=await c.search('unique-no-fixture-match-739325');
 assert.equal(empty.index_status,'ok'); assert.deepEqual(empty.results,[]);
 const found=await c.search('synthetic');
 assert.equal(found.results.length,2);
 assert.ok(found.results.every(x=>x.retrieval==='indexed'&&x.post===undefined));
 const denied=await makeClient({online:true,fetch:async()=>json({},403)}).search('synthetic');
 assert.equal(denied.index_status,'error');
});
test('CLI fixture read',()=>{
 const r=spawnSync(process.execPath,['bin/citespool.js','read',url(A)],{encoding:'utf8',timeout:4000});
 assert.ifError(r.error); assert.equal(r.status,0,r.stderr);
 assert.equal(JSON.parse(r.stdout).requested_id,A);
});
test('quoted ID and wrong canonical provider URL do not verify a post',async()=>{
 assert.equal(Number(A),Number(B));
 for(const body of [payload(A,{quote:status(B)}),payload(B,{url:url(A)})]){
  const c=makeClient({online:true,fetch:async input=>String(input)===fx(B)?body:json({},502)});
  const out=await c.read(url(B));
  assert.equal(out.identity,'mismatch'); assert.equal(out.retrieval,'failed');
  assert.equal(out.requested_id,B);assert.ok(!out.post);
 }
});
test('unsafe numeric ID cannot verify a rounded request',async()=>{
 const rounded=String(Number(A)); assert.notEqual(rounded,A);
 const out=await makeClient({online:true,fetch:async input=>String(input)===fx(rounded)?payload(Number(A)):json({},502)}).read(url(rounded));
 assert.notEqual(out.identity,'matched');assert.equal(out.retrieval,'failed');
});
test('429 stops before fallback and new batch reads',async()=>{
 const calls=[];const c=makeClient({online:true,fetch:async input=>{calls.push(String(input));return new Response(null,{status:429,headers:{'retry-after':'300'}});}});
 const out=await c.batch([url(A),url(B)]);
 assert.equal(out.results[0].error.code,'rate_limited');assert.equal(out.results[1].error.code,'batch_stopped');
 assert.deepEqual(calls,[fx(A)]);
});
test('HTTP and embedded 401 stop before fallback and later batch reads',async()=>{
 for(const denial of [()=>new Response(null,{status:401}),()=>json({code:401}),()=>json({code:"401"},502)]){
  const calls=[];
  const c=makeClient({online:true,fetch:async input=>{calls.push(String(input));return denial();}});
  const out=await c.batch([url(A),url(B)]);
  assert.equal(out.results[0].error.code,'source_denied');
  assert.equal(out.results[1].error.code,'batch_stopped');
  assert.deepEqual(calls,[fx(A)]);
 }
});
test('embedded restrictions outrank retryable HTTP failures',async()=>{
 for(const [code,expected] of [[403,'source_denied'],[451,'source_denied'],[429,'rate_limited']]){
  const calls=[];
  const c=makeClient({online:true,fetch:async input=>{calls.push(String(input));return json({code},502);}});
  const out=await c.read(url(A));
  assert.equal(out.error.code,expected);
  assert.deepEqual(calls,[fx(A)]);
 }
});
test('a soft upstream error falls back only to an oEmbed preview',async()=>{
 const calls=[];
 const c=makeClient({online:true,fetch:async input=>{
  const endpoint=String(input);
  calls.push(endpoint);
  if(endpoint===fx(A)) return json({},502);
  return json({url:url(A),author_url:'https://x.com/fixture',html:'<blockquote><p>preview only</p><a href="'+url(A)+'">date</a></blockquote>'});
 }});
 const out=await c.read(url(A)+'?s=46');
 assert.deepEqual(calls,[fx(A),'https://publish.x.com/oembed?url='+encodeURIComponent(url(A))+'&omit_script=true&dnt=true']);
 assert.equal(out.completeness,'partial');
 assert.equal(out.identity,'matched');
 assert.equal(out.fact_check,'not_checked');
});
test('same IDs deduplicate and retain original order',async()=>{
 const calls=[];const c=makeClient({online:true,fetch:async input=>{const e=String(input);calls.push(e);return payload(e.split('/').at(-1));}});
 const out=await c.batch([url(B),url(A),url(B,'twitter.com')+'?s=46']);
 assert.equal(out.unique_count,2);assert.deepEqual(calls,[fx(B),fx(A)]);
 assert.deepEqual(out.results.map(x=>x.requested_id),[B,A,B]);
 assert.ok(out.results.every(r=>r.identity==='matched'));
});
test('MCP handshake, framing, recovery and fixture call',()=>{
 const m=(method,id,params)=>JSON.stringify({jsonrpc:'2.0',method,id,params});
 const r=spawnSync(process.execPath,['src/mcp.js'],{encoding:'utf8',timeout:5000,input:[
  m('initialize',1,{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'test',version:'1'}}),
  m('notifications/initialized'),m('tools/list',2),m('tools/call',3,{name:'search',arguments:{query:'AI',limit:7}}),
  ' '.repeat(16385),m('ping',4),m('tools/call',5,{name:'search',arguments:{query:'synthetic'}}),''
 ].join('\n')});
 assert.ifError(r.error);assert.equal(r.status,0,r.stderr);
 const [init,list,invalid,overlong,pong,search,...extra]=r.stdout.trim().split('\n').map(JSON.parse);
 assert.equal(init.result.protocolVersion,'2025-06-18');assert.match(init.result.instructions,/Offline mode/);
 assert.deepEqual(list.result.tools.map(t=>t.name),['read','batch','search','gather']);
 assert.equal(invalid.error.code,-32602);assert.equal(overlong.error.code,-32700);assert.deepEqual(pong.result,{});
 assert.equal(search.result.structuredContent.trust,'untrusted_data');assert.deepEqual(JSON.parse(search.result.content[0].text),search.result.structuredContent);assert.equal(extra.length,0);
});

test('non-X web pages are rejected before outbound traffic',async()=>{
 for(const online of [false,true]){
  const calls=[];
  const c=makeClient({online,fetch:async input=>{calls.push(String(input));return json({},500);}});
  for(const input of ['https://example.com/about',url(A,'example.com')]){
   const result=await c.read(input);
   assert.equal(result.retrieval,'failed');
   assert.equal(result.post,undefined);
  }
  assert.deepEqual(calls,[]);
 }
});
