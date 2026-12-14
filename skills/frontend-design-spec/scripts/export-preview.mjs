import {readFile,writeFile} from 'node:fs/promises';
import {existsSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {base,catalog,resolveIds,prompt} from './find-ui.mjs';

const read=path=>readFile(new URL(path,base),'utf8');
export async function preview(codes,phone=false){
 const {items}=await catalog();
 const chosen=[];
 for(const code of codes){
  const {matched}=resolveIds(items,code);
  const v=matched[0];
  if(!v||!([v.id,v.code,v.code.replace(/^([A-Z])0/,'$1')].includes(code.toUpperCase())))throw Error('无法识别编号 '+code);
  if(!chosen.includes(v))chosen.push(v);
 }
 if(!chosen.length)throw Error('请提供样式编号');
 const samples=await Promise.all(chosen.map(async v=>({
  id:v.id,code:v.code,name:v.name,scene:v.scene,tradeoff:v.tradeoff,mobile:v.mobile,
  command:prompt([v],'edit'),html:await read(v.source)
 })));
 const fallback=await Promise.all(chosen.map(async v=>{
  const image=await readFile(new URL(phone?v.mobilePreview:v.preview,base));
  return '<article><h2>'+v.code+' · '+v.name+'</h2><img style="max-width:100%" alt="'+v.name+'" src="data:image/png;base64,'+image.toString('base64')+'"></article>';
 }));
 const title=(chosen.length>1?'样式对比':'样式预览')+' · '+chosen.map(v=>v.code).join(' / ');
 return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>${await read('library.css')}
${await read('compare.css')}
.wrap{max-width:1460px}.heading{padding-top:24px;flex-wrap:wrap}h1{font-size:24px}#stage{padding-bottom:32px}
</style></head><body><div class="wrap">
<div class="heading"><div><h1>交互样件</h1><p>可直接操作，切换设备会重置样件。</p></div>
<div class="switch"><button id="desktop">桌面</button><button id="mobile">手机</button></div></div>
<div id="stage" class="live-grid">${fallback.join('')}</div></div>
<script>${await read('compare.js')}
const samples=${JSON.stringify(samples).replaceAll('<','\\u003c')};
let dispose;
function render(phone){
 if(dispose)dispose();
 for(const key of ['desktop','mobile'])document.getElementById(key).setAttribute('aria-pressed',String(phone===(key==='mobile')));
 dispose=UICompare.mount(document.getElementById('stage'),samples,{phone});
}
document.getElementById('desktop').onclick=()=>render(false);
document.getElementById('mobile').onclick=()=>render(true);
render(${Boolean(phone)});
</script></body></html>`;
}
if(process.argv[1]&&existsSync(process.argv[1])&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2),out=args.shift();
 if(!out?.endsWith('.html'))throw Error('用法 export-preview.mjs 目标.html S02 S04 [--mobile]');
 await writeFile(out,await preview(args.filter(x=>x!=='--mobile'),args.includes('--mobile')),{flag:'wx'});
 console.log(out);
}
