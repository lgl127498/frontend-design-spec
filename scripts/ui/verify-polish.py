"""Exercise offline review examples and inspect real browser styles."""
from pathlib import Path
import json, subprocess, tempfile
from playwright.sync_api import sync_playwright
skill = Path(__file__).resolve().parents[2]/'skills/frontend-design-spec'
inspect = (skill/'scripts/inspect-ui.js').read_text()
with sync_playwright() as pw:
    b = pw.chromium.launch()
    p = b.new_page(offline=True, reduced_motion='reduce')
    errors = []
    p.set_default_timeout(3000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{if(window.block)throw Error();window.saved=s}}})")
    for w,h in [(320,568),(390,844),(768,1024),(1280,720)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto((skill/'ui-library/polish.html').as_uri())
        for i,id in enumerate(['spacing','palette','type','priority','material','chart','copy','motion']):
            if w<=720:
                p.select_option('select',id)
            else:
                p.locator('nav button').nth(i).click()
            p.wait_for_selector('.sample.'+id+':visible')
            assert p.locator('figure:visible').count()==(1 if w<=720 else 2)
            for side in range(2):
                if w<=720:
                    p.locator('.switch button').nth(side).click()
                f=p.locator('figure').nth(side)
                assert f.is_visible()
                flags=p.evaluate(inspect,['.before','.after'][side])
                assert flags['documentOverflow'][0]==0,(w,id,flags)
                assert f.locator('.sample').evaluate('e=>e.scrollWidth<=e.clientWidth'), (w,id)
                if id=='motion':
                    f.locator('button').focus()
                    p.keyboard.press('Space')
                    assert f.locator('button').get_attribute('aria-pressed')=='true'
                    assert p.evaluate(inspect,['.before','.after'][side])['runningAnimations']==0
                    p.keyboard.press('Space')
                    assert f.locator('button').get_attribute('aria-pressed')=='false'
            p.click('#open')
            assert p.inner_text('#check') in p.input_value('textarea')
            p.click('#copy')
            assert p.evaluate('window.saved')==p.input_value('textarea')
            p.keyboard.press('Escape')
        p.evaluate('window.block=true')
        p.click('#open')
        p.click('#copy')
        assert p.locator('textarea').evaluate('e=>e.selectionEnd-e.selectionStart===e.value.length')
        print('PASS polish',w,flush=True)
    p.set_content('<button style="height:16px;width:18px"></button><p>一站式解决</p><p style="white-space:nowrap;overflow:hidden;width:10px">0123456789</p>')
    flags=p.evaluate(inspect,'body')['flags']
    for key in ('checkAccessibleName','smallTargets','possibleClipping','checkFiller'):
        assert flags[key]['count']==1,(key,flags)
    p.set_content('<div style="overflow:hidden;position:relative;height:80px"><div style="position:absolute;top:-12px">标注</div><p>正常文字</p></div>')
    assert p.evaluate(inspect,'body')['flags']['textOutsideClip']['count']==1
    p.locator('body>div>div').evaluate("el=>el.style.top='3px'")
    assert p.evaluate(inspect,'body')['flags']['textOutsideClip']['count']==0
    with tempfile.TemporaryDirectory() as tmp:
        directory=Path(tmp)
        config=directory/'input.json'
        page=directory/'review.html'
        frames=[]
        for color in ('red','blue','green','gray'):
            png=directory/(color+'.png')
            p.set_content(f'<div style="width:60px;height:60px;background:{color}"></div>')
            p.locator('div').screenshot(path=png)
            frames.append(str(png))
        views=[dict(label='图书',device=device,before=frames[0],after=frames[1],changed=dict(before=frames[2],after=frames[3]),note='说明') for device in ('手机','桌面')]
        config.write_text(json.dumps(dict(title='盲选',views=views,blind=True,proof=True)))
        subprocess.run(['node',skill/'scripts/compare-ui.mjs',config,page],check=True)
        for width in (320,1280):
            p.set_viewport_size(dict(width=width,height=760))
            p.goto(page.as_uri())
            assert '原版' not in p.inner_text('body') and '说明' not in p.inner_text('body')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.locator('.pair img:visible').first.press('Enter')
            p.wait_for_selector('dialog[open]')
            p.keyboard.press('Escape')
            p.click('[data-pick=B]')
            def pixels():
                return p.evaluate('''async()=>Promise.all([...document.querySelectorAll('section:not([hidden]) img')].map(async img=>{
                  await img.decode()
                  const ctx=document.createElement('canvas').getContext('2d')
                  ctx.drawImage(img,0,0)
                  return [...ctx.getImageData(10,10,1,1).data].slice(0,3)
                }))''')
            before=pixels()
            thumb=p.locator('.pair img:visible').first
            p.click('[data-proof=small]')
            p.click('[data-proof=mono]')
            assert thumb.bounding_box()['width']==15
            assert thumb.evaluate('e=>getComputedStyle(e).filter')=='grayscale(1)'
            thumb.click()
            assert p.locator('dialog img').bounding_box()['width']==60
            assert p.locator('dialog img').evaluate('e=>getComputedStyle(e).filter')=='grayscale(1)'
            p.keyboard.press('Escape')
            p.click('[data-proof=small]')
            assert thumb.bounding_box()['width']==60
            assert p.get_attribute('[data-proof=mono]','aria-pressed')=='true'
            p.click('[data-proof=mono]')
            assert thumb.evaluate('e=>getComputedStyle(e).filter')=='none'
            p.click('[data-state="1"]')
            expected=[[0,128,0] if c==[255,0,0] else [128,128,128] for c in before]
            assert pixels()==expected
            assert p.get_attribute('body','data-state')=='1'
            assert p.get_attribute('[data-pick=B]','aria-pressed')=='true'
            assert '原版' not in p.inner_text('body')
            p.click('[data-state="0"]')
            assert p.get_attribute('body','data-state')=='0'
            assert pixels()==before
            p.click('#next')
            p.click('[data-pick=tie]')
            p.click('#next')
            assert p.get_attribute('[data-pick=B]','aria-pressed')=='true'
            p.click('#reveal')
            p.click('button[data-mode="0"]')
            assert all(word in p.inner_text('body') for word in ('原版','微调方案','说明','无偏好 1'))
            print('PASS blind',width,flush=True)
    assert not errors,errors
    b.close()
