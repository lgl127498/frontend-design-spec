"""Rebuild sample screenshots using local Python Playwright and Chromium."""
from pathlib import Path
import json, sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2] / 'skills/frontend-design-spec/ui-library'
groups = json.loads((root/'index.json').read_text())['groups']

def exercise(p,code,mobile):
    if code.startswith('S'):
        if mobile or code=='S04':
            p.keyboard.press('Escape')
            assert p.evaluate("document.activeElement.id=='open'")
            p.click('#open')
        if code=='S02' and not mobile:
            assert p.locator('nav').bounding_box()['width']==64
            p.click('#expand')
            assert p.locator('nav').bounding_box()['width']==200
        if code in ('S03','S07'):
            p.click('[aria-controls=work]')
            assert p.is_hidden('#work')
            p.click('[aria-controls=work]')
        if code=='S05':
            p.click('[data-space=team]')
            assert p.inner_text('h1')=='共享文件'
        else:
            p.click('[aria-label="任务清单"]')
            assert p.inner_text('h1')=='任务清单'
    elif code.startswith('M'):
        p.keyboard.press('Escape')
        assert not p.is_visible('dialog') and p.evaluate("document.activeElement.id=='open'")
        p.click('#open')
        if code in ('M02','M03'):
            p.click('[type=submit]')
            assert p.is_visible('#error')
            p.fill('input','春季企划')
        if code=='M06':
            p.click('[type=submit]')
            p.click('#back')
            p.click('[type=submit]')
        p.locator('[type=submit]').first.click()
        assert not p.is_visible('dialog') and p.inner_text('output')
    elif code.startswith('B'):
        if code in ('B03','B04'):
            p.click('.trigger')
            assert p.is_visible('#options')
            p.keyboard.press('Escape')
            assert p.is_hidden('#options')
            p.click('.trigger')
            p.locator('#options button').nth(1).click()
            assert p.inner_text('h1')==('夏日画册' if code=='B04' else '品牌设计')
        if code=='B03':
            assert p.locator('nav button').count()==2
        p.click('[data-level="0"]')
        assert p.inner_text('h1')=='工作台' and p.locator('[aria-current]').count()==1 and p.inner_text('nav').strip()=='工作台'
    elif code.startswith('C'):
        p.focus('[aria-controls=a0]')
        p.keyboard.press('Enter')
        assert p.is_hidden('#a0')
        p.keyboard.press('Space')
        assert p.is_visible('#a0')
        if code=='C01':
            p.click('[aria-controls=a1]')
            assert p.is_hidden('#a0')
    elif code.startswith('T'):
        p.keyboard.press('Escape')
        assert p.is_hidden('#note')
        p.click('[aria-describedby]')
        assert p.is_visible('#note')
    elif code.startswith('D'):
        p.click('th button')
        assert p.locator('tbody tr').first.get_attribute('data-value')=='1270'
        if code=='D03':
            p.check('#all')
            assert p.locator('tbody :checked').count()==5
    elif code.startswith('F'):
        p.fill('input','不存在')
        if code=='F02':
            assert p.locator('li:visible').count()==5
            p.click('.primary')
        assert p.locator('li:visible').count()==0
        p.click('[type=button]')
        assert p.locator('li:visible').count()==5
    elif code[0] in 'HN':
        p.click('[data-page="项目"]')
        assert p.inner_text('h1')=='项目' and p.locator('[aria-current]').count()==1
        if code=='H03':
            p.locator('[data-scope]').last.click()
            assert '初稿' in p.inner_text('#work')
        if code=='H04':
            p.click('#more')
            p.keyboard.press('Escape')
            assert p.is_hidden('#panel') and p.evaluate("document.activeElement.id=='more'")
            p.click('#more')
            p.click('[data-page="我的"]')
            assert p.inner_text('h1')=='我的'
        if code=='N03':
            p.click('#create')
            p.click('[value=new]')
            p.wait_for_function("document.querySelector('#work').textContent.includes('草稿')")
    elif code[0]=='V':
        p.focus('#tab0')
        p.keyboard.press('ArrowDown' if code=='V04' and not mobile else 'ArrowRight')
        assert p.is_visible('#view1') and p.is_hidden('#view0')
        p.keyboard.press('End')
        assert p.is_visible('#view2')
    elif code[0]=='P':
        if code=='P01':p.click('[data-page="2"]')
        elif code=='P03':
            p.fill('input','99')
            p.click('form button')
            assert '1 – 3' in p.inner_text('output')
            p.fill('input','2')
            p.keyboard.press('Enter')
        else:p.click('#next')
        assert '6 / 15' in p.inner_text('output')
        if code=='P04':
            for _ in range(3):p.click('#next')
            assert p.locator('.tile').count()==15 and p.is_disabled('#next')
        if code in ['P01','P02']:
            p.click('#prev')
            assert p.is_disabled('#prev')
    elif code[0]=='W':
        p.click('#prev')
        assert p.is_disabled('#prev')
        for _ in range(3):p.click('#next')
        assert '已创建' in p.inner_text('#title')
        p.click('#next')
        assert p.is_disabled('#prev')
    elif code[0]=='K':
        if code=='K03':
            p.locator('[aria-pressed]').first.click()
            assert '取消' in p.inner_text('output')
        elif code=='K02':
            p.locator('#menu button').first.click()
            assert 'PNG' in p.inner_text('output') and p.is_hidden('#menu')
        else:
            p.click('#go')
            if code=='K05':
                assert p.is_disabled('#go')
                p.wait_for_selector('#go:enabled')
                assert '失败' in p.inner_text('output')
                p.click('#go')
                p.wait_for_selector('#go:enabled')
            assert '已' in p.inner_text('output')
    elif code[0]=='I':
        if code=='I01':
            p.fill('input','没有')
            assert p.locator('.tile:visible').count()==0
            p.click('#clear')
            assert p.locator('.tile:visible').count()==3
        else:
            p.fill('#field',' ')
            p.click('#go')
            assert p.get_attribute('#field','aria-invalid')=='true'
            p.fill('#field',{'I02':'a@example.org','I03':'10.25','I04':'测试内容'}[code])
            p.click('#go')
            assert '已保存' in p.inner_text('output')
    elif code[0]=='R':
        if code=='R01':
            p.fill('#search','没有')
            assert '没有' in p.inner_text('output')
            p.fill('#search','叶')
            p.keyboard.press('Enter')
            assert '叶澄' in p.inner_text('output') and p.is_hidden('#list')
            p.click('#search')
            p.keyboard.press('ArrowUp')
            p.keyboard.press('Enter')
            assert '周晨' in p.inner_text('output')
        elif code=='R02':
            p.locator('label').first.click()
            assert '仅自己' in p.inner_text('output')
        elif code=='R03':
            assert p.evaluate("document.querySelector('#all').indeterminate")
            p.click('#all')
            assert p.locator('input:checked').count()==4
        else:
            p.click('#clear')
            assert not p.locator('[aria-pressed=true]').count()
    elif code[0]=='J':
        p.click('#s0')
        if code=='J04':
            p.wait_for_selector('#s0:enabled')
            assert '失败' in p.inner_text('output') and p.get_attribute('#s0','aria-checked')=='false'
            p.click('#s0')
            p.wait_for_selector('#s0:enabled')
            assert p.get_attribute('#s0','aria-checked')=='true'
        elif code=='J02':
            assert p.is_disabled('#s1')
            p.click('#s0')
            assert not p.is_disabled('#s1')
        else:assert p.get_attribute('#s0','aria-checked')=='false'
    elif code[0]=='Y':
        if code=='Y04':
            p.locator('#days button').nth(1).click()
            assert '2026-11-15' in p.inner_text('output')
        else:
            p.click('#next')
            assert '2027' in p.inner_text('#month')
            p.locator('#days button').first.click()
            if code=='Y02':
                p.click('#prev')
                p.locator('#days button').last.click()
                assert '2026-12-31 至 2027-01-01' in p.inner_text('output')
            else:assert '2027-01' in p.inner_text('output')
    elif code[0]=='U':
        good=root/'navigation/sidebar/S01-fixed/preview.png' if code in ['U01','U02'] else dict(name='test.pdf',mimeType='application/pdf',buffer=b'%PDF-1.7')
        p.set_input_files('#file',good)
        assert p.locator('#files .tile').count()==1
        if code=='U02':p.evaluate("document.querySelector('#art img').decode()")
        p.set_input_files('#file',dict(name='test.bin',mimeType='application/octet-stream',buffer=b'test'))
        assert '不符合' in p.inner_text('output')
        p.click('#files button')
        assert not p.locator('#files .tile').count()
    elif code[0]=='X':
        if code=='X01':p.click('#close')
        else:p.click('#secondary')
        if code=='X04':assert '已读' in p.inner_text('#notice')
        else:assert p.is_hidden('#notice')
        p.click('#go')
        assert p.is_visible('#notice')
    elif code[0]=='E':
        title=p.inner_text('h1')
        p.click('#go')
        assert p.inner_text('h1')!=title
        p.click('#go')
        assert p.inner_text('h1')==title
    elif code[0]=='G':
        p.click('#go')
        assert '已取消' in p.inner_text('output')
        p.click('#go')
        assert p.get_attribute('#region','aria-busy')=='true'
    elif code[0]=='O':
        before=p.inner_text('main')
        p.click('#go')
        assert p.inner_text('main')!=before
    elif code[0]=='Q':
        before=p.inner_html('#plot')
        p.select_option('#year','2025')
        assert p.inner_html('#plot')!=before and '2025' in p.inner_text('output')
        p.click('summary')
        assert p.is_visible('table')
        assert sum(map(int,p.locator('tr td:first-of-type').all_text_contents()))==int(p.inner_text('output').split('合计 ')[1].split(' ')[0])
    elif code[0]=='Z':
        before=p.inner_text('main')
        if code in ['Z01','Z02']:p.click('#go')
        else:p.locator('summary').first.click()
        assert before!=p.inner_text('main')
    else:raise ValueError('Missing test for '+code)

