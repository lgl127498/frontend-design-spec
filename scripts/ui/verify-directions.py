"""Exercise local direction switching, keyboard access, isolation and reset."""
from pathlib import Path
import json
import subprocess
import tempfile
from playwright.sync_api import sync_playwright

script = Path(__file__).resolve().parents[2] / 'skills/frontend-design-spec/scripts/directions.mjs'
with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    root = Path(temp)
    cases = []
    for i in range(3):
        f = root / f'{i}.html'
        f.write_text(f'<meta charset="utf-8"><input value="版本 {i}">')
        cases.append(dict(name=f'方向 {i}', file=f.name, note=f'说明 {i}'))
    config = root / 'variants.json'
    config.write_text(json.dumps(dict(title='选样', variants=cases)))
    dest = root / 'PREVIEW.html'
    cmd = ['node', script, config, dest]
    subprocess.run(cmd, check=True)
    assert subprocess.run(cmd, capture_output=True).returncode != 0
    browser = pw.chromium.launch()
    for width in (320, 390, 1280):
        page = browser.new_page(viewport=dict(width=width, height=740), offline=True)
        page.set_default_timeout(3000)
        page.goto(dest.as_uri())
        for i in (0, 1, 2, 0):
            tab = page.locator('nav button').nth(i)
            tab.press('Enter')
            assert tab.get_attribute('aria-pressed') == 'true'
            assert page.locator('[role=status]').inner_text() == f'说明 {i}'
            field = page.frame_locator('iframe:visible').locator('input')
            assert field.input_value() == f'版本 {i}'
            if i == 1:
                field.fill('保留这个值')
        page.locator('nav button').nth(1).click()
        assert field.input_value() == '保留这个值'
        if width == 1280:
            page.click('#size')
            assert page.locator('iframe:visible').bounding_box()['width'] == 390
            assert field.input_value() == '保留这个值'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.reload()
        page.locator('nav button').nth(1).click()
        assert field.input_value() == '版本 1'
        page.close()
        print('PASS directions', width)
    browser.close()
