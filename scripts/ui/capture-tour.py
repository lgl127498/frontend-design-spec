"""Record the bundled court prototype for the bilingual README. Needs Chromium and Pillow."""
from pathlib import Path
from io import BytesIO
from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
studio = root / 'skills/frontend-design-spec/ui-library/pages.html'
media = root / 'docs/media'
labels = {
    'zh': [('选两个连续时段', '轻盈卡片 · VS01'), ('已选 12:00', '再选相邻的 13:00'), ('两小时，合计 ¥140', '接下来只改视觉风格'), ('切换到紧凑工具', '已选时段和金额都保留'), ('只把按钮改成胶囊形', '其他区域保持原样')],
    'en': [('Pick two time slots', 'Airy cards · VS01'), ('12:00 selected', 'Add the next slot at 13:00'), ('Two hours, ¥140', 'Now change the visual style'), ('Switch to compact', 'Same slots. Same total.'), ('Round the buttons', 'Keep everything else in place')]
}
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(offline=True, viewport={'width': 1120, 'height': 620})
    page.goto(studio.as_uri()+'?scene=court&device=mobile')
    live = page.frames[1]
    live.wait_for_selector('#slot0')
    stage = browser.new_page(offline=True, viewport={'width': 1120, 'height': 620})
    page.set_default_timeout(3500); stage.set_default_timeout(3500)
    stage.goto((media/'tour.html').as_uri())
    frames = {lang: [] for lang in labels}
    for step in range(5):
        if step in (1, 2):
            live.click('#slot'+str(step-1))
        if step == 3:
            page.click('#compareDesigns')
            page.locator('#boards section').nth(1).locator('button').click()
            live.wait_for_function("document.body.dataset.style==='VS04'", polling=50)
        if step == 4:
            page.click('#localEditor summary')
            page.select_option('#local-control','pill')
            live.wait_for_function("getComputedStyle(document.querySelector('#slot0')).borderRadius==='999px'", polling=50)
        if step >= 2:
            assert '140' in live.inner_text('#sum')
        # Reproduce the current live DOM, including selection and button state.
        stage.locator('iframe').evaluate('(f,html)=>f.srcdoc=html',live.evaluate("""()=>{
            const copy=document.documentElement.cloneNode(true);
            copy.querySelectorAll('script').forEach(el=>el.remove());
            return '<!doctype html>'+copy.outerHTML
        }"""))
        stage.frames[1].wait_for_selector('#slot0')
        for lang, captions in labels.items():
            stage.evaluate('([i,pair])=>caption(i,pair)',[step,captions[step]])
            frames[lang].append(Image.open(BytesIO(stage.screenshot())))
    for lang, pictures in frames.items():
        pictures[0].save(media/f'tour-{lang}.gif', save_all=True, append_images=pictures[1:],
                         duration=[2000,1100,1700,2100,2400], loop=0)
    browser.close()
