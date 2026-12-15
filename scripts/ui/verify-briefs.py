from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
import json,zipfile,subprocess
root=Path(__file__).resolve().parents[2]
skill=root/'skills/frontend-design-spec'
cases=json.loads((root/'evaluations/briefs/cases.json').read_text())
with TemporaryDirectory() as temp,sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(offline=True,viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    for i,(title,selector) in enumerate([('羽毛球场','#courtA'),('退款率','#ranking'),('跑鞋','#sizes'),('图书','#scan')]):
        p.goto((skill/'ui-library/pages.html').as_uri())
        brief=cases[i][0]
        p.fill('#brief',brief)
        p.click('#recommend')
        f=p.frames[1]
        f.wait_for_selector(selector)
        for w in [320,390,768,1366]:
            p.set_viewport_size({'width':w,'height':844})
            for doc in (p,f):
                assert doc.evaluate('document.documentElement.scrollWidth<=innerWidth'),(i,w)
        target=Path(temp)/str(i)
        archive=target.with_suffix('.zip')
        subprocess.run(['node',str(skill/'scripts/find-ui.mjs'),'recommend',brief,'--bundle='+str(archive),'--offline'],check=True,stdout=subprocess.DEVNULL)
        with zipfile.ZipFile(archive) as z:
            assert title in z.read('DESIGN.md').decode()
            z.extractall(target)
        p.goto((target/'PREVIEW.html').as_uri())
        assert title in p.inner_text('h1')
        if i==0:
            p.click('#slot0')
            p.click('#slot2')
            assert '不连续' in p.inner_text('#result') and p.is_disabled('#book')
            p.click('#slot1')
            assert '140' in p.inner_text('#sum')
            p.click('#book')
            assert p.is_disabled('#courtB')
            p.click('#book')
            p.click('#courtB')
            assert p.is_disabled('#book')
        if i==1:
            assert '30 天' in p.inner_text('#formula')
            first=p.locator('.ranking').first.inner_text()
            p.click('#sort')
            assert first!=p.locator('.ranking').first.inner_text()
            p.click('#days7')
            assert '7 天' in p.inner_text('#formula')
        if i==2:
            p.click('#size40')
            p.click('#bag')
            assert '已订阅' in p.inner_text('#stock')
            p.click('#clay')
            assert '加入购物袋' in p.inner_text('#bag')
            p.click('#sea')
            assert '取消订阅' in p.inner_text('#bag')
        if i==3:
            p.click('#scan')
            assert '01-08' in p.inner_text('#due')
            p.click('#renew')
            assert '01-22' in p.inner_text('#due') and p.is_disabled('#renew')
            p.click('#giveBack')
            assert p.is_disabled('#renew')
    assert not errors,errors
    print('Four fixed briefs passed studio, CLI archive, constraints and interaction checks')
