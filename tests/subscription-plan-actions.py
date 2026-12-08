"""Focused browser regression: python3 tests/subscription-plan-actions.py.
Uses the actual shared view with fixed pricing and a recorded payment callback;
no real payment or authenticated session is created.
"""
import asyncio
import json
import re
from pathlib import Path
from playwright.async_api import async_playwright

BASE = 'http://localhost:8080'
PRICES = {'starter': 9900, 'business': 24900, 'pro': 49900}

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1122, 'height': 462})
        source = await (await context.request.get(BASE + '/src/components/subscription/SubscriptionPlansView.tsx')).text()
        react = re.search(r'from\s*["\']([^"\']*/react(?:__oj_named\.mjs|\.js)[^"\']*)', source).group(1)
        main_source = await (await context.request.get(BASE + '/src/main.tsx')).text()
        dom = re.search(r'from\s*["\']([^"\']*/react-dom_client(?:__oj_named\.mjs|\.js)[^"\']*)', main_source).group(1)
        index = await (await context.request.get(BASE)).text()
        startup = '\n'.join(re.findall(r'<script type="module" src="/[^\"]+"></script>', index))
        html = f'''<html><head>{startup}</head><body><div id="root"></div><script type="module">
        import * as React from {json.dumps(react)};
        import {{createRoot}} from {json.dumps(dom)};
        import {{SubscriptionPlansView}} from '/src/components/subscription/SubscriptionPlansView.tsx';
        import '/src/index.css';
        const root = createRoot(document.getElementById('root'));
        window.calls = [];
        window.renderPlans = (loadingPlan = null) => root.render(React.createElement(SubscriptionPlansView, {{
          loadingPlan, ctaLabel: 'Réactiver',
          onSubscribe: (plan, amount) => window.calls.push({{plan, amount}})
        }}));
        window.renderPlans();
        </script></body></html>'''
        await context.route('**/rest/v1/rpc/get_subscription_pricing', lambda route: route.fulfill(json=PRICES))
        await context.route('**/__subscription_actions_test', lambda route: route.fulfill(body=html, content_type='text/html'))
        page = await context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        await page.goto(BASE + '/__subscription_actions_test')
        for plan in ['starter', 'business', 'pro']:
            await page.get_by_role('button', name='Réactiver ' + plan.capitalize(), exact=True).first.click()
            assert await page.evaluate('window.calls.at(-1)') == {'plan': plan, 'amount': PRICES[plan]}, plan
        # The preserved bottom button follows the last directly chosen plan.
        await page.get_by_role('button', name='Réactiver Pro', exact=True).last.click()
        assert await page.evaluate('window.calls.at(-1)') == {'plan': 'pro', 'amount': 49900}
        assert await page.evaluate('window.calls.length') == 4
        await page.get_by_role('button', name='Réactiver Pro', exact=True).last.scroll_into_view_if_needed()
        await page.screenshot(path='/tmp/browser/subscription-actions/desktop.png')
        # All actions are blocked while payment is being initialized.
        await page.evaluate("window.renderPlans('starter')")
        await page.wait_for_function("Array.from(document.querySelectorAll('button')).every(b => b.disabled)")
        await page.evaluate("document.querySelectorAll('button').forEach(b => b.click())")
        assert await page.evaluate('window.calls.length') == 4
        await page.evaluate('window.renderPlans()')
        await page.set_viewport_size({'width': 390, 'height': 844})
        for plan in ['starter', 'business', 'pro']:
            await page.get_by_role('button', name=re.compile('^' + plan.capitalize())).click()
            await page.get_by_role('button', name='Réactiver ' + plan.capitalize(), exact=True).first.click()
            assert await page.evaluate('window.calls.at(-1)') == {'plan': plan, 'amount': PRICES[plan]}, plan
        await page.get_by_role('button', name='Réactiver Pro', exact=True).last.click()
        assert await page.evaluate('window.calls.length') == 8
        assert await page.evaluate('window.calls.at(-1)') == {'plan': 'pro', 'amount': 49900}
        assert await page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
        await page.screenshot(path='/tmp/browser/subscription-actions/mobile.png')
        assert not errors, errors
        print('PASS: each plan confirms its own price directly; bottom action preserved; loading blocks repeat actions; mobile flow works.')
        await browser.close()

asyncio.run(main())
