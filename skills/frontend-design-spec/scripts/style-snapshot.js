// Evaluate on an authorized, rendered page. Targets and properties come from the reviewer.
// Does not read text, form values, image content, URLs or storage.
({targets, scope='body'}) => {
 const root=document.querySelector(scope);
 if(!root)throw Error('Missing scope');
 const allowed=new Set(['color','background-color','border-top-color','border-top-width','border-radius','box-shadow','font-family','font-weight','font-size','line-height','letter-spacing','display','text-align','gap','opacity','fill','stroke','stroke-width','outline-style','accent-color','border-bottom-width','font-variant-numeric']);
 const items=[];
 for(const {selector,properties=[],pseudo='',retain={}} of targets){
  if(pseudo&&!['::before','::after'].includes(pseudo))throw Error('Unsupported pseudo-element');
  if(!properties.length)throw Error('Choose at least one property');
  if(properties.some(k=>!allowed.has(k)))throw Error('Unsupported style property');
  for(const [name,value] of Object.entries(retain)){
   if(!['width','height','inView'].includes(name)||!Number.isFinite(value)||value<=0||value>1||pseudo)throw Error('Expected retention fractions for real elements');
  }
  const nodes=selector===':scope'?[root]:[...root.querySelectorAll(selector)];
  const samples=nodes.map(el=>{
   const s=getComputedStyle(el,pseudo||null);
   const r=el.getBoundingClientRect();
   const round=x=>Math.round(x*100)/100;
   return {
    shown:(!el.checkVisibility||el.checkVisibility({checkOpacity:true,opacityProperty:true}))&&!!r.width&&!!r.height&&s.display!=='none'&&s.visibility==='visible'&&s.opacity!=='0'&&(!pseudo||!['none','normal'].includes(s.content)),
    box:[r.x,r.y,r.width,r.height].map(round),
    style:Object.fromEntries(properties.map(k=>[k,s.getPropertyValue(k)]))
   };
  });
  items.push({selector,pseudo,retain,samples});
 }
 return {viewport:[innerWidth,innerHeight,devicePixelRatio],reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,scope,items};
}
