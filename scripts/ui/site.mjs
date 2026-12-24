import {mkdir,copyFile,writeFile,readFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {base,catalog} from '../../skills/frontend-design-spec/scripts/find-ui.mjs';

// Publish only the built-in gallery and the explicitly selected public demo.
export async function buildSite(folder,config){
 const {account}=config??JSON.parse(await readFile(new URL('traffic-config.json',import.meta.url),'utf8'));
 if(account&&!/^[a-z0-9][a-z0-9-]{0,60}$/.test(account))throw Error('Invalid analytics account');
 const instrument=html=>html.replace('</head>', '<script data-account="'+account+'" src="traffic.js"></script></head>');
 const {items,groups}=await catalog();
 const sheets=JSON.parse(await readFile(new URL('sheets.json',base),'utf8'));
 async function copy(path,name){
  const src=new URL(path,base);
  if(!src.href.startsWith(new URL('../',base).href)||!/^[a-zA-Z0-9._/-]+$/.test(name)||name.includes('..'))throw Error('Invalid site asset');
  const target=join(folder,name);
  await mkdir(join(target,'..'),{recursive:true});
  await copyFile(src,target);
 }
 const paths=['cases.js','artwork.js','setup.js','prompt-format.js','engineering.js','reference.js','audit.js','handoff.js','recommend.js','pages.css','pages.js','page-kit.js','page-templates.js','library.css','library.js','compare.css','compare.js','search.js','catalog.js',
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
 await copyFile(new URL('traffic.js',import.meta.url),join(folder,'gallery/traffic.js'));
 const workspace=await readFile(new URL('workspace.html',base),'utf8');
 await writeFile(join(folder,'gallery/workspace.html'),instrument(workspace));
 const gallery=await readFile(new URL('library.html',base),'utf8');
 const cases=await readFile(new URL('cases.html',base),'utf8');
 await writeFile(join(folder,'gallery/cases.html'),instrument(cases.replace('href="library.html"','href="index.html"')));
 const studio=await readFile(new URL('pages.html',base),'utf8');
 await writeFile(join(folder,'gallery/pages.html'),instrument(studio.replace('href="library.html"','href="index.html"')));
 const demoLink='<a href="../demo/PREVIEW.html" target="_blank" rel="noopener" class="small-link">完整报名示例 ↗</a>';
 await writeFile(join(folder,'gallery/index.html'),instrument(gallery.replace('<div id="more">','<div id="more">'+demoLink+'<a class="small-link" href="../stats.html">统计与隐私</a>')));
 const stats=await readFile(new URL('stats.html',import.meta.url),'utf8');
 await writeFile(join(folder,'stats.html'),stats.replace('data-account=""','data-account="'+account+'"'));
 await mkdir(join(folder,'demo'),{recursive:true});
 await copyFile(new URL('../../examples/04-live-set/PREVIEW.html',import.meta.url),join(folder,'demo/PREVIEW.html'));
 await copyFile(new URL('../../docs/media/studio-zh.png',import.meta.url),join(folder,'images/cover.png'));
 const legacy=await readFile(new URL('../assets/style-library.html',base),'utf8');
 await writeFile(join(folder,'assets/style-library.html'),legacy.replaceAll('../ui-library/library.html','../gallery/index.html'));
 await writeFile(join(folder,'.nojekyll'),'');
 await writeFile(join(folder,'index.html'),`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<title>Frontend Design Spec · 组件图鉴</title>
<meta property="og:title" content="Frontend Design Spec · 100 款交互样件">
<meta property="og:description" content="试用 13 种交互场景和 100 款组件，导出原型、设计规格和修改指引。">
<meta property="og:image" content="https://lgl127498.github.io/frontend-design-spec/images/cover.png">
<meta name="twitter:card" content="summary_large_image"><meta name="viewport" content="width=device-width,initial-scale=1">
<a href="gallery/index.html">打开组件图鉴</a> · <a href="gallery/pages.html">挑选页面方案</a> · <a href="demo/PREVIEW.html">试用完整报名页</a>
<script>
const params=new URLSearchParams(location.search);
const studio=['ids','scene','flow','view','options'].some(key=>params.has(key))||params.get('compare')==='design';
location.replace((studio?'gallery/pages.html':'gallery/index.html')+location.search+location.hash);
</script></html>`);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const out=fileURLToPath(new URL('../../dist/site/',import.meta.url));
 await buildSite(out);
 console.log(join(out,'index.html'));
}
