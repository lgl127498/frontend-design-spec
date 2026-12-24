import {readFile,writeFile} from 'node:fs/promises';
const source=path=>readFile(new URL(path,import.meta.url),'utf8');
const ui='../../../skills/frontend-design-spec/ui-library/';
let html=await source('viewer.tpl');
for(const name of ['base.js','extended.js','viewer.js','motion.css',ui+'motion-index.js']){
 const content=await source(name);
 const token='/* '+name.split('/').at(-1)+' */';
 if(!html.includes(token))throw Error('Missing template slot for '+name);
 html=html.replace(token,()=>content);
}
await writeFile(new URL(ui+'motion.html',import.meta.url),html);
