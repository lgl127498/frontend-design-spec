import {mkdir,copyFile,writeFile,readFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {afterCopy,directionsPage,installPanel,motionHeader,promptPanel} from './hosted.mjs';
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
 const paths=['polish-cases.js','motion-index.js','artwork.js','prompt-format.js','engineering.js','reference.js','audit.js','handoff.js','recommend.js','pages.css','page-kit.js','page-templates.js','library.css','compare.css','compare.js','search.js','catalog.js',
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
 // Build the public experience without changing the portable Skill.
 const source=file=>readFile(new URL(file,base),'utf8');
 const emit=(file,body)=>writeFile(join(folder,'gallery',file),body);
 const panel=html=>promptPanel(html.replace('href="library.html"','href="index.html"'));
 await emit('setup.js',installPanel(await source('setup.js')));
 const directions=await readFile(new URL('directions.tpl',import.meta.url),'utf8');
 for(const key of ['bean','post','tide']){
  const file='directions-'+key+'.html';
  await emit(file,instrument(promptPanel(directionsPage(directions,key,await source(file)))));
 }
 for(const name of ['field','polish']){
  const file=name+'.html';
  await emit(file,panel(afterCopy(await source(file),"$('dialog small')","$('dialog small').textContent='已复制'")));
 }
 for(const name of ['cases','pages']){
  await emit(name+'.html',instrument(panel(await source(name+'.html'))));
 }
 await emit('cases.js',afterCopy(await source('cases.js'),"$('status')","$('status').textContent='已复制修改指令'"));
 const studio=await source('pages.js');
 await emit('pages.js',afterCopy(studio,'status',"status.textContent=success", "field===$('prompt')"));
 const motion=afterCopy(await source('motion.html'),"$('msg')","$('msg').textContent='已复制'");
 await emit('motion.html',instrument(panel(motionHeader(motion))));
 await emit('library.js',afterCopy(await source('library.js'),"by('notice')","by('notice').textContent='指令已复制。'"));
 const gallery=promptPanel(await source('library.html'));
 const demoLink='<a href="../demo/PREVIEW.html" target="_blank" rel="noopener" class="small-link">完整报名示例 ↗</a>';
 await writeFile(join(folder,'gallery/index.html'),instrument(gallery.replace('<img src="../assets/lgl.svg" alt="LGL" width="38" height="38">','<a href="../index.html" aria-label="返回首页" style="display:flex;padding:0"><img src="../assets/lgl.svg" alt="LGL" width="38" height="38"></a>').replace('<div id="more">','<div id="more">'+demoLink+'<a class="small-link" href="../stats.html">统计与隐私</a>')));
 const stats=await readFile(new URL('stats.html',import.meta.url),'utf8');
 await writeFile(join(folder,'stats.html'),stats.replace('</head>', '<link rel="icon" href="assets/lgl.svg"></head>').replace('data-account=""','data-account="'+account+'"'));
 await mkdir(join(folder,'demo'),{recursive:true});
 await copyFile(new URL('../../examples/04-live-set/PREVIEW.html',import.meta.url),join(folder,'demo/PREVIEW.html'));
 await copyFile(new URL('../../docs/media/motion-cover.png',import.meta.url),join(folder,'images/cover.png'));
 const legacy=await readFile(new URL('../assets/style-library.html',base),'utf8');
 await writeFile(join(folder,'assets/style-library.html'),legacy.replaceAll('../ui-library/library.html','../gallery/index.html'));
 await writeFile(join(folder,'.nojekyll'),'');
 let home=await readFile(new URL('home.tpl',import.meta.url),'utf8');
 for(const name of ['motion.css','motion-index.js','base.js','extended.js']){
  const path=name==='motion-index.js'?new URL(name,base):new URL('motion/'+name,import.meta.url);
  const source=await readFile(path,'utf8');
  home=home.replace('/* '+name+' */',()=>source);
 }
 await writeFile(join(folder,'index.html'),instrument(home).replace('src="traffic.js"','src="gallery/traffic.js"'));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const out=fileURLToPath(new URL('../../dist/site/',import.meta.url));
 await buildSite(out);
 console.log(join(out,'index.html'));
}
