import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False, slow_mo=300)
        context = await browser.new_context(viewport={"width": 1280, "height": 800})
        page = await context.new_page()
        await page.goto("https://open.taobao.com/")
        print("浏览器已打开，请登录淘宝开放平台。登录完成后回到这里按 Enter 继续...")
        input()
        
        # 提取 App Key 和 App Secret
        print("正在跳转到我的应用页面...")
        await page.goto("https://open.taobao.com/develop/index")
        await page.wait_for_timeout(3000)
        
        # 截图看看页面
        await page.screenshot(path="d:/微信小程序/scripts/taobao_apps.png")
        print("已截图保存到 scripts/taobao_apps.png")
        
        content = await page.content()
        with open("d:/微信小程序/scripts/taobao_page.html", "w", encoding="utf-8") as f:
            f.write(content)
        print("页面源码已保存到 scripts/taobao_page.html")
        
        input("按 Enter 关闭浏览器...")
        await browser.close()

asyncio.run(main())
