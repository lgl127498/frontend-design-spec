import {mkdir,copyFile,writeFile,readFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {base,catalog} from '../../skills/frontend-design-spec/scripts/find-ui.mjs';

// Only distribute files reachable from the built-in gallery. Do not crawl projects.
export async function buildSite(folder){
 const {items,groups}=await catalog();
 const sheets=JSON.parse(await readFile(new URL('sheets.json',base),'utf8'));
 async function copy(path,name){
  const src=new URL(path,base);
  if(!src.href.startsWith(new URL('../',base).href)||!/^[a-zA-Z0-9._/-]+$/.test(name)||name.includes('..'))throw Error('Invalid site asset');
  const target=join(folder,name);
  await mkdir(join(target,'..'),{recursive:true});
  await copyFile(src,target);
 }
 const paths=['library.css','library.js','compare.css','compare.js','workspace.html','search.js','catalog.js',
  ...items.flatMap(x=>[x.preview,x.mobilePreview,x.source]),...groups.map(g=>g.comparison),
  ...Object.values(sheets).flatMap(devices=>Object.values(devices).flat().map(s=>s.image))];
 for(const file of paths)await copy(file,'gallery/'+file);
 for(const g of groups)await copy(g.comparison,'images/'+g.key+'/compare.png');
 for(const v of items){
  await copy(v.preview,'images/'+v.component+'/'+v.code+'.png');
  await copy(v.mobilePreview,'images/'+v.component+'/'+v.code+'-mobile.png');
 }
 await copy('../assets/lgl.svg','assets/lgl.svg');
 await copy('../LICENSE','LICENSE');
 await copy('library.html','gallery/index.html');
 const legacy=await readFile(new URL('../assets/style-library.html',base),'utf8');
 await writeFile(join(folder,'assets/style-library.html'),legacy.replaceAll('../ui-library/library.html','../gallery/index.html'));
 await writeFile(join(folder,'.nojekyll'),'');
 await writeFile(join(folder,'index.html'),`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<title>组件图鉴</title><meta name="viewport" content="width=device-width,initial-scale=1">
<a href="gallery/index.html">打开组件图鉴</a>
<script>location.replace("gallery/index.html"+location.search+location.hash)</script></html>`);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const out=fileURLToPath(new URL('../../dist/site/',import.meta.url));
 await buildSite(out);
 console.log(join(out,'index.html'));
}
