#!/usr/bin/env node
import {makeClient} from '../src/core.js';
const help=`CiteSpool 0.1.0 — public X evidence, not fact-checking
Usage: citespool [--online] read <X status URL>
       citespool [--online] search <quoted public keywords> [--limit N]
       citespool [--online] gather <quoted public keywords> [--limit N]
       citespool [--online] batch <X status URL> ...
Default: offline synthetic fixtures. --online runs configured public providers; requests can be denied, delayed or limited. Do not send private terms.\n`;
const args=process.argv.slice(2);
if(!args.length||args[0]==='--help'||args[0]==='-h'){process.stdout.write(help);process.exit(0);}
const online=args[0]==='--online';if(online)args.shift();
const command=args.shift(),client=makeClient({online});
let res,limit;
if(['search','gather'].includes(command)&&args.length===3&&args[1]==='--limit'&&/^\d{1,2}$/.test(args[2]))limit=Number(args.pop()),args.pop();
if(command==='read'&&args.length===1)res=await client.read(args[0]);
else if(command==='batch'&&args.length>=1&&args.length<=10)res=await client.batch(args);
else if(['search','gather'].includes(command)&&args.length===1)res=await client[command](args[0],limit);
else{process.stderr.write(help);process.exit(2);}
process.stdout.write(JSON.stringify(res,null,2)+'\n');
if(res.error)process.exitCode=1;
