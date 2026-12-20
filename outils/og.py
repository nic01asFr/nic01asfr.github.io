#!/usr/bin/env python3
"""Image de partage (1200 x 630) d'une vitrine, d'après sa fiche site/vitrine.json.
Usage : python3 outils/og.py <dossier site> [<dossier site>...]  (demande playwright et Chrome)."""
import asyncio, json, os, sys, html, pathlib
from playwright.async_api import async_playwright
DS = pathlib.Path(__file__).resolve().parent.parent / 'ds'
HOTES = {'n8n': '#FA94AD', 'blender': '#E87D0D', 'onyxia': '#3758FB', 'grist': '#16B378', 'qgis': '#589632'}
def carte(v):
    coul = HOTES.get(v.get('hote') or '', '#3E5DE7'); coin = HOTES.get(v.get('hote') or '', '#C83F49')
    e = html.escape
    return f'''<!doctype html><html data-pack="maison" data-mode="clair"><head><meta charset="utf-8"><link rel="stylesheet" href="{DS.as_uri()}/maison.css">
<style>body{{margin:0;width:1200px;height:630px;box-sizing:border-box;background:var(--kit-fond);color:var(--kit-texte);font-family:var(--ff-texte);
display:flex;flex-direction:column;justify-content:space-between;padding:64px 80px;border-top:14px solid {coul}}}
.m{{display:flex;align-items:center;gap:16px;font-family:var(--ff-titre);font-weight:700;font-size:30px;color:var(--kit-texte-2)}}
.n{{font-family:var(--ff-titre);font-weight:800;font-size:76px;letter-spacing:-.02em;line-height:1;margin:0 0 22px}}
.h{{font-family:var(--ff-titre);font-size:40px;line-height:1.15;margin:0;max-width:24ch;color:var(--kit-texte-2)}}
.b{{display:flex;justify-content:space-between;font-size:24px;color:var(--kit-texte-2)}}.b b{{color:{coul};filter:brightness(.8)}}</style></head><body>
<div class="m"><svg viewBox="0 0 20 20" width="46" height="46"><rect x="1" y="1" width="8" height="8" rx="1.5" fill="{coin}"/><rect x="11" y="1" width="8" height="8" rx="1.5" fill="#3E5DE7"/><rect x="1" y="11" width="8" height="8" rx="1.5" fill="#3E5DE7"/><rect x="11" y="11" width="8" height="8" rx="1.5" fill="#3E5DE7" opacity=".55"/></svg>nic01asFr</div>
<div><p class="n">{e(v['nom'])}</p><p class="h">{e(v['fr']['h1'])}</p></div>
<div class="b"><span>{e(v['en']['h1'])}</span><span>nic01asfr.github.io{e(v['base'])}</span></div></body></html>'''
async def main(sites):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        for s in sites:
            v = json.load(open(os.path.join(s, 'vitrine.json')))
            f = os.path.join(s, '_og.html'); open(f, 'w').write(carte(v))
            await pg.goto(pathlib.Path(f).resolve().as_uri()); await pg.wait_for_timeout(500)
            await pg.screenshot(path=os.path.join(s, 'og.png')); os.remove(f); print('og.png :', s)
        await b.close()
asyncio.run(main(sys.argv[1:]))
