from pathlib import Path
from playwright.sync_api import sync_playwright
import zipfile,sys
studio=(Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library/pages.html').as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(offline=True,viewport={'width':390,'height':844})
    p.set_default_timeout(5000)
    p.goto(studio+'?scene=court&flow=steps-0-1-1&device=mobile')
    p.click('#copyEditor summary')
    p.fill('#headlineText','周末球场')
    p.click('#engineering summary')
    with p.expect_download() as dl:
        p.click('#exportCode')
    with zipfile.ZipFile(dl.value.path()) as z:
        assert z.testzip() is None
        assert len(z.namelist())==10 and '周末球场' in z.read('design.mjs').decode()
        assert 'CourtSlots.jsx' in z.namelist() and 'CourtSlots.vue' in z.namelist()
        if len(sys.argv)>1:
            dl.value.save_as(sys.argv[1])
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    b.close()
    print('Adapter ZIP exported with configuration and native slot components')
