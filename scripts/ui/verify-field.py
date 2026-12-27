"""Offline tests against two renders of the same studio template. --capture writes to dist/field."""
from pathlib import Path
import json, subprocess, sys
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
skill=root/'skills/frontend-design-spec'
lib=skill/'ui-library'
inspect=(skill/'scripts/inspect-ui.js').read_text()
snapshot=(skill/'scripts/style-snapshot.js').read_text()
guards={
    'shoes':{'#upper':['fill'],'#bag':['background-color'],'h1':['font-family']},
    'records':{'#orders small':['font-variant-numeric','color'],'#orders input':['accent-color']},
    'poster':{'.poster':['background-color','color'],'.box':['box-shadow','border-top-width'],'.poster svg':['stroke']},
    'work':{'.print':['border-radius'],'h1':['font-family','font-size'],'header':['border-bottom-width']}
}
shots='--capture' in sys.argv
cases=json.loads(subprocess.check_output(['node','-e',"""
 const {cases,html}=require('./polish-cases.js');
 console.log(JSON.stringify(Object.fromEntries(Object.entries(cases).map(([k,c])=>[k,{...c,original:html(k),candidate:html(k,true)}]))));
"""],cwd=lib))
def measure(p,key):
    if key=='shoes':
        def centers():
            return p.eval_on_selector_all('#sizes button','els=>els.map(e=>e.offsetLeft+e.offsetWidth/2)')
        before=centers()
        p.click('#clay')
        delta=max(abs(a-b) for a,b in zip(before,centers()))
        p.click('#sea')
        return {'sizeCenterShift':delta}
    if key=='records':
        x=p.eval_on_selector_all('#orders small','els=>els.map(e=>e.getBoundingClientRect().x)')
        return {'columnDrift':max(x)-min(x),'listHeight':p.locator('#orders').bounding_box()['height']}
    if key=='poster':
        return p.evaluate("""()=>{
         const title=document.createRange();title.selectNodeContents(document.querySelector('h1'));
         const a=title.getBoundingClientRect(),b=document.querySelector('.poster svg').getBoundingClientRect();
         return {titleRight:Math.round(a.right),svgLeft:Math.round(b.left)}
        }""")
    return {'imageWidth':p.locator('.print').first.bounding_box()['width'],
            'visibleImages':p.eval_on_selector_all('.print','els=>els.filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length')}
def exercise(p,key):
    if key=='records':
        p.fill('#recordsQuery','无结果')
        assert '没有匹配' in p.inner_text('#orders')
        p.fill('#recordsQuery','')
        p.check('[data-order="0"]');p.check('[data-order="1"]')
        assert '已选 2 条' in p.inner_text('#result')
        p.select_option('#stageFilter',index=1)
        assert '已选 0 条' in p.inner_text('#result') and p.is_disabled('#finish')
        p.select_option('#stageFilter',index=0)
        p.focus('[data-order="0"]');p.keyboard.press('Space')
        assert p.evaluate("document.activeElement.dataset.order==='0'")
        p.click('#finish')
        assert '已处理 1 条' in p.inner_text('#result') and p.is_disabled('[data-order="0"]')
    if key=='shoes':
        p.click('#size40')
        assert p.inner_text('#bag')=='订阅到货通知'
        p.click('#bag');p.click('#clay');p.click('#bag')
        assert '已加入' in p.inner_text('#stock')
        p.click('#sea')
        assert '已订阅' in p.inner_text('#stock')
        p.click('#bag')
        assert '暂时缺货' in p.inner_text('#stock')
        p.click('#clay')
        assert p.inner_text('#bag')=='移出购物袋'
    if key=='poster':
        p.click('#day2');p.click('#book')
        assert '候补第 4 位' in p.inner_text('#result') and p.is_disabled('#day1')
        p.click('#book');p.click('#day1');p.click('#book')
        assert '余 5 位' in p.inner_text('#seats')
        p.click('#book')
        assert '余 6 位' in p.inner_text('#seats')
    if key=='work':
        p.click('#type2')
        assert p.locator('.art').count()==2
        p.locator('.art').first.click()
        assert '海雾' in p.inner_text('#result')
        p.click('#type0')
        assert p.locator('.art').count()==4 and '选择作品' in p.inner_text('#result')
