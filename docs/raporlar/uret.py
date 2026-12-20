# Faz raporlarını ve faz bitirme raporlarını Markdown'dan HTML'e çevirir.
# Çalıştırma: python docs/raporlar/uret.py  (markdown paketi gerekir)
import json, pathlib, markdown, html
D = pathlib.Path(__file__).parent
E = json.loads((D / 'ekip.json').read_text(encoding='utf-8'))
F = E['faz']
CSS = """body{margin:0;background:#0b0f15;color:#e8ecf2;font:16px/1.6 Inter,'Segoe UI',system-ui,sans-serif}
main{max-width:920px;margin:0 auto;padding:32px 22px 80px}a{color:#7fb6ff}h1{font-size:30px;margin:.2em 0}h2{color:#e2a93b;margin-top:1.6em;font-size:21px}
.meta{color:#8b97a8;font-size:14px}table{border-collapse:collapse;width:100%;margin:12px 0;font-size:14.5px}th,td{border:1px solid #263142;padding:6px 9px;text-align:left;vertical-align:top}
th{background:#161d28}code{background:#161d28;padding:1px 5px;border-radius:4px}img{max-width:100%;border-radius:10px;border:1px solid #263142}
nav.top{display:flex;gap:12px;flex-wrap:wrap;font-size:14px;margin-bottom:18px}.ok{color:#4cc47c}.wait{color:#e2a93b}.no{color:#e05b52}blockquote{border-left:3px solid #e2a93b;margin:12px 0;padding:4px 14px;background:#121822}"""

def page(name, title, body_md, sub):
    nav = '<nav class="top"><a href="../../index.html">Oyun</a><a href="../../sunum/index.html">Takım sunumu</a><a href="faz-raporlari.html">Faz raporları</a><a href="../veri-belgesi.html">Veriler</a><a href="../karar-gunlugu.html">Karar günlüğü</a></nav>'
    h = markdown.markdown(body_md, extensions=['tables', 'fenced_code'])
    (D / f'{name}.html').write_text(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)} · Marius Hills Ay Üssü</title><style>{CSS}</style></head><body><main>{nav}<p class="meta">Marius Hills Ay Üssü · EarthBase Milli Ay Üssü App Tasarımı Hackathonu · Takım 11 (Yükseliş Koleji)</p><h1>{html.escape(title)}</h1><p class="meta">{sub}</p>{h}</main></body></html>', encoding='utf-8')
    (D / f'{name}.md').write_text(f'# {title}\n\n{sub}\n\n{body_md}', encoding='utf-8')

for n, t, s, b in json.loads((D / 'icerik.json').read_text(encoding='utf-8')):
    rep=lambda x: x.replace('{F0}', F['0']).replace('{F1}', F['1']).replace('{F2}', F['2']).replace('{F3}', F['3']).replace('{F4}', F['4']).replace('{F5}', F['5']).replace('{F6}', F['6']).replace('{F7}', F['7'])
    page(n, t, rep(s), rep(b)) if True else page(n, t, s.replace('{F0}', F['0']).replace('{F1}', F['1']).replace('{F2}', F['2']).replace('{F3}', F['3']).replace('{F4}', F['4']).replace('{F5}', F['5']).replace('{F6}', F['6']).replace('{F7}', F['7']), b)
# Kök docs/*.md → html (veri belgesi, karar günlüğü, faz 2 kartları)
for md in ['veri-belgesi', 'karar-gunlugu', 'faz2-karar-kartlari', 'sunum-taslagi']:
    p = D.parent / f'{md}.md'
    if p.exists():
        h = markdown.markdown(p.read_text(encoding='utf-8'), extensions=['tables'])
        (D.parent / f'{md}.html').write_text(f'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{md} · Marius Hills Ay Üssü</title><style>{CSS}</style></head><body><main><nav class="top"><a href="../index.html">Oyun</a><a href="raporlar/faz-raporlari.html">Faz raporları</a></nav>{h}</main></body></html>', encoding='utf-8')
print('ok')