with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(offline=True,locale='zh-CN')
    if len(sys.argv)==1:
        logo=root.parent/'assets/lgl.svg'
        page.set_viewport_size(dict(width=400,height=400))
        page.goto(logo.as_uri())
        page.screenshot(path=str(logo.with_suffix('.png')),omit_background=True)
    errors=[]
    page.set_default_timeout(2000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    for g in groups:
        manifest=root/g['variants']
        if len(sys.argv)>1 and g['key'] not in sys.argv: continue
        for v in json.loads(manifest.read_text()):
            for width,height,key in [(720,462,'preview'),(390,660,'mobilePreview'),(320,568,None)]:
                page.set_viewport_size(dict(width=width,height=height))
                page.mouse.move(width-1,height-1)
                page.goto((manifest.parent/v['source']).as_uri())
                page.evaluate('document.fonts.ready')
                assert not errors,errors
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(v['id'],width)
                if key:
                    page.screenshot(path=str(manifest.parent/v[key]),animations='disabled')
                exercise(page,v['code'],width<560)
                assert not errors,errors
            print(v['code'], 'OK',flush=True)
        # The sheet contains real PNGs from the standalone examples, at a common scale.
        page.goto((root/'CATALOG.md').as_uri())  # Static file origin without gallery event listeners.
        page.set_viewport_size(dict(width=1160,height=700))
        page.set_content("""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>
        *{box-sizing:border-box}body{margin:0;background:#f7f8fe;font:16px/1.45 -apple-system,"PingFang SC",sans-serif;color:#151b36}
        main{padding:28px}header,footer{display:flex;align-items:center;gap:12px}
        header{margin-bottom:22px;justify-content:space-between}b{font-size:28px}
        header img{width:38px;height:38px}header span{margin-left:auto}
        header span,code{font:15px ui-monospace,monospace;color:#5d6581}
        section{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        article{border:1px solid #dfe3f2;background:white;border-radius:16px;overflow:hidden}
        img{display:block;width:100%;height:auto}footer{padding:14px 16px;font-size:20px;font-weight:600}
        strong{color:#4f42df;background:#e9e8ff;border-radius:7px;font-size:16px;padding:3px 8px}
        code{margin-left:auto;font-size:14px}</style>
        <main><header><img src="../assets/lgl.svg" alt="LGL"><b></b><span>FRONTEND DESIGN SPEC　/　UI LIBRARY</span></header><section></section></main></html>""")
        page.evaluate("""([label,items])=>{
            document.querySelector('b').textContent=label+' · '+items.length+' 款';
            for(const v of items){
                const card=document.createElement('article');
                const img=document.createElement('img');img.src=v.url;
                const footer=document.createElement('footer');
                const code=document.createElement('code');code.textContent=v.id;
                const badge=document.createElement('strong');badge.textContent=v.code;
                footer.append(badge,v.name,code);card.append(img,footer);
                document.querySelector('section').append(card);
            }
            return Promise.all([...document.images].map(x=>x.decode()));
        }""",[g['name'],[dict(v,url=(manifest.parent/v['preview']).as_uri()) for v in json.loads(manifest.read_text())]])
        page.locator('main').screenshot(path=str(root/g['comparison']))
    browser.close()
