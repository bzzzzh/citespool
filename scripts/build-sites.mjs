import {mkdir, readFile, writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const load=path=>readFile(new URL(path,root),'utf8');
const save=(path,data)=>writeFile(new URL(path,root),data);
const files=['src/provider.js','src/core.js','src/sites-worker.js'];
const [provider,core,worker]=await Promise.all(files.map(load));
const statements=[
 "import {parsePost, readPost, searchPosts, gatherEvidence} from './provider.js';",
 "import {makeClient} from './core.js';",
 "import {parsePost, readPost} from './provider.js';"
];
if(!core.includes(statements[0])||!worker.includes(statements[1])||!worker.includes(statements[2])) throw Error('Sites Worker import wiring changed');
const hosting=JSON.parse(await load('.openai/hosting.json'));
if(process.env.SITES_PROJECT_ID)hosting.project_id=process.env.SITES_PROJECT_ID;
await Promise.all(['dist/server/','dist/.openai/'].map(path=>mkdir(new URL(path,root),{recursive:true})));
await Promise.all([
 save('dist/server/index.js',[provider,core.replace(statements[0],''),worker.replace(statements[1],'').replace(statements[2],'')].join('\n')),
 save('dist/.openai/hosting.json',JSON.stringify(hosting)+'\n')
]);
