from pathlib import Path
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
    assert not errors,errors
    print('Five scene flows and standalone exports passed')
