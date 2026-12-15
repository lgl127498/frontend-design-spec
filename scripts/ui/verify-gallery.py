"""Offline manual release check. Run from the source checkout with Python Playwright."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
base=Path(__file__).resolve().parents[2]
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base/'skills/frontend-design-spec'
families={g['key']:len(json.loads((root/'ui-library'/g['variants']).read_text())) for g in json.loads((root/'ui-library/index.json').read_text())['groups']}
total=sum(families.values())
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(offline=True,locale='zh-CN')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(2600)
    page.goto((root/'ui-library/library.html').as_uri())
    page.evaluate('Object.defineProperty(navigator,"clipboard",{value:undefined})')
    for w in (1440,1024,768,390,320):
        page.set_viewport_size(dict(width=w,height=930))
        page.click('#installSkill')
        for client,agent,folder,trigger in [('useClaude','claude-code','.claude','/'),('useCodex','codex','.agents','$')]:
            page.click('#'+client)
            assert page.locator('#setup').evaluate('el=>el.scrollWidth<=el.clientWidth')
            page.click('#copySetup')
            assert folder+'/skills/frontend-design-spec/' in page.input_value('#manualSetup')
            page.click('#copyCommand')
            assert '-a '+agent+' -p --copy -y --no-telemetry' in page.input_value('#manualSetup')
            page.click('#copyExample')
            assert page.input_value('#manualSetup').startswith(trigger+'frontend-design-spec ')
        page.keyboard.press('Escape')
        assert not page.is_visible('#setup')
        def select(key):
            if w<=940:page.select_option('#familyMenu',key)
            else:page.click('[data-family='+key+']')
        select('sidebar')
        page.click('#desktop')
        if w in (1440,390):
            page.screenshot(path='/tmp/gallery'+str(w)+'.png')
        for family,n in dict(all=total,**families).items():
            select(family)
            assert page.locator('article').count()==n
            for id in ['desktop','mobile']:
                page.click('#'+id)
                page.evaluate("Promise.all([...document.images].map(x=>{x.loading='eager';return x.decode()}))")
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,family,id)
        page.fill('#query','导航菜单有哪些样式？')
        assert page.locator('article').count()==16
        assert '侧边栏' in page.inner_text('#summary')
        assert page.is_hidden('#comparison')
        page.click('#desktop')
        assert page.is_hidden('#comparison')
        select('sidebar')
        assert page.is_visible('#comparison')
        assert page.get_attribute('#comparison','href').endswith('sidebar/compare.png')
        for term,n in [('有哪些组件？',total),('顶部导航菜单有哪些样式？',4),('手机底部导航',4),('日期选择器',4),('输入框',4),('图表',4),('侧边栏',8),('左边菜单太占地方',2),('S2',1),('不存在的样式',0),('NAV-SIDEBAR-005',1),('深色侧边栏',1)]:
            page.fill('#query',term)
            assert page.locator('article').count()==n,(term,n)
        page.click('.single')
        assert 'NAV-SIDEBAR-008' in page.input_value('#prompt')
        page.keyboard.press('Escape')
        for term in ('S1','S2','D03','F02'):
            page.fill('#query',term)
            page.click('.pick')
        page.click('#basket')
        page.click('#full')
        page.fill('#brief','订单管理')
        plain=page.input_value('#prompt')
        assert plain.startswith('请根据以下要求') and '订单管理' in plain and 'frontend-design-spec' not in plain
        assert '560px' in plain and '64px' in plain
        page.select_option('#promptFormat','dollar')
        result=page.input_value('#prompt')
        assert result.startswith('$frontend-design-spec full 订单管理')
        assert all(x in result for x in ('NAV-SIDEBAR-002','DATA-TABLE-003','FORM-FILTER-002'))
        assert 'NAV-SIDEBAR-001' not in result
        page.select_option('#promptFormat','plain')
        assert page.input_value('#prompt')==plain
        page.click('#edit')
        page.click('#copy')
        assert page.evaluate('promptArea=>promptArea.selectionEnd===promptArea.value.length',page.query_selector('#prompt'))
        page.click('#clear')
        assert page.inner_text('#count')=='0'
        print('verified',w)
    assert not errors,errors
    for w in (1280,390,320):
        page.set_viewport_size(dict(width=w,height=820))
        page.goto((root/'ui-library/workspace.html').as_uri())
        page.screenshot(path='/tmp/workspace'+str(w)+'.png')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert page.inner_text('#total')=='5'
        assert page.inner_text('#amount')=='¥13,680'
        page.select_option('select','已完成')
        assert page.inner_text('#total')=='5'
        page.click('.primary')
        assert page.inner_text('#total')=='2'
        page.check('#all')
        page.click('[aria-sort] button')
        assert page.inner_text('#picked')=='已选 2 / 2'
        page.fill('input[type=search]','没有匹配')
        page.click('.primary')
        assert page.is_visible('#empty') and page.is_disabled('#all')
        page.click('form [type=button]')
        assert page.inner_text('#picked')=='已选 0 / 5'
        if w<560: page.click('#open')
        else: page.click('#expand')
        page.click('[data-go=records]')
        assert page.evaluate("document.activeElement.id=='records'")
        print('verified workspace',w)
    assert not errors,errors
    browser.close()

