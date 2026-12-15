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
    assert not errors,errors
    print('Studio landing, nested installation, application and direct links passed')
    b.close()
