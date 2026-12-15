import {makeClient} from './core.js';

const version='0.2.0-personal';
const protocol='2026-07-28';
const fixtureUrl='https://x.com/fixture/status/2130000000000000001';
const receipt=()=>globalThis.crypto.randomUUID();
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const closed=(a,allowed)=>object(a)&&Object.keys(a).every(k=>allowed.includes(k));
const define=(name,description,properties={},required=[])=>({name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:true,openWorldHint:name==='search_x_posts'}});
const toolList=[
 define('citespool_health','Return this CiteSpool build identity and its available data modes.'),
 define('read_x_test_fixture','Read the single built-in synthetic X-shaped fixture. Not a real X post. Use only for installation verification.',{url:{type:'string',enum:[fixtureUrl]}},['url']),
 define('search_x_posts','Search the public web index for candidate public X post links. Not a live X index; results do not contain post text.',{query:{type:'string',minLength:1,maxLength:100},limit:{type:'integer',minimum:1,maximum:6}},['query'])
];
const mcp=(value,isError=false)=>({content:[{type:'text',text:JSON.stringify(value)}],structuredContent:value,...(isError?{isError:true}:{})});
const maxBytes=16384;
async function boundedJson(req){
 const size=Number(req.headers.get('content-length'));
 if(size>maxBytes||!req.body)throw Error('invalid_body');
 const reader=req.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});let bytes=0,text='';
 for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBytes){await reader.cancel();throw Error('body_too_large');}text+=decoder.decode(value,{stream:true});}
 return JSON.parse(text+decoder.decode());
}
export function createWorker({fetch=globalThis.fetch}={}){
 const fixtures=makeClient();
 const indexed=makeClient({online:true,fetch});
 return {async fetch(req){
  if(new URL(req.url).pathname!=='/mcp')return json({error:'not_found'},404);
  if(req.method!=='POST')return json({error:'method_not_allowed'},405);
  // Sites injects this identity only after checking private visibility.
  if(!req.headers.get('oai-authenticated-user-id')?.trim())return json({error:'authentication_required'},401);
  let input;try{input=await boundedJson(req);}catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid request body'}},400);}
  const id=typeof input?.id==='string'||Number.isSafeInteger(input?.id)?input.id:null;
  const fail=(code,message)=>json({jsonrpc:'2.0',id,error:{code,message}});
  const ok=result=>json({jsonrpc:'2.0',id,result});
  if(!object(input)||input.jsonrpc!=='2.0'||id===null||typeof input.method!=='string')return fail(-32600,'Invalid Request');
  if(input.method==='server/discover')return ok({supportedVersions:[protocol],capabilities:{tools:{}},serverInfo:{name:'citespool-personal',version}});
  if(input.method==='tools/list')return ok({tools:toolList});
  if(input.method!=='tools/call')return fail(-32601,'Method not found');
  const {name,arguments:args={}}=input.params??{};
  const envelope={product:'CiteSpool',version,receipt_id:receipt(),tool:name};
  if(name==='citespool_health'&&closed(args,[]))return ok(mcp({...envelope,mode:'personal',read:'synthetic_fixture_only',search:'public_web_index',fixture_url:fixtureUrl,arbitrary_live_x_body:false}));
  if(name==='read_x_test_fixture'&&closed(args,['url'])&&args.url===fixtureUrl)return ok(mcp({...envelope,mode:'synthetic_fixture',result:await fixtures.read(args.url)}));
  if(name==='search_x_posts'&&closed(args,['query','limit'])){
   const result=await indexed.search(args.query,args.limit??3);
   return ok(mcp({...envelope,mode:'indexed_candidates_not_post_body',result},result.index_status!=='ok'));
  }
  return ok(mcp({...envelope,error:'unknown_tool_or_invalid_arguments'},true));
 }};
}
export default createWorker();
