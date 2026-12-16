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

    def test_moth_garden_and_homework_traffic_use_colored_pills_and_identity_only_nodes(self):
        p=self.page
        cases=[
            (10,'bridge',['☀','☾','♧','★'],'moon','Flower A: moon. Paint with moon','sun','Flower A: sun. Paint with sun'),
            (46,'homework-investigation',['●','▲','◆','★'],'gold','Lane A: gold. Paint with gold','red','Lane A: red. Paint with red'),
        ]
        for adv_id,scene_id,symbols,pick_first,label_first,pick_second,label_second in cases:
            self.open_scene(adv_id,scene_id)
            pills=p.locator('.graph-color-pill')
            expect(pills).to_have_count(4)
            for pill,symbol in zip(pills.all(),symbols):
                expect(pill).to_have_text(symbol)
            first_btn=p.locator(f'[data-action="tool-{pick_first}"]')
            second_btn=p.locator(f'[data-action="tool-{pick_second}"]')
            fill_color=first_btn.evaluate('e=>getComputedStyle(e).backgroundColor')
            first_btn.tap()
            expect(first_btn).to_have_attribute('aria-pressed','true')
            self.assertEqual(first_btn.evaluate('e=>getComputedStyle(e).backgroundColor'),fill_color)
            node=p.locator('[data-action="node-0"]')
            node.tap()
            expect(node).to_have_attribute('aria-label',label_first)
            expect(node.locator('text')).to_have_count(1)
            expect(node.locator('text')).to_have_text('A')
            self.assertEqual(node.locator('circle').last.evaluate('e=>getComputedStyle(e).fill'),fill_color)
            second_btn.tap()
            node.tap()
            expect(node.locator('text')).to_have_text('A')
            expect(node).to_have_attribute('aria-label',label_second)