with TemporaryDirectory() as tmp,sync_playwright() as pw:
    out=root/'dist/field' if shots else Path(tmp)
    b=pw.chromium.launch()
    p=b.new_page(offline=True,reduced_motion='reduce',has_touch=True,device_scale_factor=1)
    p.set_default_timeout(2800)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    result={}
    for key,c in cases.items():
        result[key]={}
        for w,h in [(320,568),(390,844),(768,1024),(1280,720)]:
            p.set_viewport_size(dict(width=w,height=h))
            state=result[key][w]={}
            paths=[]
            for variant in ['original','candidate']:
                target=out/variant/(key+'.html')
                target.parent.mkdir(exist_ok=True,parents=True)
                target.write_text(c[variant])
                p.goto(target.as_uri())
                p.mouse.move(0,0)
                p.evaluate('document.fonts.ready')
                spec={':scope':['background-color','color'],**guards[key]}
                targets=[dict(selector=k,properties=v) for k,v in spec.items()]
                sample=p.evaluate(snapshot,dict(targets=targets))
                path=Path(tmp)/(variant+'.json')
                path.write_text(json.dumps(sample))
                paths.append(path)
                data=p.evaluate(inspect,'body')
                assert data['documentOverflow'][0]==0,(key,w,variant)
                if shots and w in (390,1280):
                    p.screenshot(path=target.with_name(key+str(w)+'.png'))
                    if key=='work': p.screenshot(path=target.with_name(key+str(w)+'-full.png'),full_page=True)
                state[variant]=measure(p,key)
                if variant=='candidate':
                    if key=='records':assert state[variant]['columnDrift']<1,state
                    if key=='shoes':assert state[variant]['sizeCenterShift']==0,state
                    if key=='poster' and w==390:assert state[variant]['titleRight']<=state[variant]['svgLeft'],state
                p.evaluate('scrollTo(0,0)')
                exercise(p,key)
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                if key=='records':
                    p.locator('#orders label').last.evaluate("e=>e.append('长商品名'.repeat(10))")
                    assert p.locator('#orders').evaluate('e=>e.scrollWidth<=e.clientWidth')
            report=json.loads(subprocess.run(['node',skill/'scripts/check-style.mjs',*paths],stdout=subprocess.PIPE).stdout)
            assert report['matched'], report
            state['protectedElements']=report['compared']
            if shots and w==1280 and key in ('poster','work'):
                assert (out/'original'/(key+'1280.png')).read_bytes()==(out/'candidate'/(key+'1280.png')).read_bytes()
        print('PASS',key,result[key][390],flush=True)
    # One iframe, one interaction state, both CSS variants.
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error()}}})")
    for w,h in [(320,568),(390,844),(1280,720)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto((lib/'field.html').as_uri())
        for key,trigger,check in [('records','[data-order="0"]','已选 1 条'),('poster','#day2','加入候补'),('work','#type2','雾与海'),('shoes','#size40','订阅到货通知')]:
            p.click('[data-key='+key+']')
            p.wait_for_function("id=>document.querySelector('nav [aria-pressed=true]').dataset.key===id",arg=key)
            frame=p.frames[1]
            frame.wait_for_selector(trigger)
            frame.click(trigger)
            for mode in ('1','0'):
                p.click('[data-version="'+mode+'"]')
                frame.wait_for_function("m=>document.querySelector('style[data-experiment]')?.textContent.length>0 === (m==='1')",arg=mode)
                assert check in frame.inner_text('body')
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.click('#open')
            assert cases[key]['keep'] in p.input_value('textarea')
            p.click('#copy')
            assert p.locator('textarea').evaluate('e=>e.selectionEnd-e.selectionStart===e.value.length')
            p.keyboard.press('Escape')
        p.click('#fit')
        p.frames[1].wait_for_function('innerWidth===390 && innerHeight===844')
        if w>800:
            p.click('button[data-phone="false"]')
            p.frames[1].wait_for_function('innerWidth===1280 && innerHeight===720')
        p.click('#fit')
        p.click('#reset')
        p.frames[1].wait_for_selector('#size39[aria-pressed=true]')
        print('PASS switch',w,flush=True)
    assert not errors,errors
    if shots:(out/'results.json').write_text(json.dumps(result,indent=2))
    b.close()
