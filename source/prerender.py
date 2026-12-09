import asyncio,re
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await (await b.new_context(viewport={'width':1440,'height':900})).new_page()
        await pg.add_init_script("window.__PRERENDER=1")
        await pg.goto('http://localhost:8766/index.html'); await pg.wait_for_timeout(1500)
        html=await pg.evaluate("document.getElementById('main').innerHTML")
        await b.close()
    f='dist-web/index.html'; t=open(f).read()
    t=t.replace('<main id="main" tabindex="-1"></main>','<main id="main" tabindex="-1" data-pre="home">'+html+'</main>')
    open(f,'w').write(t); print('prerendered',len(html))
asyncio.run(main())
