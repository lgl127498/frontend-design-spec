// Isolated experiments. The studio and all its business state machines stay unchanged.
(function(root){
 const cases={
  shoes:{
   title:'跑鞋选购', scene:'shoes', ids:['PG03','VS03','CL03','TY02'],
   keep:'陶土色、衬线标题、商品插画、库存联动',
   issue:'缺码提示会挤宽鞋码按钮。换色后，39 和 40 码的位置跟着移动。',
   change:'固定四列鞋码，给配色加上与鞋面相同的色样。保留缺码入口与文字。',
   test:'选海盐蓝 40 码，订阅到货通知。换成赤陶橙，再换回来核对订阅状态。',
   verdict:'建议微调', cost:'等宽鞋码占用更多横向空间，窄屏需复核缺码文字。',
   css:`
   .sneaker + .stack{gap:12px}
   .sneaker + .stack h1{margin:0}
   .sneaker + .stack h2{font:600 15px/1.5 var(--body);margin-top:8px;letter-spacing:0}
   .sneaker + .stack .number{font-size:26px;margin:0}
   #sea,#clay{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding-inline:16px}
   #sea::before,#clay::before{content:"";width:16px;height:16px;border-radius:50%;background:#375777}
   #clay::before{background:#c55033}
   #sizes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
   #sizes button{font-variant-numeric:tabular-nums;padding-inline:2px;font-size:14px}
   #sizes button[aria-pressed=true]{background:var(--ink);color:var(--surface);border-color:var(--ink);box-shadow:none}
   @media(max-width:370px){#sizes{gap:4px}#sizes button{font-size:13px}}
   `
  },
  records:{
   title:'订单处理',scene:'records',ids:['PG01','VS04','CL02','TY03'],
   keep:'海港蓝、紧凑密度、订单编号和批量处理规则',
   issue:'商品名长短不一，居中的订单号左右漂移。已处理与待处理的字重也一样。',
   change:'把订单号和状态各自对齐。用选中底色标明处理范围，用勾号区分已完成的订单。',
   test:'勾选两条后筛选，核对选中数清零。再处理一条，检查它是否禁止重复勾选。',
   verdict:'建议微调',cost:'行间留白减少。保留 44px 高的勾选区域，长名称允许折行。',
   css:`
   #body>.row:first-of-type{justify-content:flex-start;gap:10px}
   #recordsQuery{flex:1;max-width:320px}
   #orders{gap:0;border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:var(--surface)}
   #orders .box{display:grid;grid-template-columns:minmax(0,1fr) minmax(74px,35%) auto;padding:6px 16px;border:0;border-radius:0;gap:8px}
   #orders .box+.box{border-top:1px solid var(--line)}
   #orders label{min-height:44px;overflow-wrap:anywhere;cursor:pointer}
   #orders input{flex:none}
   #orders small{font-size:13px;font-variant-numeric:tabular-nums}
   #orders strong{display:flex;gap:6px;align-items:center;font-size:13px;color:var(--accent)}
   #orders strong::before{content:"";width:7px;height:7px;margin-inline:2px;border-radius:50%;background:currentColor}
   #orders .box:has(input:disabled) strong{color:var(--muted);font-weight:500}
   #orders .box:has(input:disabled) strong::before{background:none;width:9px;height:5px;margin:0 0 3px;border:solid currentColor;border-width:0 0 2px 2px;border-radius:0;transform:rotate(-45deg)}
   #orders .box:has(input:checked){background:var(--tint);box-shadow:inset 3px 0 var(--accent)}
   #orders>p{padding:16px}
   #finish:enabled{background:var(--accent);color:var(--on)}
   @media(max-width:600px){
    #orders .box{padding:6px 10px;grid-template-columns:1fr 74px auto}
    #orders small{font-size:12px}
    #orders label{gap:7px}
   }
   `
  },
  poster:{
   title:'演出报名',scene:'',ids:['PG02','VS02','CL04','TY02'],
   keep:'荧光黄、深色底、轨道线稿和硬投影',
   issue:'手机上，轨道线条穿过标题右侧。桌面已有足够空间。',
   change:'只在手机上给标题和线稿分区，线稿改靠右留出清晰的文字区。',
   test:'选择已满场次，加入并撤回候补。再选有余位的场次，报名后撤回。',
   verdict:'仅建议改手机',cost:'在小屏上线稿略小，桌面维持原样。',
   css:`
   @media(max-width:620px){
    .poster{display:grid;grid-template-columns:53% 47%;grid-template-rows:1fr auto;align-items:start;padding:20px}
    .poster>div,.poster>strong{grid-column:1}
    .poster b{font-size:11px;letter-spacing:1.4px}
    .poster h1{font-size:clamp(28px,9.6vw,44px);margin:10px 0 18px}
    .poster svg{height:100%;width:52%;right:-3%;bottom:0}
    .poster strong{font-size:14px}
   }
   `
  },
  work:{
   title:'黑白作品集',scene:'work',ids:['PG03','VS03','CL06','TY02'],
   keep:'黑白影像、衬线标题、编号、单幅构图',
   issue:'手机单列不能在首屏看到全部作品。试验双列是否更适合逐幅欣赏。',
   change:'对照方案只在手机上将单列换成双列，保留原图比例与查看说明的路径。',
   test:'看一眼《雾与海》的地平线，再切到「自然」，点作品查看创作说明。',
   verdict:'逐幅欣赏保留原版',cost:'双列能同时看四张，但细节明显缩小。快速选片时可考虑双列。',
   css:`
   @media(max-width:620px){
    #works{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    #works .art{padding-block:12px}
    #works .print{min-height:0;aspect-ratio:362 / 156}
    #works .row{font-size:13px;gap:4px}
   }
   `
  }
 };
 function html(key,candidate=false){
  const c=cases[key];
  if(!Object.hasOwn(cases,key))throw Error('Unknown polish case');
  const source=templates.html(kit.resolve(c.ids),c.scene);
  return candidate?source.replace('</style>',()=>c.css+'</style>'):source;
 }
 const node=typeof module==='object'&&module.exports;
 const kit=node?require('./page-kit.js'):root.PageKit;
 const templates=node?require('./page-templates.js'):root.PageTemplates;
 if(node)module.exports={cases,html};
 else root.PolishCases={cases,html};
})(globalThis);
