"""Use a real gallery screenshot and verify the local-only import path."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library'
with sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(offline=True,viewport={'width':320,'height':800})
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
    p.goto((root/'pages.html').as_uri())
    p.click('#reference summary')
    p.set_input_files('#referenceFile',root/'page-shots/PG02-mobile.png')
    p.wait_for_selector('#stageReference')
    assert p.locator('#pickedRoles input').count()==6 and p.locator('#sampleColors span').count()>1
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert '390 ×' in p.inner_text('#referenceInfo')
    previous=p.frames[1].evaluate("document.body.style.getPropertyValue('--accent')")
    p.fill('[data-role=accent]','#174294')
    p.click('#stageReference')
    assert '#174294' in p.inner_text('#diff')
    assert previous==p.frames[1].evaluate("document.body.style.getPropertyValue('--accent')")
    p.click('#applyTheme')
    p.frames[1].wait_for_function("document.body.style.getPropertyValue('--accent')==='#174294'",polling=40)
    p.click('#undoTheme')
    p.frames[1].wait_for_function("v=>document.body.style.getPropertyValue('--accent')===v",arg=previous,polling=40)
    p.click('#clearReference')
    assert p.locator('#pickedRoles input').count()==0
    p.set_input_files('#referenceFile',{'name':'bad.png','mimeType':'image/png','buffer':b'broken'})
    p.wait_for_function("document.getElementById('referenceInfo').textContent.includes('无法读取')")
    assert not errors,errors
    b.close()
    print('Local screenshot analysis, preview, undo and invalid file handling passed')
