"""Offline interaction checks. Run with python3 scripts/ui/verify-motion.py."""
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library'
with sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(offline=True,has_touch=True,viewport={'width':320,'height':568})
    p.set_default_timeout(2300)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto((base/'library.html').as_uri())
    for query,code in [('液态融合','FX04'),('拖拽排序','FX24'),('FX36','FX36'),('指尖扩散','FX03')]:
        p.fill('#query',query)
        assert p.get_attribute('#fxResult','href')=='motion.html#'+code
    p.fill('#query','液态融合')
    p.tap('#fxResult')
    assert p.locator('#id').text_content()=='FX04'
    p.tap('[aria-label="快捷操作"]')
    p.wait_for_timeout(570)
    p.tap('[aria-label="图片"]')
    assert '图片' in p.inner_text('#status')
    p.tap('#slow')
    p.tap('#next')
    p.tap('#slow')
    p.click('#search')
    p.fill('#keyword','水波纹')
    p.press('#keyword','Enter')
    assert p.url.endswith('#FX10')
    for w,h in [(320,568),(390,844),(768,1024),(1280,720)]:
        p.set_viewport_size({'width':w,'height':h})
        seen=set()
        for group in p.locator('#groups button').all():
            group.click()
            ids=p.locator('#choose option').evaluate_all('els=>els.map(e=>e.value)')
            assert len(ids)==6
            for code in ids:
                if w>820:p.locator('nav button:visible').filter(has_text=code).click()
                else:p.select_option('#choose',code)
                seen.add(code)
                assert p.url.endswith('#'+code)
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight'),(w,code)
                assert p.evaluate('''()=>{const hint=document.getElementById('hint').getBoundingClientRect();return [...document.querySelectorAll('#stage button,#stage .task')].every(el=>!el.offsetWidth||el.getBoundingClientRect().bottom<=hint.top+2)}'''),(w,code,'covered')
                if w!=320:continue
                p.click('#prompt')
                text=p.input_value('#text')
                assert code in text and 'undefined' not in text and '减少动态效果' in text
                p.keyboard.press('Escape')
                for mode in ['plain','animated']:
                    p.click('#'+mode)
                    if mode=='plain':
                        assert p.locator('#slow').is_disabled() and not p.evaluate('document.getAnimations().length'),code
                    if 18<=int(code[2:])<=23:
                        assert p.locator('#stage [role=dialog]').is_visible()
                        p.keyboard.press('Tab')
                        assert p.evaluate("Boolean(document.activeElement.closest('[role=dialog]'))")
                        p.keyboard.press('Escape')
                        p.wait_for_selector('.scrim',state='detached')
                        assert p.evaluate("document.activeElement===trigger")
                    assert not errors,(code,errors)
        assert seen=={f'FX{n:02}' for n in range(1,37)}
        print('PASS 36',w,flush=True)
    def show(n):
        p.evaluate('n=>select(examples[n-1])',n)
    def center(selector):
        r=p.locator(selector).first.bounding_box()
        return (r['x']+r['width']/2,r['y']+r['height']/2)
    def drag(selector,x,y,escape=False):
        a,z=center(selector)
        p.mouse.move(a,z)
        p.mouse.down()
        p.mouse.move(a+x,z+y,steps=8)
        if escape:p.keyboard.press('Escape')
        p.mouse.up()
    show(1)
    p.press('.pill','Enter')
    assert p.get_attribute('.pill','aria-pressed')=='true'
    show(2)
    p.click('#replay')
    p.tap('.restore')
    assert p.is_visible('.file') and not p.is_visible('canvas')
    show(3)
    p.tap('.theme')
    p.tap('.theme')
    assert p.get_attribute('.theme','aria-pressed')=='false'
    show(5)
    p.tap('.heart')
    p.tap('.heart')
    assert p.locator('.ray').count()==0
    show(6)
    p.tap('.toggle')
    assert p.get_attribute('.toggle','aria-checked')=='true'
    for n in (7,8):
        show(n)
        p.click('#replay')
        p.tap('.pill')
        p.wait_for_selector('[aria-busy=false]')
        assert p.inner_text('.pill') in ['下载完成','已发送']
    show(9)
    p.mouse.move(*center('.magnetHit'))
    p.click('.magnetHit')
    assert '已点按' in p.inner_text('#status')
    show(12)
    p.mouse.move(*center('.pill'))
    p.mouse.down()
    p.mouse.up()
    assert p.inner_text('#status')=='已取消'
    p.focus('.pill')
    p.keyboard.down('Space')
    p.wait_for_selector('#status:text("模拟确认成功")')
    p.keyboard.up('Space')
    p.click('.hold .quiet')
    p.tap('.hold .quiet')
    p.tap('.hold .quiet')
    assert p.inner_text('#status')=='模拟确认成功'
    for n in (13,15,16):
        show(n)
        p.locator('.tabstrip button').first.press('ArrowLeft')
        assert p.locator('.tabstrip button').last.get_attribute('aria-pressed')=='true'
    show(14)
    p.click('.bars')
    p.keyboard.press('Escape')
    assert p.get_attribute('.bars','aria-expanded')=='false'
    show(17)
    p.tap('[aria-label="切换侧栏"]')
    p.tap('[aria-label="收藏"]')
    assert p.inner_text('.sum b')=='收藏'
    show(19)
    p.click('#replay')
    p.wait_for_timeout(400)
    drag('.handle',0,20)
    assert p.is_visible('.scrim')
    drag('.handle',0,62)
    p.wait_for_selector('.scrim',state='detached')
    show(22)
    for how,label in [('取消','全部作品'),('应用','插画作品')]:
        p.click('.backplate button')
        p.get_by_role('button',name='插画',exact=True).click()
        p.get_by_role('button',name=how,exact=True).click()
        p.wait_for_selector('.scrim',state='detached')
        assert label in p.inner_text('.backplate')
    show(24)
    drag('.grab',0,90)
    assert '调研' in p.locator('.grab').last.inner_text()
    p.wait_for_timeout(300)
    drag('.grab',0,90,True)
    assert '调研' in p.locator('.grab').last.inner_text()
    p.locator('.grab').last.press('ArrowUp')
    assert '调研' in p.locator('.grab').nth(1).inner_text()
    show(26)
    drag('.front',-16,0)
    assert p.get_attribute('.front','aria-expanded')=='false'
    drag('.front',-80,0)
    p.tap('.remove')
    p.tap('.restore')
    assert p.is_visible('.front')
    show(27)
    p.tap('.miniRow button')
    assert '97' in p.locator('.task').first.inner_text()
    show(28)
    p.tap('.detail button')
    assert p.get_attribute('.detail button','aria-expanded')=='true'
    show(29)
    p.tap('.sample button')
    p.wait_for_selector('.number:text("3,642")')
    show(31)
    p.tap('.code button')
    assert p.get_attribute('.code input','aria-invalid')=='true'
    p.fill('.code input','2468')
    p.press('.code input','Enter')
    assert p.inner_text('#status')=='校验通过'
    show(34)
    p.mouse.move(*center('.scroll'))
    p.mouse.wheel(0,110)
    p.wait_for_function("document.querySelector('.scroll').scrollTop>0")
    assert p.evaluate("getComputedStyle(document.querySelector('.land i')).transform!=='none'")
    for n in (32,33,35,36):
        show(n)
        p.tap('.scene')
        p.tap('.scene')
        p.wait_for_function("document.querySelectorAll('.land').length===1")
        assert not p.locator('.night').count()
    show(8)
    p.click('#replay')
    show(1)
    p.wait_for_timeout(900)
    assert p.inner_text('#status')=='等待操作'
    p.emulate_media(reduced_motion='reduce')
    p.wait_for_selector('#animated:disabled')
    for n in range(1,37):
        show(n)
        p.click('#replay')
        assert not p.evaluate('document.getAnimations().length') and not p.locator('canvas').count(),n
        if 18<=n<=23:p.keyboard.press('Escape')
    assert not errors,errors
    b.close()
    print('PASS gestures, focus, rollback, cancellation, reduced motion, keyboard and touch')
