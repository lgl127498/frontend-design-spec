from pathlib import Path
import zipfile
from playwright.sync_api import sync_playwright
from tempfile import TemporaryDirectory
studio=(Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library/pages.html').as_uri()
scenes={'booking':'#dates','records':'#orders','work':'#works','read':'#chapterNo','brand':'#try'}
with TemporaryDirectory() as tmp,sync_playwright() as pw:
    b=pw.chromium.launch()
    p=b.new_page(offline=True)
    p.set_default_timeout(4500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(e))
    for key,el in scenes.items():
        p.goto(studio+'?scene='+key)
        f=p.frames[1]
        f.wait_for_selector(el)
        for width in [320,390,768,1280]:
            p.set_viewport_size({'width':width,'height':840})
            for doc in [p,f]:
                assert doc.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,key)
        if key=='booking':
            f.click('#date2')
            f.click('#slot1')
            assert f.is_disabled('#slot2')
            f.click('#book')
            f.wait_for_function("document.querySelector('#book').textContent==='取消预约'")
            p.select_option('#variant','radio')
            f.wait_for_function("document.body.dataset.variant==='radio'")
            p.click('#CL02')
            p.click('#copyEditor summary')
            payload='海岸 </script><script>throw 42</script>'
            p.fill('#brandText','春日工作室')
            p.fill('#headlineText',payload)
            p.fill('#introText','体验课预约')
            f.wait_for_function("document.getElementById('customIntro')?.textContent==='体验课预约'")
            assert f.inner_text('h1')==payload
            p.click('#use')
            assert '春日工作室' in p.input_value('#prompt')
            p.keyboard.press('Escape')
            assert '10:30' in f.inner_text('#chosen') and f.is_disabled('#date0')
            f.click('#book')
            f.wait_for_function("!document.querySelector('#date0').disabled")
        if key=='work':
            f.click('#type2')
            assert f.locator('.art').count()==2
            f.locator('.art').first.click()
            assert '海雾' in f.inner_text('#result')
        if key=='read':
            f.click('#next')
            assert '构图' in f.inner_text('#chapterTitle')
        if key=='brand':
            f.click('#try')
            f.fill('#note','example')
            assert '已记录' in f.inner_text('#result')
        if key=='records':
            f.locator('[data-order]').first.check()
            f.click('#finish')
            assert '已处理 1 条' in f.inner_text('#result')
        with p.expect_download() as download:
            p.click('#export')
        saved=Path(tmp)/(key+'.html')
        download.value.save_as(saved)
        p.goto(saved.as_uri())
        p.wait_for_selector(el)
        if key=='booking':
            assert p.inner_text('h1')==payload
            assert p.inner_text('#brand')=='春日工作室'
    p.goto(studio)
    p.locator('[data-brief]').first.click()
    f=p.frames[1]
    f.wait_for_selector('.rank')
    f.click('#month')
    for variant,selector in [('Q03','.donut'),('Q01','polyline'),('Q04','.rank')]:
        p.select_option('#variant',variant)
        f.wait_for_selector(selector)
        assert '每四天' in f.inner_text('#range')
    p.fill('#brief','私人标记 瑜伽课预约')
    p.click('#recommend')
    p.select_option('#variant','radio')
    p.click('#copyEditor summary')
    p.fill('#headlineText','云间工作室')
    p.frames[1].wait_for_function("document.body.dataset.variant==='radio' && document.querySelector('h1').textContent==='云间工作室'",polling=50)
    p.click('#system summary')
    p.focus('#param-radius')
    p.keyboard.press('End')
    p.frames[1].wait_for_function("document.body.style.getPropertyValue('--r')==='32px'",polling=50)
    p.frames[1].click('#slot1')
    p.click('#localEditor summary')
    p.select_option('#local-heading','center')
    p.select_option('#local-control','pill')
    p.click('#undoLocal')
    assert p.input_value('#local-control')==''
    p.click('#redoLocal')
    p.frames[1].wait_for_function("getComputedStyle(document.querySelector('#book')).borderRadius==='999px'",polling=50)
    assert '10:30' in p.frames[1].inner_text('#chosen')
    with p.expect_download() as css:
        p.click('#saveCss')
    assert '--r: 32px;' in css.value.path().read_text()
    with p.expect_download() as archive:
        p.click('#bundle')
    folder=Path(tmp)/'export'
    with zipfile.ZipFile(archive.value.path()) as z:
        assert set(z.namelist())=={'PREVIEW.html','DESIGN.md','GUIDE.md'}
        assert z.testzip() is None
        for name in z.namelist():
            data=z.read(name).decode()
            assert '私人标记' not in data and '0.1.0' in data
        assert '云间工作室' in z.read('DESIGN.md').decode()
        assert '--r: 32px;' in z.read('DESIGN.md').decode()
        z.extractall(folder)
    demo=b.new_page(offline=True,viewport={'width':390,'height':844})
    demo.goto((folder/'PREVIEW.html').as_uri())
    assert demo.inner_text('h1')=='云间工作室'
    assert demo.eval_on_selector('h1','h=>getComputedStyle(h).textAlign')=='center'
    demo.click('#slot1')
    demo.select_option('#switchView','cards')
    assert '10:30' in demo.inner_text('#chosen')
    demo.click('footer details:first-of-type summary')
    assert '$frontend-design-spec edit' in demo.inner_text('footer')
    demo.close()
    p.click('#project summary')
    with p.expect_download() as data:
        p.click('#saveProject')
    file=Path(tmp)/'sample.json'
    data.value.save_as(file)
    assert '私人标记' not in file.read_text() and '云间工作室' in file.read_text()
    p.goto(studio)
    p.click('#project summary')
    p.set_input_files('#projectFile',file)
    p.wait_for_function("document.getElementById('message').textContent.includes('已导入')")
    p.frames[1].wait_for_selector('#dates')
    assert p.input_value('#local-heading')=='center' and p.is_disabled('#undoLocal')
    assert p.input_value('#param-radius')=='32'
    assert p.frames[1].inner_text('h1')=='云间工作室' and p.input_value('#variant')=='radio'
    p.set_input_files('#projectFile',{'name':'bad.json','mimeType':'application/json','buffer':b'{"ids":["PG99"]}'})
    p.wait_for_function("document.getElementById('message').textContent.includes('无法导入')")
    assert p.input_value('#headlineText')=='云间工作室'
    p.click('#undoProject')
    p.frames[1].wait_for_selector('#month')
    assert p.input_value('#headlineText')==''
    assert not errors,errors
    print('Five scene flows and standalone exports passed')
