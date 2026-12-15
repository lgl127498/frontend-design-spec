"""Offline studio regression checks. Use --capture to refresh the eight real presets."""
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2] / 'skills/frontend-design-spec/ui-library'
studio = (root / 'pages.html').as_uri()
shots = root / 'page-shots'
actions = {
    'PG01': (['#month'], '#range', '每四天'),
    'PG02': (['#day2', '#book'], '#result', '候补第 4 位'),
    'PG03': (['#blue', '#bag'], '#stock', '库存 3 件 · 购物袋 1 件'),
    'PG04': (['#task0 button'], '#summary', '已移至进行中 · 显示 1 / 4 项')
}
def exercise(frame, code):
    if code == 'PG04':
        frame.fill('#filter', '插画')
    for button in actions[code][0]:
        frame.click(button)
    check_state(frame, code)

def check_state(frame, code):
    _, selector, text = actions[code]
    assert text in frame.inner_text(selector), (code, frame.inner_text(selector))

def fits(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url

with sync_playwright() as pw, TemporaryDirectory() as tmp:
    browser = pw.chromium.launch()
    ctx = browser.new_context(offline=True, viewport={'width': 1400, 'height': 950})
    ctx.set_default_timeout(4000)
    ctx.add_init_script("Object.defineProperty(navigator,'clipboard',{value:undefined})")
    outer, doc = ctx.new_page(), ctx.new_page()
    errors = []
    for p in (outer, doc):
        p.on('pageerror', lambda e: errors.append(str(e)))
    for code in actions:
        outer.goto(studio+'?ids='+code)
        frame = outer.frames[1]
        frame.wait_for_selector('h1')
        expected = outer.inner_text('#recipe')
        exercise(frame, code)
        for choice in ['VS02','CL05','TY03','phone']:
            outer.click('#'+choice)
        frame.wait_for_function("document.body.dataset.style==='VS02' && document.body.style.getPropertyValue('--accent')==='#ae2452'")
        check_state(frame, code)
        assert frame.evaluate('innerWidth') == 390
        outer.click('#use')
        outer.click('#edit')
        outer.click('#copy')
        assert '手动复制' in outer.inner_text('#status')
        assert outer.input_value('#prompt').startswith('$frontend-design-spec edit ')
        outer.keyboard.press('Escape')
        outer.click('#share')
        assert outer.input_value('#manual') == code+' VS02 CL05 TY03'
        with outer.expect_download() as download:
            outer.click('#export')
        saved = Path(tmp) / download.value.suggested_filename
        download.value.save_as(saved)
        doc.goto(saved.as_uri())
        assert doc.evaluate("document.body.dataset.style==='VS02'")
        exercise(doc, code)
        outer.click('#reset')
        assert outer.inner_text('#recipe') == expected
        check_state(frame, code)
        for width in [320,390,768,1024,1440]:
            outer.set_viewport_size({'width':width,'height':860})
            fits(outer)
            fits(frame)
        for width in [320,390,621,741,960]:
            doc.set_viewport_size({'width':width,'height':300})
            for style in ['VS01','VS02','VS03','VS04']:
                for font in ['TY01','TY02','TY03']:
                    html = outer.evaluate('ids=>PageTemplates.html(PageKit.resolve(ids))',[code,style,font])
                    doc.set_content(html)
                    if code == 'PG01':
                        doc.evaluate('document.querySelector("#month").click()')
                    fits(doc)
                    broken = doc.evaluate("""Array.from(document.querySelectorAll('button,input,.bars,.box,.column,.number,.bar')).filter(el=>el.scrollWidth>el.clientWidth+1 || (el.matches('button,input') && el.offsetHeight<44)).map(e=>e.outerHTML.slice(0,60))""")
                    assert not broken, (width,code,style,font,broken)
            if width in [390,960] and '--capture' in sys.argv:
                shots.mkdir(exist_ok=True)
                doc.set_content(outer.evaluate('id=>PageTemplates.html(PageKit.resolve([id]))', code))
                doc.screenshot(path=shots/(code+('-mobile' if width==390 else '')+'.png'),full_page=True)
        print(code, 'OK', flush=True)
    outer.goto(studio+'?ids=PG99')
    assert '无效' in outer.inner_text('#message')
    outer.set_viewport_size({'width':390,'height':844})
    outer.select_option('#select-page','PG02')
    outer.frames[1].wait_for_selector('#book')
    outer.frames[1].click('#book')
    assert '成功' in outer.frames[1].inner_text('#result')
    outer.select_option('#select-color','CL01')
    outer.frames[1].click('#book')
    assert '余 6 位' in outer.frames[1].inner_text('#seats')
    # Exercise a hosted subdirectory with local files and no network.
    site='https://example.org/sub/gallery/'
    def mock(route):
        name=route.request.url.split('?')[0].split('/')[-1]
        if name in ['pages.html','pages.css','pages.js','page-kit.js','page-templates.js']:
            route.fulfill(path=root/name)
        else:
            route.abort()
    outer.route('https://example.org/**', mock)
    outer.goto(site+'pages.html?ids=PG04&private=secret#fragment')
    outer.frames[1].fill('#filter','private')
    outer.click('#phone')
    outer.click('#share')
    assert outer.url == outer.input_value('#manual') == site+'pages.html?ids=PG04,VS04,CL02,TY03&device=mobile'
    assert not errors, errors
    browser.close()
    print('Studio passed, 240 viewport / template / style / font checks, four offline exports.')
