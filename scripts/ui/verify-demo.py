"""Exercise the self-contained registration example and refresh browser captures on demand."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,base64,re
root=Path(__file__).resolve().parents[2]
file=root/'examples/04-live-set/PREVIEW.html'
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    p=browser.new_page(offline=True,viewport={'width':390,'height':780})
    p.set_default_timeout(3200)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(file.as_uri())
    if '--capture' in sys.argv:
        html=file.read_text()
        for layout in ('poster','compact'):
            if layout=='compact':
                p.click('[data-open=studio]')
                p.click('[data-layout=compact]')
                p.click('#close')
            data=p.screenshot()
            html,count=re.subn(r'data:image/png;base64,[^"]+(" alt="'+('海报' if layout=='poster' else '紧凑')+'版手机首屏")',lambda m:'data:image/png;base64,'+base64.b64encode(data).decode()+m[1],html)
            assert count==1
        file.write_text(html)
    for w in (320,390,720,768,1280):
        p.set_viewport_size({'width':w,'height':780})
        p.reload()
        p.evaluate('Object.defineProperty(navigator,"clipboard",{value:undefined})')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if '--capture' in sys.argv and w in (390,1280):
            p.screenshot(path='/tmp/fds-demo-'+str(w)+'.png')
        p.click('#action')
        assert '报名成功' in p.inner_text('#result') and '5' in p.inner_text('#left')
        assert p.is_disabled('input[value="19"]')
        p.click('#action')
        assert '6' in p.inner_text('#left')
        p.focus('input[value="18"]')
        p.keyboard.press('ArrowDown')
        assert '加入候补' in p.inner_text('#action')
        p.click('#action')
        assert '第 4 位' in p.inner_text('#result')
        p.click('[data-open=guide]')
        p.click('#content a[href$="#design"]')
        assert p.inner_text('#panelTitle')=='设计规格'
        p.click('#content a[href$="#guide"]')
        p.click('#content a[href$="#studio"] >> nth=0')
        assert p.inner_text('#panelTitle')=='设计选样'
        assert p.locator('#content img').count()==2
        p.evaluate('Promise.all([...document.images].map(i=>i.decode()))')
        p.click('[data-layout=compact]')
        p.click('#copy')
        assert '紧凑版' in p.input_value('textarea') and '手动' in p.inner_text('#copyState')
        p.keyboard.press('Escape')
        assert p.is_hidden('.wave') and '第 4 位' in p.inner_text('#result')
        assert p.evaluate('document.activeElement.dataset.open')=='guide'
        p.click('[data-open=studio]')
        p.click('#reset')
        p.click('#close')
        assert p.is_visible('.wave') and '第 4 位' in p.inner_text('#result')
        p.click('#action')
        assert '3 人' in p.inner_text('#result')
        for key in ('brief','design','guide','studio'):
            p.click('[data-open='+key+']')
            assert p.locator('dialog').evaluate('d=>d.scrollWidth<=d.clientWidth')
            p.click('#close')
        print('verified demo',w)
    assert not errors,errors
    browser.close()
