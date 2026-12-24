"""Render readable 2-column sheets from the same browser captures as the gallery."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]/'skills/frontend-design-spec/ui-library'
groups=json.loads((root/'index.json').read_text())['groups']
template="""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>
*{box-sizing:border-box}
body{margin:0;color:#151b36;background:#f2f4ff;font:28px/1.35 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
main{padding:22px}header,footer{display:flex;align-items:center;gap:14px}
header{margin:0 0 20px;font-weight:700;font-size:36px}header img{width:46px}
small{margin-left:auto;font-size:27px;color:#586186;font-weight:500}
section{display:grid;grid-template-columns:1fr 1fr;gap:16px}
article{background:white;border:1px solid #d9def0;border-radius:18px;overflow:hidden}
article img{display:block;width:100%;height:auto}
footer{padding:15px;gap:10px;font-weight:600;font-size:32px;border-top:1px solid #e2e6f6}
aside{padding:24px 16px;align-self:center;font-size:27px;line-height:1.5;color:#404963}
aside b{display:block;color:#5448f5;letter-spacing:1px;margin-bottom:20px;font-size:28px}
aside div{margin-top:16px}aside em{font-style:normal;color:#4f42df;font-weight:700;margin-right:10px}
strong{color:#4f42df;background:#eae9ff;border-radius:9px;padding:3px 10px;font-size:30px}
</style><main><header><img src="../assets/lgl.svg" alt="LGL"><span></span><small></small></header><section></section></main></html>"""

with sync_playwright() as pw:
    browser=pw.chromium.launch()
    p=browser.new_page(offline=True,locale='zh-CN',viewport={'width':900,'height':800})
    index={}
    for g in groups:
        file=root/g['variants']
        rows=json.loads(file.read_text())
        index[g['key']]={}
        for device,key in [('desktop','preview'),('mobile','mobilePreview')]:
            unique={}
            for row in rows:
                path=file.parent/row[key]
                group=unique.setdefault(path.read_bytes(),dict(url=path.as_uri(),name=row['name'],codes=[]))
                group['codes'].append(row['code'])
            cards=list(unique.values())
            sheets=[]
            count=len(cards)
            # Balance the last two pages so a fifth card never occupies a sheet by itself.
            split=(count+1)//2 if count>4 else count
            for n,start in enumerate(range(0,count,split),1):
                entries=cards[start:start+split]
                p.goto((root/'CATALOG.md').as_uri())  # Static file origin without gallery event listeners.
                p.set_content(template)
                title=g['name']+' · '+('手机' if device=='mobile' else '桌面')
                info=str(len(rows))+' 款'+('　·　'+str(n)+' / 2' if count>4 else '')
                for card in entries:
                    card['caption']=next(v['tradeoff'] for v in rows if v['code']==card['codes'][0]) if len(card['codes'])==1 else '当前画面相同，桌面布局各有差异'
                p.evaluate("""([title,info,cards])=>{
                  document.querySelector('span').textContent=title;
                  document.querySelector('small').textContent=info;
                  for(const c of cards){
                    const a=document.createElement('article'), img=new Image(), foot=document.createElement('footer'), id=document.createElement('strong');
                    img.src=c.url;id.textContent=c.codes.join(' / ');
                    foot.append(id,c.codes.length===1?c.name:'');
                    a.append(img,foot);document.querySelector('section').append(a);
                  }
                  if(cards.length%2){
                    const aside=document.createElement('aside'),title=document.createElement('b');
                    title.textContent='选型提示';aside.append(title);
                    for(const c of cards){
                      const row=document.createElement('div'),id=document.createElement('em');
                      id.textContent=c.codes.join(' / ');row.append(id,c.caption);aside.append(row);
                    }
                    document.querySelector('section').append(aside);
                  }
                  return Promise.all([...document.images].map(x=>x.decode()));
                }""",[title,info,entries])
                assert p.evaluate("Array.from(document.querySelectorAll('footer')).every(f=>f.scrollWidth<=f.clientWidth)")
                out=file.parent/f'chat-{device}-{n}.png'
                p.locator('main').screenshot(path=str(out))
                sheets.append(dict(image=out.relative_to(root).as_posix(),cards=[v['codes'] for v in entries]))
            index[g['key']][device]=sheets
    (root/'sheets.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n')
    browser.close()
    print('Chat sheets ready for',len(index),'families')
