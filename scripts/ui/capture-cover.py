"""Render cover layouts using the actual demo in a local iframe."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
media=root/'docs/media'
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(offline=True,viewport={'width':1280,'height':640})
    for lang in ['zh','en']:
        page.goto((media/'cover.html').as_uri()+'#'+lang)
        if lang=='en': page.reload()
        page.frame_locator('iframe').locator('#action').wait_for()
        page.evaluate('document.fonts.ready')
        assert page.locator('main').bounding_box()['width']<720
        page.screenshot(path=media/('cover-'+lang+'.png'))
    browser.close()
