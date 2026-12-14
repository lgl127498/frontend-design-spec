import {icon} from './icons.mjs';
export {icon};
export const action=(text,id='go',kind='btn primary')=>`<button id="${id}" class="${kind}">${text}</button>`;
export const output='<output id="result" aria-live="polite"></output>';
export const shared=`
[hidden]{display:none!important}
:root{--soft:#f5f6fd;--sea:#127583;--coral:#d8486e}
.box{width:min(100%,536px);box-shadow:0 10px 32px #334e9d0a}
h1{font-size:21px}h2{font-size:17px}
button{border-radius:9px;min-height:44px;padding:6px 10px;font-weight:550}
input,textarea,select{accent-color:var(--brand);font-size:16px}
output{color:var(--brand);font-size:14px;overflow-wrap:anywhere}
output:empty{display:none}
.wrap{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.line{height:1px;background:var(--line)}
.label{font-size:13px;color:var(--muted);font-weight:500}
.soft{padding:14px;background:var(--soft);border-radius:12px;min-width:0}
.muted{color:var(--muted)}.accent{color:var(--brand)}
[aria-pressed=true]{color:var(--brand);background:var(--tint)}
.tile{display:flex;align-items:center;gap:12px;padding:10px 0}
.tile+.tile{border-top:1px solid var(--line)}
.tile small{margin-left:auto}
button:disabled{opacity:.45}
summary{cursor:pointer;color:var(--brand);padding:8px 0}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media(max-width:420px){.row{gap:8px}.btn{padding:8px 11px}h1{font-size:19px}}
`;
export function sample(v,html,css,run){
 const n=Number(v.code.slice(1));
 return {html:`<main class="box stack" data-variant="${n}">${html}</main>`,css:shared+css,run};
}
export const records=['夏日画册','品牌视觉手册','工作室网站','活动邀请函','海报提案','展览导视','城市印象','品牌包装','冬季橱窗','数字名片','礼盒插画','产品图录','字体设计','周年特刊','节日贺卡'];
export const tiles=(rows)=>rows.map((label,i)=>`<div class="tile"><span class="glyph">${icon(['folder','file','grid'][i%3])}</span><b>${label}</b><small>0${i+1}</small></div>`).join('');

