"""Verify the site ZIP landing page works offline, including legacy deep links."""
from tempfile import TemporaryDirectory
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with TemporaryDirectory() as tmp, sync_playwright() as pw:
    subprocess.run(['node','--input-type=module','-e',
        "import {buildSite} from './scripts/ui/site.mjs';await buildSite(process.argv[1]);",tmp],check=True,cwd=root)
    home=(Path(tmp)/'index.html').as_uri()
    b=pw.chromium.launch()
    p=b.new_page(offline=True,has_touch=True)
    p.set_default_timeout(3000)
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{if(window.block)throw Error();window.saved=text}}})")
    for w,h in [(320,568),(375,667),(390,760),(390,844),(768,768),(881,720),(768,1024),(1024,720),(1280,720),(1366,768),(1440,900)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.goto(home+'?utm_source=github')
        p.tap('.scene')
        assert p.locator('.land.night').count()==1
        p.focus('.scene')
        p.keyboard.press('Enter')
        assert p.get_attribute('.scene','aria-label')=='进入星夜归途'
        assert p.locator('[data-fx]').count()==6
        for control in p.locator('[data-fx]').all():
            code=control.get_attribute('data-fx')
            control.tap()
            assert p.get_attribute('#stage','data-id')==code
            assert p.get_attribute('#paramsLink','href').endswith('#'+code)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight'),(w,code,p.evaluate('document.documentElement.scrollHeight'))
            p.tap('#copyFx')
            assert code in p.evaluate('saved')
            assert p.is_visible('#homeRepo') and p.is_hidden('#guide')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight'),(w,code)
            p.tap('#again')
            assert p.is_hidden('#homeRepo') and p.is_visible('#guide')
            if code=='FX18':
                p.wait_for_selector('.panel.expanded')
                p.keyboard.press('Escape')
                p.wait_for_selector('.panel.expanded',state='detached')
            assert p.locator('#stage button').count()
        print('PASS home',w,flush=True)
    p.evaluate('window.block=true')
    p.click('#copyFx')
    assert 'FX08' in p.input_value('#manualText')
    p.keyboard.press('Escape')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-fx=FX33]')
    p.click('.scene')
    assert p.locator('.night').count()==1 and not p.evaluate('document.querySelector(".scene").getAnimations({subtree:true}).length')
    p.click('#paramsLink')
    p.wait_for_selector('#stage[data-id=FX33]')
    assert '/gallery/motion.html#FX33' in p.url
    for fragment,target in [('#FX24','motion.html#FX24'),('#sidebar','index.html#sidebar'),('?install=1','index.html'),('?compare=M04,M05&device=mobile&live=1','index.html?compare=M04,M05'),('?scene=court&device=mobile','pages.html')]:
        p.goto(home+fragment,wait_until='commit')
        p.wait_for_url('**/gallery/'+target+'*')
        if 'install' in fragment:p.wait_for_selector('#setup[open]')
    assert not errors,errors
    b.close()
    print('PASS links, keyboard, reduced motion, denied clipboard')
