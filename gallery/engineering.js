// Generate framework source from validated tokens and data, never from executable user input.
(function(kit,templates){
 function files(project){
  const {ids,scene,copy,variant,flow,custom}=project;
  const state=kit.resolve(ids);
  const config=templates.config(state,scene,copy,variant,flow,custom);
  const html=templates.html(state,scene,copy,variant,flow,custom);
  const choices=Object.entries(templates.variants[scene||state.page]);
  const t=config.tokens;
  const data={choices,initial:config.variant,name:config.copy.headline||templates.scenes[scene]?.[0]||kit.groups.page[state.page].name};
  const encode=value=>JSON.stringify(value).replaceAll('<','\\u003c');
  const model='export const design = '+encode(data)+';\nexport const config = '+encode(config)+';\nexport const preview = '+encode(html)+';\n';
  const scope='.fds-design';
  const css=kit.css(state,custom).replace(':root',scope).replaceAll('.shell',scope+' .shell')+`
.fds-design { background:var(--bg); color:var(--ink); font:var(--body-size)/var(--lh) var(--body); padding:var(--gap); border-radius:var(--r); min-width:0; }
.fds-design * { box-sizing:border-box; }
.fds-design nav { display:flex; gap:8px; flex-wrap:wrap; margin-block:12px; }
.fds-design button { font:inherit; padding:6px 12px; min-height:var(--target-size); border-radius:min(12px,var(--r)); border:1px solid var(--line); background:var(--surface); color:var(--ink); cursor:pointer; }
.fds-design button[aria-pressed=true] { color:var(--on); background:var(--accent); }
.fds-design button:focus-visible { outline:3px solid var(--focus); outline-offset:3px; }
.fds-design iframe { display:block; border:0; width:100%; height:72vh; min-height:420px; }
.fds-design strong { font-family:var(--title); overflow-wrap:anywhere; }
`;
  const preset={theme:{extend:{
   colors:Object.fromEntries(Object.keys(kit.roles).map(k=>['fds-'+k,t[k]])),
   borderRadius:{fds:t.r},spacing:{fds:t.gap},fontSize:{'fds-body':t['body-size'],'fds-title':t.size}
  }}};
  const react=`import React, {useRef, useState} from 'react';
import {design, config, preview} from './design.mjs';
import './design.css';

export default function DesignPreview({onVariantChange}) {
 const [choice,setChoice]=useState(design.initial);
 const frame=useRef(null);
 function send(variant) {
  frame.current?.contentWindow?.postMessage({type:'theme',value:{...config,variant}},'*');
 }
 function choose(id) {
  setChoice(id);
  send(id);
  onVariantChange?.(id);
 }
 return <section className="fds-design">
  <strong>{design.name}</strong>
  <nav aria-label="组件样式">{design.choices.map(([id,label])=>
   <button key={id} type="button" aria-pressed={choice===id} onClick={()=>choose(id)}>{label}</button>
  )}</nav>
  <iframe title={design.name} sandbox="allow-scripts" ref={frame} srcDoc={preview} onLoad={()=>send(choice)} />
 </section>;
}
`;
  const vue=`<script setup>
import {ref} from 'vue';
import {design,config,preview} from './design.mjs';
import './design.css';
const emit=defineEmits(['variant-change']);
const frame=ref(null);
const choice=ref(design.initial);
function send(){
 frame.value?.contentWindow?.postMessage({type:'theme',value:{...config,variant:choice.value}},'*');
}
function choose(id){
 choice.value=id;
 send();
 emit('variant-change',id);
}
</script>
<template>
 <section class="fds-design">
  <strong>{{design.name}}</strong>
  <nav aria-label="组件样式">
   <button v-for="[id,label] in design.choices" :key="id" type="button" :aria-pressed="choice===id" @click="choose(id)">{{label}}</button>
  </nav>
  <iframe ref="frame" :title="design.name" sandbox="allow-scripts" :srcdoc="preview" @load="send"></iframe>
 </section>
</template>
`;
  const guide=`# 设计预览接入

将 design.css、design.mjs 与所选组件放在同一目录。保留现有工程的依赖和构建方式。

- React 18 JSX 使用 DesignPreview.jsx。可传 onVariantChange 接收选中的样式编号。
- Vue 3 单文件组件使用 DesignPreview.vue。可监听 variant-change 事件。
- Tailwind CSS 3 可在现有配置 presets 数组中加入 require('./tailwind.preset.cjs')。例如使用 bg-fds-surface、text-fds-ink、rounded-fds、p-fds。在 Tailwind CSS 4 的样式入口中按实际相对路径引入 theme.css。前两种组件本身可直接使用 design.css。

外层选择器由框架渲染，内层业务原型运行于仅允许脚本的隔离 iframe，使用模拟数据。HTML 随模块内嵌，保留文案与设计参数，不含需求原文。只加载自行导出的模块。宿主需允许 srcdoc 和其中的内联脚本。若策略限制，应移植到项目组件，保留现有策略。

验收时对照 PREVIEW.html，操作一次后切换样式，核对进度和窄屏表现。生产接入需替换示例业务、路由、鉴权和服务接口。设计变量默认限定在 .fds-design 区域。
`;
  const theme='@theme {\n'+Object.entries(preset.theme.extend).flatMap(([k,values])=>
   Object.entries(values).map(([name,value])=>'  --'+({colors:'color',spacing:'spacing',borderRadius:'radius',fontSize:'text'})[k]+'-'+name+': '+value+';')
  ).join('\n')+'\n}\n';
  const result={'DesignPreview.jsx':react,'DesignPreview.vue':vue,'design.mjs':model,'design.css':css,'tailwind.preset.cjs':'module.exports = '+JSON.stringify(preset,null,2)+';\n','theme.css':theme,'README.md':guide};
  if(scene==='court'){
   // Native controlled examples. Expose the selection, not any real booking action.
   result['slots.mjs']=`export const pair=${config.flow.pair};
export const showPrice=${config.flow.price};
export const slots=Array.from({length:6},(_,i)=>({id:i,label:(i+12)+':00 – '+(i+13)+':00'}));
export function selectSlot(previous,id,blocked){
 if(blocked.includes(id))return {value:previous,note:'此时段已占用'};
 if(previous.includes(id))return {value:previous.filter(n=>n!==id),note:''};
 if(pair&&previous.length===1){
  if(Math.abs(previous[0]-id)!==1)return {value:previous,note:'请选择连续时段'};
  return {value:[previous[0],id].sort((x,y)=>x-y),note:''};
 }
 return {value:[id],note:''};
}
export function summary(value,rate){
 return (showPrice?'总价 ¥'+rate*value.length:value.length+' 小时')+(value.length===(pair?2:1)?' · 已选好':' · 请选择时段');
}
`;
   result['CourtSlots.jsx']=`import React,{useState} from 'react';
import {slots,selectSlot,summary} from './slots.mjs';
import './design.css';
export default function CourtSlots({blocked=[3],rate=70,onChange}){
 const [state,setState]=useState({value:[],note:''});
 const selected=state.value.filter(id=>!blocked.includes(id));
 function choose(id){
  const next=selectSlot(selected,id,blocked);
  setState(next);
  if(!next.note)onChange?.([...next.value]);
 }
 return <section className="fds-design" aria-label="选择预约时段">
  <div className="fds-slots">{slots.map(s=>
   <button key={s.id} type="button" disabled={blocked.includes(s.id)}
    aria-pressed={selected.includes(s.id)} onClick={()=>choose(s.id)}>{s.label}</button>
  )}</div>
  <p role="status">{state.note||summary(selected,rate)}</p>
 </section>;
}
`;
   result['CourtSlots.vue']=`<script setup>
import {computed,ref} from 'vue';
import {slots,selectSlot,summary} from './slots.mjs';
import './design.css';
const props=defineProps({blocked:{type:Array,default:()=>[3]},rate:{type:Number,default:70}});
const emit=defineEmits(['change']);
const state=ref({value:[],note:''});
const selected=computed(()=>state.value.value.filter(id=>!props.blocked.includes(id)));
function choose(id){
 const next=selectSlot(selected.value,id,props.blocked);
 state.value=next;
 if(!next.note)emit('change',[...next.value]);
}
</script>
<template>
 <section class="fds-design" aria-label="选择预约时段">
  <div class="fds-slots">
   <button v-for="s in slots" :key="s.id" type="button" :disabled="blocked.includes(s.id)"
    :aria-pressed="selected.includes(s.id)" @click="choose(s.id)">{{s.label}}</button>
  </div>
  <p role="status">{{state.note||summary(selected,rate)}}</p>
 </section>
</template>
`;
   result['design.css']+='\n.fds-design .fds-slots {display:flex; flex-wrap:wrap; gap:8px}\n.fds-design button:disabled {opacity:.6; cursor:not-allowed; text-decoration:line-through}\n';
   result['README.md']+='\n## 原生球场时段选择器\n\nCourtSlots.jsx 和 CourtSlots.vue 使用框架自身的状态和按钮。一起复制 slots.mjs、design.css。用 blocked 指定占用序号（0 到 5 分别代表 12 至 17 点），rate 指定每小时单价。React 通过 onChange，Vue 通过 @change 接收已选序号数组。切换场地时用场地编号作为组件 key。提交前请重新验证时段、价格与库存。\n';
  }
  return result;
 }
 if(typeof module==='object'&&module.exports)module.exports={files};
 else window.Engineering={files};
})(typeof module==='object'&&module.exports?require('./page-kit.js'):window.PageKit,typeof module==='object'&&module.exports?require('./page-templates.js'):window.PageTemplates);
