// Evaluate this function in the rendered page. Returns counts and locations only.
(selector = 'body') => {
  const root = document.querySelector(selector);
  if (!root) throw Error('Missing inspection scope: ' + selector);
  const css = el => getComputedStyle(el);
  const visible = el => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && css(el).visibility === 'visible' && !el.closest('[inert]') && css(el).opacity !== '0';
  };
  const nodes = [root, ...root.querySelectorAll('*')].filter(visible);
  const controls = nodes.filter(e => e.matches('button,a[href],input:not([type=hidden]),textarea,select,[role=button]'));
  const copy = nodes.filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && !el.closest('svg'));
  const count = values => new Set(values).size;
  const painted = c => c !== 'transparent' && !/^rgba\(.*,[ ]?0\)$/.test(c);
  const address = e => {
    let path = [];
    while (e && e !== root) {
      path.unshift(e.localName + ':nth-child(' + (Array.prototype.indexOf.call(e.parentNode.children,e)+1) + ')');
      e = e.parentElement;
    }
    return path.length ? ':scope > ' + path.join(' > ') : ':scope';
  };
  const flags = {};
  function flag(name, list) {
    flags[name] = {count:list.length, examples:list.slice(0,5).map(address)};
  }
  flag('possibleClipping', nodes.filter(el => !el.closest('svg') && el.clientWidth && el.scrollWidth > el.clientWidth + 2 && ['hidden','clip'].includes(css(el).overflowX)));
  // A negative offset can cut the first line without increasing scrollHeight.
  const clipRects = new Map();
  const boundary = el => {
    if (!clipRects.has(el)) {
      const style=css(el);
      const x=/^(hidden|clip)$/.test(style.overflowX);
      const y=/^(hidden|clip)$/.test(style.overflowY);
      clipRects.set(el, (x||y) && style.display!=='inline' ? {x,y,box:el.getBoundingClientRect()} : null);
    }
    return clipRects.get(el);
  };
  flag('textOutsideClip', copy.filter(el => {
    const clips=[];
    for(let a=el; a; a=a.parentElement){
      const edge=boundary(a);
      if(edge) clips.push(edge);
    }
    if(!clips.length)return false;
    const range=document.createRange();
    return Array.from(el.childNodes).some(n=>{
      if(n.nodeType!==3||!n.nodeValue.trim())return false;
      range.selectNodeContents(n);
      return Array.from(range.getClientRects()).some(r=>r.width>1 && r.height>1 &&
        clips.some(({x,y,box:b})=>
          (x && (r.left<b.left-2 || r.right>b.right+2)) ||
          (y && (r.top<b.top-2 || r.bottom>b.bottom+2))));
    });
  }));
  flag('smallTargets', controls.filter(el => {
    const {width,height} = el.getBoundingClientRect();
    return Math.min(width,height) < 24;
  }));
  flag('checkAccessibleName', controls.filter(el => ![el.innerText,el.title,el.getAttribute('aria-label'),el.getAttribute('aria-labelledby'),el.labels?.length,el.querySelector('img[alt]')].some(x=>String(x||'').trim())));
  flag('checkIconText', copy.filter(el => [...el.childNodes].some(n=>n.nodeType===3 && /\p{Emoji_Presentation}/u.test(n.nodeValue))));
  flag('checkFiller', copy.filter(el => [...el.childNodes].some(n=>n.nodeType===3 && /赋能|一站式解决|颠覆性|重新定义|lorem ipsum|revolutionize/i.test(n.nodeValue))));
  const rect=root.getBoundingClientRect();
  return {
    viewport:[innerWidth,innerHeight], scope:[Math.round(rect.width),Math.round(rect.height)],
    documentOverflow:[Math.max(0,document.documentElement.scrollWidth-innerWidth),Math.max(0,document.documentElement.scrollHeight-innerHeight)],
    controls:controls.length,
    styles:{
      textSizes:count(copy.map(e=>css(e).fontSize)),
      textColors:count(copy.map(e=>css(e).color)),
      filledIcons:nodes.filter(e=>e.matches('svg') && painted(css(e).backgroundColor)).length,
      boxedControls:controls.filter(e=>['Top','Right','Bottom','Left'].every(side=>parseFloat(css(e)['border'+side+'Width'])>0 && painted(css(e)['border'+side+'Color']))).length,
      shadows:nodes.filter(e=>css(e).boxShadow!=='none').length,
      gaps:count(nodes.filter(e=>/grid|flex/.test(css(e).display)&&e.children.length>1).flatMap(e=>[css(e).rowGap,css(e).columnGap]).filter(v=>!['normal','0px'].includes(v)))
    },
    flags, runningAnimations:root.getAnimations({subtree:true}).filter(a=>a.playState==='running').length,
    reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches
  };
}
