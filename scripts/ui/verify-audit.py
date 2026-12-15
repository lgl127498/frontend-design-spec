"""Run all built-in flows in isolated mobile and desktop previews."""
from pathlib import Path
from playwright.sync_api import sync_playwright
studio=(Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library/pages.html').as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    p=browser.new_page(offline=True,viewport={'width':390,'height':844})
    p.set_default_timeout(9000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    for route in ['ids=PG0'+str(i) for i in range(1,5)]+['scene='+i for i in 'court rates books shoes booking records work brand read'.split()]:
        p.goto(studio+'?'+route)
        p.click('#audit summary')
        p.click('#runAudit')
        p.wait_for_function('!document.querySelector("#runAudit").disabled')
        result=p.inner_text('#auditReport')
        print(route,result.replace('\n',' '),flush=True)
        assert '17/17' in result,result
        assert '通过' in p.inner_text('#auditState') and '暂无' not in result and len(p.frames)==2,(route,errors)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.fill('#brief','手机预约羽毛球场，先选场地再选两个连续时段，显示总价')
    p.click('#recommend')
    p.wait_for_function("document.querySelector('#auditState').textContent.includes('通过')")
    assert '连续两段' in p.inner_text('#auditReport') and '显示总价' in p.inner_text('#auditReport')
    assert p.frame_locator('#preview').locator('#book').is_disabled()
    p.click('#localEditor summary')
    p.select_option('#local-heading','mark')
    assert '重新检查' in p.inner_text('#auditState')
    p.fill('#brief','手机预约瑜伽课，满员时可以候补')
    p.click('#recommend')
    p.wait_for_function("!document.querySelector('#runAudit').disabled")
    assert '需人工核对' in p.inner_text('#auditReport') and '候补' in p.inner_text('#auditReport')
    p.evaluate("""() => {
        const html=PageTemplates.html(PageKit.resolve());
        return StudioAudit(html.replace('</head>','<style>body{min-width:620px}#month{display:none}button{height:20px;min-height:0}</style></head>'),'PG01',{}).then(rows=>{
          if(rows[0].passed!==2||rows[1].passed!==3||!rows[0].issues.includes('页面横向溢出')||rows[1].issues.includes('页面横向溢出')
             ||!rows[0].issues.includes('按钮高度不足 44px')||rows.some(row=>row.tested.length||!row.issues.some(msg=>msg.includes('流程中断'))))
             throw Error(JSON.stringify(rows));
        });
    }""")
    assert not errors,errors
    browser.close()
