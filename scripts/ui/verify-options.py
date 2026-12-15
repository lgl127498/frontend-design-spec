"""Compare working alternatives, preserve interactive state and check theme portability."""
from pathlib import Path
import zipfile,json
from playwright.sync_api import sync_playwright
studio=(Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library/pages.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    p=browser.new_page(offline=True)
    p.set_default_timeout(5500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(studio+'?scene=court&device=mobile')
    live=p.frame_locator('#preview')
    live.locator('#slot0').click()
    live.locator('#slot1').click()
    for width in [1440,1024,768,390,320]:
        p.set_viewport_size({'width':width,'height':850})
        p.click('#compareDesigns')
        assert p.locator('#boards iframe').count()==3
        if width<=1020:
            p.locator('#boardTabs button').nth(1).click()
        candidate=p.locator('#boards section').nth(1)
        candidate.frame_locator('iframe').locator('#slot0').click()
        assert '70' in candidate.frame_locator('iframe').locator('#sum').inner_text()
        assert p.eval_on_selector('#compareDialog','d=>d.scrollWidth<=d.clientWidth')
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if width==320:
            candidate.locator('button').click()
        else:
            p.click('#closeCompare')
        assert '140' in live.locator('#sum').inner_text()
    assert 'VS04' in p.inner_text('#recipe')
    p.click('#projectStyle summary')
    p.fill('#themeSource',':root { --primary:#28543a; --gap:17px; --ignored:url(never); }')
    p.click('#readTheme')
    assert '已忽略 ignored' in p.inner_text('#diff') and '#28543a' in p.inner_text('#diff')
    p.click('#applyTheme')
    p.frames[1].wait_for_function("document.body.style.getPropertyValue('--accent')==='#28543a'",polling=40)
    assert '140' in live.locator('#sum').inner_text()
    p.click('#use')
    assert '#28543a' in p.input_value('#prompt') and 'never' not in p.input_value('#prompt')
    p.keyboard.press('Escape')
    with p.expect_download() as dl:
        p.click('#bundle')
    with zipfile.ZipFile(dl.value.path()) as z:
        for name in ['PREVIEW.html','DESIGN.md']:
            assert '#28543a' in z.read(name).decode() and 'url(never)' not in z.read(name).decode()
    p.click('#project summary')
    with p.expect_download() as data:
        p.click('#saveProject')
    assert json.loads(data.value.path().read_text())['custom']['accent']=='#28543a'
    p.click('#undoTheme')
    assert '#28543a' not in p.inner_text('#tokens')
    p.fill('#themeSource','--accent:#ffffff;')
    p.click('#readTheme')
    p.click('#applyTheme')
    p.click('#audit summary')
    p.click('#runAudit')
    p.wait_for_function("!document.querySelector('#runAudit').disabled")
    assert '对比度低于' in p.inner_text('#auditReport')
    p.click('#resetPalette')
    p.fill('#brief','只要最近14天各渠道转化率从低到高，不要门店排名')
    p.click('#recommend')
    live.locator('#sort').wait_for()
    assert '从低到高' in live.locator('#sort').inner_text() and '14 天' in live.locator('#formula').inner_text()
    p.fill('#brief','Book a tennis court from a phone for two consecutive slots without pricing')
    p.click('#recommend')
    live.locator('#courtA').wait_for()
    assert '网球场' in live.locator('h1').inner_text() and '¥' not in live.locator('body').inner_text()
    p.goto(studio+'?scene=court&device=mobile&compare=design')
    p.wait_for_selector('#compareDialog[open]')
    assert p.locator('#boards iframe').count()==3
    p.click('#closeCompare')
    p.click('#audit summary')
    p.fill('#brief','各分店上周退款率')
    p.click('#recommend')
    p.wait_for_function("!document.querySelector('#runAudit').disabled")
    assert '统计周期 上周' in p.inner_text('#auditReport')
    assert not errors,errors
    print('Comparison, project tokens, contrast warning, ascending rates and English exclusions passed')
    browser.close()
