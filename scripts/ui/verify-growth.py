"""Check the hosted studio and deep links against the built site in a subdirectory."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
url = 'https://example.org/sub/gallery/pages.html'
with TemporaryDirectory() as temp, sync_playwright() as pw:
    subprocess.run(['node','--input-type=module','-e',
                    "import {buildSite} from './scripts/ui/site.mjs'; await buildSite(process.argv[1]);",temp],
                   check=True,cwd=root)
    b = pw.chromium.launch()
    p = b.new_page(offline=True)
    p.set_default_timeout(4000)
    p.add_init_script('Object.defineProperty(navigator,"clipboard",{value:undefined})')
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    def mock(route):
        path = Path(temp)/route.request.url.split('/sub/')[-1].split('?')[0]
        if path.is_file() and Path(temp).resolve() in path.resolve().parents:
            route.fulfill(path=path)
        else:
            route.abort()
    p.route('https://example.org/sub/**',mock)
    for w in [320,390,768,1280]:
        p.set_viewport_size(dict(width=w,height=844))
        p.goto(url)
        p.wait_for_selector('#compareDialog[open]')
        assert p.locator('#boards iframe').count()==3
        assert p.eval_on_selector('#compareDialog','d=>d.scrollWidth<=d.clientWidth')
        p.click('#compareDialog [data-install]')
        p.click('#useClaude')
        p.click('#copyCommand')
        assert '-a claude-code' in p.input_value('#manualSetup')
        assert p.eval_on_selector('#setup','d=>d.scrollWidth<=d.clientWidth')
        p.keyboard.press('Escape')
        if w<=1020:
            p.locator('#boardTabs button').nth(1).click()
        p.locator('#boards section').nth(1).locator('button').click()
        assert 'VS04' in p.inner_text('#recipe')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.click('#installSkill')
        p.click('#setupClose')
        p.goto(url+'?scene=booking&device=mobile')
        assert not p.is_visible('#compareDialog')
        p.frames[1].wait_for_selector('#dates')
    cases = url.replace('pages.html','cases.html')
    for w in [320,390,1280]:
        p.set_viewport_size(dict(width=w,height=844))
        for scene in ('court','rates','shoes'):
            p.goto(cases+'#'+scene)
            p.wait_for_selector(f'body[data-scene="{scene}"]')
            for i in range(2):
                if w<=800:
                    p.locator('.switcher button').nth(i).click()
                f = p.locator('article').nth(i).frame_locator('iframe')
                if scene=='court':
                    f.locator('#slot0').click()
                    f.locator('#slot1').click()
                    assert '140' in f.locator('#sum').inner_text()
                elif scene=='rates':
                    f.locator('#days7').click()
                    f.locator('#sort').click()
                    assert '7 天' in f.locator('#formula').inner_text()
                else:
                    f.locator('#size40').click()
                    f.locator('#bag').click()
                    assert '已订阅' in f.locator('#stock').inner_text()
                assert f.locator('html').evaluate('el=>el.scrollWidth<=el.clientWidth')
            plain=p.input_value('#instruction')
            assert plain.startswith('请按以下要求') and 'frontend-design-spec' not in plain
            p.select_option('#promptFormat','slash')
            assert p.input_value('#instruction').startswith('/frontend-design-spec edit ')
            p.select_option('#promptFormat','plain')
            assert p.input_value('#instruction')==plain
            p.click('#copyCase')
            assert '验收要求' in p.input_value('#instruction')
            assert '手动复制' in p.inner_text('#status')
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.locator('article a').last.click()
            assert 'scene='+scene in p.url and not p.is_visible('#compareDialog')
            if scene=='court':
                assert p.input_value('#select-style')=='VS04'
            else:
                assert p.input_value('#variant')==('list' if scene=='rates' else 'radio')
    p.goto(url+'?scene=court&device=mobile&flow=steps-0-1-1&private=secret')
    p.click('#copyEditor summary')
    p.fill('#headlineText','PRIVATE </script> & <b>test</b>')
    p.click('#compareDesigns')
    p.click('#shareCompare')
    link = p.input_value('#compareManual')
    assert 'options=VS04,VS02' in link and 'steps-0-1-1' in link
    assert p.url==link
    assert 'PRIVATE' not in link and 'secret' not in link
    p.click('#closeCompare')
    p.click('#art')
    p.wait_for_selector('#saveArt:enabled')
    default = p.get_attribute('#artPreview','src')
    assert default.startswith('data:image/png;') and not p.is_checked('#artCopy')
    p.check('#artCopy')
    p.wait_for_selector('#saveArt:enabled')
    assert p.get_attribute('#artPreview','src')!=default
    p.click('#closeArt')
    p.goto(link)
    assert p.locator('#boards iframe').count()==3
    p.click('#closeCompare')
    assert p.input_value('#headlineText')==''
    p.click('#art')
    p.wait_for_selector('#saveArt:enabled')
    assert p.get_attribute('#artPreview','src')==default
    p.click('#closeArt')
    p.goto(url+'?scene=court&compare=design&options=TY03,CL05')
    assert '等宽数字' in p.inner_text('#boards') and '玫瑰红' in p.inner_text('#boards')
    p.goto(url+'?scene=court&compare=design&options=VS02,VS02')
    assert '紧凑工具' in p.inner_text('#boards')
    for i,route in enumerate(['ids=PG0'+str(n) for n in range(1,5)]+
                             ['scene='+s for s in 'court rates shoes books booking records work read brand'.split()]):
        mobile = i%2==0
        p.set_viewport_size(dict(width=320 if mobile else 1280,height=840))
        p.goto(url+'?'+route+('&device=mobile' if mobile else ''))
        p.click('#art')
        p.wait_for_selector('#saveArt:enabled')
        assert p.eval_on_selector('#artDialog','el=>el.scrollWidth<=el.clientWidth')
        for mode in ['card','page']:
            p.select_option('#artMode',mode)
            with p.expect_download() as dl:
                p.click('#saveArt')
            png=dl.value.path().read_bytes()
            assert png[1:4]==b'PNG' and len(png)>12000
            assert int.from_bytes(png[16:20],'big')==(1080 if mode=='card' else 780 if mobile else 2560)
            if mode=='card':
                assert int.from_bytes(png[20:24],'big')==1440
        p.keyboard.press('Escape')
        assert p.locator('iframe').count()==1
    print('Shared presets, private copy protection and 26 PNG exports passed')
    assert not errors,errors
    print('Studio landing, nested installation, application and direct links passed')
    b.close()
