// Compare only the reviewer-selected invariants in two matching runtime snapshots.
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
export function checkStyle(before,after){
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(!same(before.viewport,after.viewport)||before.reducedMotion!==after.reducedMotion||before.scope!==after.scope)throw Error('Use matching viewport, pixel ratio, motion preference and scope');
 if(!before.items?.length||before.items.length!==after.items?.length)throw Error('Use the same non-empty target list');
 const differences=[],unverified=[];
 let compared=0;
 for(const [i,a] of before.items.entries()){
  const b=after.items[i];
  if(a.selector!==b.selector||a.pseudo!==b.pseudo)throw Error('Mismatched targets');
  const target=a.selector+a.pseudo;
  if(!a.samples.length)unverified.push({target,reason:'missing baseline'});
  if(a.samples.length!==b.samples.length)differences.push({target,property:'count',before:a.samples.length,after:b.samples.length});
  // Optional geometric checks. A fully framed box may still be occluded.
  if(!same(a.retain??{},b.retain??{}))throw Error('Mismatched retention criteria');
  for(const [name,fraction] of Object.entries(a.retain??{})){
   if(!['width','height','inView'].includes(name)||!Number.isFinite(fraction)||fraction<=0||fraction>1||a.pseudo)throw Error('Invalid retention criteria');
   for(const x of [...a.samples,...b.samples]){
    if(x.box?.length!==4||!x.box.every(Number.isFinite))throw Error('Missing measured box');
   }
   if(name==='inView'){
    const count=list=>list.filter(({shown,box:[x,y,w,h]})=>shown&&x>=0&&y>=0&&x+w<=before.viewport[0]&&y+h<=before.viewport[1]).length;
    const start=count(a.samples),end=count(b.samples);
    if(!start)unverified.push({target,reason:'no fully framed baseline'});
    if(end<start*fraction)differences.push({target,property:name,before:start,after:end,fraction});
   }else{
    const index=name==='width'?2:3;
    a.samples.forEach((x,j)=>{
     const y=b.samples[j];
     if(y&&x.shown&&y.shown&&y.box[index]<x.box[index]*fraction)differences.push({target,index:j,property:name,before:x.box[index],after:y.box[index],fraction});
    });
   }
  }
  a.samples.forEach((x,j)=>{
   const y=b.samples[j];
   if(!y)return;
   const ref={target,index:j};
   if(x.shown!==y.shown)differences.push({...ref,property:'shown',before:x.shown,after:y.shown});
   if(!x.shown||!y.shown){unverified.push({...ref,reason:'not visible in both samples'});return}
   const keys=Object.keys(x.style);
   if(!same(keys.sort(),Object.keys(y.style).sort()))throw Error('Mismatched style properties');
   compared++;
   for(const property of keys){
    if(x.style[property]!==y.style[property])differences.push({...ref,property,before:x.style[property],after:y.style[property]});
   }
  });
 }
 return {compared,differences,unverified,matched:compared>0&&!differences.length&&!unverified.length};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const files=process.argv.slice(2);
 if(files.length!==2)throw Error('Usage: node check-style.mjs before.json after.json');
 const report=checkStyle(...await Promise.all(files.map(async f=>JSON.parse(await readFile(f,'utf8')))));
 console.log(JSON.stringify(report,null,2));
 if(!report.matched)process.exitCode=1;
}
