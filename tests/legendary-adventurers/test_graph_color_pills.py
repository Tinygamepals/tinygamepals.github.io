import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class GraphColorPills(unittest.TestCase):
    @classmethod
    def setUpClass(cls): mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls): mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self): mobile.BonusMobileTests.setUp(self)
    def tearDown(self): mobile.BonusMobileTests.tearDown(self)
    # Reuse the complete scene-navigation helper chain.
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    open_scene=mobile.BonusMobileTests.open_scene

    def test_landing_signal_pills_keep_color_and_nodes_show_only_identity(self):
        p=self.page
        self.open_scene(33,'tower-network')
        pills=p.locator('.graph-color-pill')
        expect(pills).to_have_count(4)
        for pill,symbol in zip(pills.all(),['☀','☾','♧','★']):
            expect(pill).to_have_text(symbol)
        sun=p.locator('[data-action="tool-sun"]')
        moon=p.locator('[data-action="tool-moon"]')
        before=moon.evaluate('e=>getComputedStyle(e).backgroundColor')
        moon.tap()
        expect(moon).to_have_attribute('aria-pressed','true')
        self.assertEqual(moon.evaluate('e=>getComputedStyle(e).backgroundColor'),before)
        node=p.locator('[data-action="node-0"]')
        node.tap()
        expect(node).to_have_attribute('aria-label','Lane A: moon. Paint with moon')
        expect(node.locator('text')).to_have_count(1)
        expect(node.locator('text')).to_have_text('A')
        self.assertEqual(node.locator('circle').evaluate('e=>getComputedStyle(e).fill'),before)
        sun.tap()
        node.tap()
        expect(node.locator('text')).to_have_text('A')
        expect(node).to_have_attribute('aria-label','Lane A: sun. Paint with sun')
