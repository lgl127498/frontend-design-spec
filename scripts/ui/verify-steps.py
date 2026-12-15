from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
import zipfile
root=Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library'
with sync_playwright() as pw,TemporaryDirectory() as tmp:
    b=pw.chromium.launch()
    p=b.new_page(offline=True,viewport={'width':390,'height':820})
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    for key,code in [('court','steps-0-1-1'),('booking','steps')]:
        p.goto((root/'pages.html').as_uri()+'?scene='+key+'&flow='+code)
        assert p.input_value('#pathMode')=='steps'
        p.click('#audit summary')
        p.click('#runAudit')
        p.wait_for_function("!document.querySelector('#runAudit').disabled")
        assert '17/17' in p.inner_text('#auditReport'),p.inner_text('#auditReport')
        with p.expect_download() as dl:
            p.click('#bundle')
        with zipfile.ZipFile(dl.value.path()) as z:
            assert '三页流程' in z.read('DESIGN.md').decode()
            z.extractall(tmp)
        p.goto((Path(tmp)/'PREVIEW.html').as_uri())
        if key=='court':
            assert p.is_disabled('#advance')
            p.click('#slot0')
            assert p.is_disabled('#advance')
        p.click('#slot1')
        p.click('#advance')
        p.click('#revise')
        assert p.get_attribute('#slot1','aria-pressed')=='true'
        p.click('#advance')
        p.click('#book')
        p.wait_for_selector('#cancelBooking')
        assert ('140' if key=='court' else '10:30') in p.inner_text('#receipt')
        p.click('#cancelBooking')
        p.click('#again')
        assert p.is_enabled('#slot0')
    assert not errors,errors
    print('Three-step booking and court flows passed online-equivalent preview and offline ZIP')
    b.close()
