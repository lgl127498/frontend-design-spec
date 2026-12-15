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
    assert not errors,errors
    print('Studio landing, nested installation, application and direct links passed')
    b.close()
