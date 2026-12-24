import {readFile,writeFile} from 'node:fs/promises';
const source=path=>readFile(new URL(path,import.meta.url),'utf8');
const ui='../../../skills/frontend-design-spec/ui-library/';
const brand=(await source(ui+'../assets/lgl.svg')).trim();
const favicon='<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,'+Buffer.from(brand).toString('base64')+'">';
let html=(await source('viewer.tpl')).replace('<!-- brand -->',brand).replace('<!-- favicon -->',favicon);
for(const name of ['base.js','extended.js','viewer.js','motion.css',ui+'motion-index.js']){
 const content=await source(name);
 const token='/* '+name.split('/').at(-1)+' */';
 if(!html.includes(token))throw Error('Missing template slot for '+name);
 html=html.replace(token,()=>content);
}
await writeFile(new URL(ui+'motion.html',import.meta.url),html);
