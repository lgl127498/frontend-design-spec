// Public GitHub totals only. No individual visitors, usernames or download URLs.
import {pathToFileURL} from 'node:url';
const repo='lgl127498/frontend-design-spec';
const resource='https://api.github.com/repos/'+repo;
const branch='metrics';
const token=process.env.GITHUB_TOKEN;
async function request(path,options={}){
 const response=await fetch(resource+path,{...options,headers:{
  'Accept':'application/vnd.github+json','User-Agent':'frontend-design-spec-stats',
  ...(token?{Authorization:'Bearer '+token}:{}),
  ...(options.body?{'Content-Type':'application/json'}:{})
 }});
 if(!response.ok)throw Error('GitHub '+response.status+' '+path);
 return response.json();
}
export function snapshot(info,releases,now=new Date()){
 const assets=releases.filter(r=>!r.draft).flatMap(r=>r.assets).filter(a=>a.name.endsWith('-skill.zip'));
 if(!assets.length||[info.stargazers_count,info.forks_count,...assets.map(a=>a.download_count)].some(n=>!Number.isSafeInteger(n)||n<0))throw Error('Incomplete public counts');
 return {date:now.toISOString().slice(0,10),stars:info.stargazers_count,forks:info.forks_count,
  downloads:assets.reduce((sum,a)=>sum+a.download_count,0),packages:assets.length};
}
export function appendDaily(rows,row){
 if(!Array.isArray(rows)||rows.some(r=>!/^\d{4}-\d\d-\d\d$/.test(r.date)))throw Error('Invalid history');
 return [...rows.filter(r=>r.date!==row.date),row].sort((a,b)=>a.date.localeCompare(b.date));
}
async function main(){
 const info=await request('');
 const releases=[];
 for(let page=1;;page++){
  const data=await request('/releases?per_page=100&page='+page);
  releases.push(...data);
  if(data.length<100)break;
 }
 const row=snapshot(info,releases);
 console.log(JSON.stringify(row));
 if(!process.argv.includes('--publish'))return;
 if(!token||process.env.GITHUB_REPOSITORY!==repo||process.env.GITHUB_REF!=='refs/heads/main')throw Error('Publish from the original main workflow only');
 const file=await request('/contents/daily.json?ref='+branch);
 const rows=JSON.parse(Buffer.from(file.content,'base64').toString());
 const next=appendDaily(rows,row);
 if(JSON.stringify(rows)===JSON.stringify(next))return;
 await request('/contents/daily.json',{method:'PUT',body:JSON.stringify({
  branch,sha:file.sha,message:'Public GitHub totals for '+row.date,
  content:Buffer.from(JSON.stringify(next,null,2)+'\n').toString('base64')
 })});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
