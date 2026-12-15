import {parsePost, readPost, searchPosts, gatherEvidence} from './provider.js';

const base={schema_version:'1',fact_check:'not_checked'};
const maxBatch=10;
const A='2130000000000000001', B='2130000000000000002';
const mock={
 [A]:{text:'A synthetic post about citing evidence. No real person or post is represented.',coverage:'post_body'},
 [B]:{text:'This synthetic preview intentionally omits the rest.',coverage:'excerpt'}
};
const nowISO=()=>new Date().toISOString();
function identify(input){
 if(typeof input!=='string'||input.length>2048)throw new Error('invalid_url');
 const id=parsePost(input),url=new URL(input.trim());
 return {id,url:'https://x.com'+url.pathname.replace(/\/$/,'')};
}
const codeOf=(err,fallback)=>typeof err?.code==='string'&&/^[A-Z0-9_]{1,48}$/i.test(err.code)?err.code.toLowerCase():fallback;
const mismatch=(err)=>err?.attempts?.some(x=>x?.category==='identity_mismatch')||codeOf(err)==='identity_mismatch';
const coverage=(c)=>c==='post_body'?'full':c==='excerpt'?'partial':'unknown';
function found(post,id,at,mode){
 return {...base,mode,operation:'read',retrieval:'read',identity:'matched',completeness:coverage(post.coverage),completeness_basis:post.coverage,requested_id:id,provider:post.source,observed_at:at,post:{id,url:post.url,author:post.author??null,created_at:post.created_at??null,text:post.text}};
}
function failed(mode,operation,code,id,identity='unverified'){
 return {...base,mode,operation,retrieval:'failed',identity,completeness:'none',...(id?{requested_id:id}:{}),error:{code}};
}
function indexed(mode,row,at){
 try{
  const {id,url}=identify(row?.url);if(row.post_id&&row.post_id!==id)return null;
  return {...base,mode,operation:'search',url,requested_id:id,retrieval:'indexed',identity:'unverified',completeness:'none',observed_at:at};
 }catch{return null;}
}
const queryValid=q=>typeof q==='string'&&q.length<=100&&/^[\p{L}\p{M}\p{N} #@+._-]+$/u.test(q.trim())&&q.trim().length>0&&!/\d{9,}|\S@\S+\.|api[-_ ]?key|password|bearer|token\s*[:=]/iu.test(q);
const isLimit=(n,max)=>Number.isInteger(n)&&n>=1&&n<=max;
const unique=(xs)=>[...new Map(xs.map(x=>[x.requested_id,x])).values()];
const stopCodes=new Set(['rate_limited','source_denied','access_restricted','source_redirect','search_denied','search_rate_limited']);
export function makeClient({online=false,fetch=globalThis.fetch,now=nowISO}={}){
 const mode=online?'online':'fixture';
 async function read(input){
  let target;try{target=identify(input);}catch{return failed(mode,'read','invalid_url');}
  const {id,url}=target;
  if(!online){
   const p=mock[id];
   return p?found({...p,source:'synthetic-fixture',url:'https://x.com/fixture/status/'+id,author:{handle:'fixture',name:'Synthetic fixture'},created_at:null},id,now(),mode):failed(mode,'read','fixture_not_found',id);
  }
  try{
   const p=await readPost(url,fetch);
   if(p.post_id!==id)return failed(mode,'read','identity_mismatch',id,'mismatch');
   return found(p,id,now(),mode);
  }catch(err){const code=codeOf(err,'provider_error'),different=mismatch(err);return failed(mode,'read',stopCodes.has(code)?code:different?'identity_mismatch':code,id,different?'mismatch':'unverified');}
 }
 async function search(query,limit=3){
  const context={...base,mode,operation:'search',index:online?'parallel-public-web':'synthetic-fixture',index_coverage:'not_exhaustive'};
  if(!queryValid(query)||!isLimit(limit,6))return {...context,index_status:'error',results:[],error:{code:'invalid_search'}};
  const at=now();
  try{
   const xs=online?(await searchPosts({query,limit},fetch)).results:Object.keys(mock).filter(id=>mock[id].text.toLowerCase().includes(query.trim().toLowerCase())).map(id=>({url:'https://x.com/fixture/status/'+id}));
   if(!Array.isArray(xs))return {...context,index_status:'error',results:[],error:{code:'invalid_response'}};
   return {...context,index_status:'ok',observed_at:at,results:unique(xs.map(r=>indexed(mode,r,at)).filter(Boolean)).slice(0,limit)};
  }catch(err){return {...context,index_status:'error',observed_at:at,results:[],error:{code:codeOf(err,'provider_error')}};}
 }
 async function batch(urls){
  const result={...base,mode,operation:'batch',input_count:Array.isArray(urls)?urls.length:0,unique_count:0,results:[]};
  if(!Array.isArray(urls)||!isLimit(urls.length,maxBatch))return {...result,error:{code:'invalid_batch'}};
  const seen=new Map();let stopped=false;
  for(let input_index=0;input_index<urls.length;input_index++){
   const input=urls[input_index];let id;
   try{id=identify(input).id;}catch{result.results.push({input_index,...failed(mode,'read','invalid_url')});continue;}
   if(!seen.has(id)){
    const row=stopped?failed(mode,'read','batch_stopped',id):await read(input);
    seen.set(id,row);if(stopCodes.has(row.error?.code))stopped=true;
   }
   result.results.push({input_index,...seen.get(id)});
  }
  return {...result,unique_count:seen.size};
 }
 async function gather(query,limit=6){
  const context={...base,mode,operation:'gather',index:online?'parallel-public-web':'synthetic-fixture',index_coverage:'not_exhaustive'};
  if(!queryValid(query)||!isLimit(limit,10))return {...context,index_status:'error',candidate_count:0,results:[],error:{code:'invalid_search'}};
  if(!online){
   const candidates=(await search(query,Math.min(limit,6))).results;
   const results=candidates.length?(await batch(candidates.map(r=>r.url))).results:[];
   return {...context,index_status:'ok',candidate_count:candidates.length,results};
  }
  try{
   const g=await gatherEvidence({query,limit},fetch),at=now();
   if(!Array.isArray(g.evidence))return {...context,index_status:'error',candidate_count:0,results:[],error:{code:'invalid_response'}};
   const results=g.evidence.map((r,index)=>{
    const row=indexed(mode,r,at);
    const id=row?.requested_id;
    if(!id)return {input_index:index,...failed(mode,'read','invalid_response')};
    if(!['post_body','excerpt'].includes(r.status)||typeof r.untrusted_post_text!=='string'){
     return {input_index:index,...failed(mode,'read',r.status==='identity_mismatch'?'identity_mismatch':r.error_code?codeOf({code:r.error_code},'provider_error'):codeOf({code:r.status},'provider_error'),id,r.status==='identity_mismatch'?'mismatch':'unverified'),url:row.url};
    }
    const effective=r.clipped?'excerpt':r.upstream_coverage==='unknown'?'unknown':r.status;
    return {input_index:index,...found({source:r.source,url:row.url,author:r.author,created_at:r.created_at,text:r.untrusted_post_text,coverage:effective},id,at,mode)};
   });
   return {...context,index_status:'ok',candidate_count:results.length,results};
  }catch(err){return {...context,index_status:'error',candidate_count:0,results:[],error:{code:codeOf(err,'provider_error')}};}
 }
 return Object.freeze({read,search,batch,gather});
}
