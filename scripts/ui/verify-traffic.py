"""Exercise production routes with a local site and intercepted, never transmitted, stats."""
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlparse,parse_qs
import json, subprocess
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
site='https://tomorrow-wksp.github.io/'
with TemporaryDirectory() as tmp, sync_playwright() as pw:
    subprocess.run(['node','--input-type=module','-e',
        "import {buildSite} from './scripts/ui/site.mjs';await buildSite(process.argv[1],{account:'qa-only'});",tmp],cwd=root,check=True)
    b=pw.chromium.launch()
    p=b.new_page(offline=True)
    p.set_default_timeout(4000)
    events=[];errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def route(r):
        url=urlparse(r.request.url)
        if url.hostname=='qa-only.goatcounter.com':
            events.append((parse_qs(url.query),r.request.all_headers()))
            r.fulfill(status=204)
        elif url.hostname=='raw.githubusercontent.com':
            r.fulfill(json=[dict(date='2026-01-01',stars=1,forks=0,packages=24,downloads=59),dict(date='2026-01-02',stars=2,forks=0,packages=24,downloads=60)])
        else:
            path=Path(tmp)/url.path.removeprefix('/frontend-design-spec').strip('/')
            if path.is_dir():path=path/'index.html'
            if path.is_file() and Path(tmp).resolve() in path.resolve().parents:r.fulfill(path=path)
            else:print('unmapped',path);errors.append(str(url));r.abort()
    p.context.route('**/*',route)
    p.add_init_script("""Object.defineProperty(navigator,'webdriver',{value:false});
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{if(window.fail)throw Error()}}})""")
    gallery=site+'gallery/index.html'
    p.goto(gallery+'?utm_source=xiaohongshu&extra=PRIVATE&id=M04',referer='https://example.org/PRIVATE')
    p.wait_for_timeout(1100)
    def paths():return [x['p'][0] for x,_ in events]
    assert paths()==['/gallery','view/M04'],paths()
    assert events[0][0]['q']==['utm_source=xiaohongshu']
    p.click('.like');p.click('.save');p.click('.shot')
    p.wait_for_timeout(1100)
    p.click('.quickUse')
    p.fill('#brief','PRIVATE-需求文本')
    p.click('#copy')
    p.evaluate('window.fail=true')
    p.click('#copy')
    p.keyboard.press('Escape')
    p.click('#installSkill');p.click('#setupClose')
    p.fill('#query','PRIVATE-搜索词')
    p.wait_for_timeout(100)
    assert paths()==['/gallery','view/M04','like/M04','save/M04','try/M04','copy/M04','install/gallery'],paths()
    assert 'PRIVATE' not in json.dumps(events)
    assert all('referer' not in h and 'cookie' not in h for _,h in events)
    p.goto(gallery+'#saved')
    assert p.get_attribute('.save','aria-pressed')=='true'
    assert p.is_hidden('#share')
    p.click('.save')
    assert p.locator('article:visible').count()==0
    p.goto(site+'?utm_source=github')
    p.click('.scene')
    p.click('#again')
    p.click('#copyFx')
    p.click('#paramsLink')
    p.click('#replay')
    p.click('#prompt')
    p.fill('#text','PRIVATE')
    p.click('#copy')
    p.evaluate("studioStats.event('try','FX99')")
    p.wait_for_timeout(100)
    assert paths().count('try/FX33')==2 and paths().count('copy/FX33')==2,paths()
    assert '/home' in paths() and '/motion' in paths() and 'try/FX99' not in paths()
    assert 'PRIVATE' not in json.dumps(events)
    p.goto(gallery+'#liked')
    p.click('.like')
    p.goto(site+'gallery/pages.html?scene=court&private=PRIVATE')
    p.click('#use');p.click('#copy')
    p.goto(site+'gallery/cases.html')
    p.click('#openCase');p.click('#copyCase')
    p.goto(site+'stats.html')
    p.wait_for_selector('#downloads:text("60")')
    assert p.locator('#links button').count()==4
    for k in ['unlike/M04','unsave/M04','/studio','copy/studio','/cases','copy/cases']:assert k in paths(),paths()
    assert 'PRIVATE' not in json.dumps(events)
    p.click('section:nth-of-type(2) summary')
    p.click('#toggle')
    before=len(events)
    for w in [320,390,768,1440]:
        p.set_viewport_size(dict(width=w,height=780))
        p.goto(gallery)
        p.click('article:visible .like')
        assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
        assert p.locator('.info .line:visible').first.evaluate('e=>e.scrollWidth<=e.clientWidth')
    assert len(events)==before
    p.goto(gallery+'?stats=on')
    p.click('article:visible .save')
    assert len(events)==before
    p.goto(site+'stats.html')
    p.click('section:nth-of-type(2) summary')
    p.click('#toggle')
    with p.expect_response('https://qa-only.goatcounter.com/**'):
        p.goto(gallery+'?utm_source=PRIVATE')
    assert events[-1][0].get('q') is None and len(events)==before+1,events[-1][0]
    before=len(events)
    p.goto('https://example.org/gallery/index.html')
    p.click('article:visible .save')
    p.add_init_script("Object.defineProperty(navigator,'doNotTrack',{value:'1'})")
    p.goto(gallery)
    p.click('article:visible .save')
    assert len(events)==before
    assert not errors,errors
    print('PASS hosted activity, successful copies, opt-out, attribution, personal lists, dashboard and external hosts')
    b.close()
