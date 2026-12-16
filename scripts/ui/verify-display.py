"""Exercise local files, a clean site's subpath, and a self-contained interactive attachment."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import sys
base=Path(__file__).resolve().parents[2]
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base/'skills/frontend-design-spec'
gallery=(root/'ui-library/library.html').as_uri()
class Static(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def exercise(p):
    p.wait_for_selector('iframe')
    assert p.locator('iframe').count()==2
    frame=p.frame_locator('iframe').first
    frame.locator('#expand').click()
    assert frame.locator('nav').evaluate('n=>n.offsetWidth')==200
    p.locator('.live-title button').first.click()
    assert frame.locator('nav').evaluate('n=>n.offsetWidth')==64
    p.click('#mobile')
    assert frame.locator('body').evaluate('()=>innerWidth')==390
    assert p.frame_locator('iframe').nth(1).locator('dialog').is_visible()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.click('#desktop')
    assert frame.locator('body').evaluate('()=>innerWidth')==720

def submit_forms(p):
    p.locator('iframe[title^=M03]').scroll_into_view_if_needed()
    form=p.frame_locator('iframe[title^=M03]')
    form.locator('[type=submit]').click()
    assert form.locator('#error').is_visible()
    form.locator('input').fill('演示测试项目')
    form.locator('[type=submit]').click()
    assert '演示测试项目' in form.locator('output').inner_text()
    assert not form.locator('dialog').is_visible()
    p.locator('iframe[title^=F02]').scroll_into_view_if_needed()
    filters=p.frame_locator('iframe[title^=F02]')
    filters.locator('input').fill('没有匹配')
    assert filters.locator('li:visible').count()==5
    filters.locator('.primary').click()
    assert filters.locator('li:visible').count()==0
    filters.locator('[type=button]').click()
    assert filters.locator('li:visible').count()==5

with TemporaryDirectory() as tmp, sync_playwright() as pw:
    demo=Path(tmp)/'paired.html'
    run(['node',root/'scripts/export-preview.mjs',demo,'S02','S04'],check=True)
    b=pw.chromium.launch()
    p=b.new_page(offline=True,locale='zh-CN')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script('Object.defineProperty(navigator,"clipboard",{value:undefined})')
    p.set_default_timeout(3500)
    for w in (1440,1024,768,390,320):
        p.set_viewport_size(dict(width=w,height=900))
        p.goto(demo.as_uri())
        exercise(p)
        p.locator('.live-actions button').first.click()
        assert 'NAV-SIDEBAR-002' in p.locator('textarea').first.input_value()
        p.goto(gallery+'#sidebar')
        while not p.is_visible('#NAV-SIDEBAR-002 .add'):
            p.click('#next')
        p.click('#NAV-SIDEBAR-002 .add')
        while not p.is_visible('#NAV-SIDEBAR-004 .add'):
            p.click('#next')
        p.click('#NAV-SIDEBAR-004 .add')
        p.click('#compare')
        exercise(p)
        p.click('#share')
        assert p.input_value('#manual')=='$frontend-design-spec styles S02 S04 提供交互预览'
        p.locator('.quickUse').nth(1).click()
        assert 'NAV-SIDEBAR-004' in p.input_value('#prompt')
        p.keyboard.press('Escape')
        p.click('#still')
        assert p.locator('#grid article').count()==2
        p.click('#clearCompare')
        assert p.locator('#grid article').count()==8
        print('verified offline gallery & exported preview',w,flush=True)
    p.goto(gallery+'?id=S02&device=mobile')
    assert p.get_attribute('.shot img','src').endswith('mobile.png')
    p.click('#desktop')
    p.select_option('#familyMenu','modal')
    p.reload()
    assert p.locator('#grid article').count()==6
    assert p.get_attribute('#desktop','aria-pressed')=='true'
    p.goto(gallery+'?compare=S01,S99')
    assert p.locator('article').count()==0 and p.is_disabled('#share')
    p.goto(gallery+'#NAV-SIDEBAR-005')
    assert p.locator('#NAV-SIDEBAR-005').count()==1
    p.goto(gallery+'#family=all&live=1')
    p.wait_for_load_state('load')
    seen=set()
    while True:
        assert 1<=p.locator('iframe').count()<=2
        for frame in p.locator('iframe').all():
            seen.add(frame.get_attribute('title'))
            frame.content_frame.locator('body[data-ui]').wait_for(state='attached')
        if p.is_disabled('#next'):break
        p.click('#next')
    assert len(seen)==100
    p.goto(gallery+'?compare=M03,F02&live=1')
    submit_forms(p)
    paired_forms=Path(tmp)/'forms.html'
    run(['node',root/'scripts/export-preview.mjs',paired_forms,'M03','F02','--mobile'],check=True)
    p.goto(paired_forms.as_uri())
    submit_forms(p)
    print('verified form validation, submission and filtering in both live views')
    p.goto(gallery+'?compare=G01,G02,G03,G04&live=1')
    for i in range(4):
        frame=p.frame_locator('iframe').nth(i)
        frame.locator('#region[aria-busy=false]').wait_for(state='attached',timeout=6500)
        assert frame.locator('#go').inner_text()=='重新演示'
    print('verified completion for all loading states')
    nojs=b.new_page(java_script_enabled=False,offline=True)
    nojs.goto(demo.as_uri())
    assert nojs.locator('img').count()==2
    nojs.close()
    print('verified 100 embedded components and no-script fallback')
    if len(sys.argv)>2:
        site=Path(sys.argv[2]).resolve()
    else:
        site=Path(tmp)/'site'
        run(['node','--input-type=module','-e',"import {buildSite} from './scripts/ui/site.mjs'; await buildSite(process.argv[1]);",site],check=True,cwd=base)
    p.context.set_offline(False)
    p.set_viewport_size(dict(width=1340,height=920))
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=str(site.parent)))
    thread=Thread(target=server.serve_forever,daemon=True)
    thread.start()
    try:
        url=f'http://127.0.0.1:{server.server_port}/{site.name}/'
        p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
        p.goto(url+'gallery/?install=1')
        p.wait_for_selector('#setup[open]')
        p.click('#setupClose')
        p.goto(url+'?compare=S04,S02&device=mobile&live=1')
        p.wait_for_selector('iframe')
        assert p.locator('iframe').first.get_attribute('title').startswith('S04')
        assert p.get_attribute('#mobile','aria-pressed')=='true'
        p.click('#share')
        link=p.input_value('#manual')
        assert link==url+'gallery/index.html?compare=S04,S02&device=mobile&live=1',link
        p.goto(link)
        assert p.locator('iframe').nth(1).get_attribute('title').startswith('S02')
        assert p.get_attribute('#mobile','aria-pressed')=='true'
        p.goto(url+'gallery/?device=mobile#modal')
        assert p.locator('#grid article').count()==6
        p.click('#share')
        assert p.input_value('#manual')==url+'gallery/?device=mobile#modal'
        p.goto(url+'gallery/#sidebar')
        p.fill('#query','敏感信息 S02 和 S04')
        p.click('#share')
        assert p.input_value('#manual')==url+'gallery/?compare=S02,S04'
        assert p.request.get(url+'images/sidebar/S02.png').status==200
        assert p.request.get(url+'images/sidebar/compare.png').status==200
        print('verified HTTP subpath, public assets and sanitized shared links')
    finally:
        server.shutdown()
        server.server_close()
    b.close()
    assert not errors,errors
