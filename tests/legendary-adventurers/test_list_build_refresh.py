import json
import unittest
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class ListBuildRefreshUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls): mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls): mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self): mobile.BonusMobileTests.setUp(self)
    def tearDown(self): mobile.BonusMobileTests.tearDown(self)

    def test_silent_refresh_preserves_progress_and_avoids_loops(self):
        p = self.page
        old, new = "1111111111111111", "2222222222222222"
        builds, checks = [], []
        def serve(route):
            request = route.request
            parsed = urlsplit(request.url)
            if parsed.path.endswith("/version.json"):
                checks.append(request.url)
                route.fulfill(json={"version": new})
            elif request.is_navigation_request() and parsed.path.endswith("/legendary-adventurers/"):
                version = new if parse_qs(parsed.query).get("build") == [new] else old
                builds.append(version)
                response = route.fetch()
                route.fulfill(response=response, body=response.text().replace('name="adventure-build" content=""', f'name="adventure-build" content="{version}"'))
            else:
                route.continue_()
        p.route("**/legendary-adventurers/**", serve)
        p.goto(self.base+"#home")
        p.evaluate("""()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===1),a=AdventureStore.getAdventure(s,c);a.completedScenes=[c.scenes[0].id];AdventureProgress.replace(s)}""")
        before=p.evaluate("AdventureProgress.snapshot()")
        self.assertEqual(checks, [])
        p.get_by_role("button",name="Choose a different adventure").click()
        p.wait_for_url(lambda url: parse_qs(urlsplit(url).query).get("build") == [new] and urlsplit(url).fragment == "map")
        expect(p.locator("#chooseScreen")).to_be_visible()
        expect(p.locator('meta[name="adventure-build"]')).to_have_attribute("content",new)
        self.assertEqual(p.evaluate("AdventureProgress.snapshot()"),before)
        p.wait_for_function("()=>!document.querySelector('#chooseScreen').hidden")
        self.assertEqual(builds,[old,new])
        self.assertTrue(checks and all("_=" in url for url in checks))

    def test_delayed_version_response_never_interrupts_gameplay(self):
        p=self.page
        p.add_init_script("""(()=>{const native=window.fetch;window.fetch=(url,opts)=>{if(String(url).includes('version.json'))return new Promise(resolve=>{window.finishVersion=()=>resolve(new Response(JSON.stringify({version:'2222222222222222'}),{status:200}));});return native(url,opts);};document.addEventListener('DOMContentLoaded',()=>{});})()""")
        def entry(route):
            response=route.fetch()
            route.fulfill(response=response,body=response.text().replace('name="adventure-build" content=""','name="adventure-build" content="1111111111111111"'))
        p.route("**/legendary-adventurers/",entry)
        p.goto(self.base+"#home")
        p.get_by_role("button",name="Choose a different adventure").click()
        p.wait_for_function("()=>typeof window.finishVersion==='function'")
        p.locator('[data-adventure-id="1"]').click()
        p.evaluate("window.finishVersion()")
        expect(p.locator("#playScreen")).to_be_visible()
        self.assertEqual(p.evaluate("location.hash"),"#adventure-1")
        self.assertNotIn("build=",p.url)
