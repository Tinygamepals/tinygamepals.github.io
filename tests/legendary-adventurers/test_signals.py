import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class SignalsUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def test_ray_tests_actual_path_and_retains_rotation(self):
        p=self.page;self.open_scene(9,'friend');p.emulate_media(reduced_motion='reduce')
        p.get_by_role('button',name='Test beam',exact=True).tap();expect(p.locator('#feedback')).to_contain_text('left the board');expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-mirror="0"]').tap();mobile.refresh_puzzle(p);expect(p.locator('[data-mirror="0"]')).to_have_attribute('aria-label','Reflector 1: rising diagonal');p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-mirror="0"]')).to_have_attribute('aria-label','Reflector 1: falling diagonal')
        for i in [0,1]:p.locator('[data-mirror="'+str(i)+'"]').tap()
        p.get_by_role('button',name='Test beam',exact=True).tap();expect(p.locator('#next')).to_be_visible();expect(p.locator('.relay-receiver')).to_have_class('relay-cell relay-receiver is-lit')
    def test_step_previews_preserve_predictions_and_never_award_credit(self):
        p=self.page
        for ident,scene,answer in [(9,'launch','13'),(18,'signal','22'),(46,'homework-bells','14')]:
            self.open_scene(ident,scene);expect(p.locator('.pulse-clock')).to_have_text('Beat 0')
            for n in range(1,7):p.get_by_role('button',name='Next beat',exact=True).tap();expect(p.locator('.pulse-clock')).to_have_text('Beat '+str(n))
            expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#signalPrediction')).to_have_value('')
            p.locator('#signalPrediction').fill('2');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('#signalPrediction')).to_have_value('2');expect(p.locator('.pulse-clock')).to_have_text('Beat 6')
            p.locator('#signalPrediction').fill(answer);p.get_by_role('button',name='Reset preview',exact=True).tap();expect(p.locator('.pulse-clock')).to_have_text('Beat 0');expect(p.locator('#signalPrediction')).to_have_value(answer)
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_timetable_whole_choice_check_and_readability(self):
        p=self.page
        self.open_scene(16,'welcome');p.locator('[data-timetable-choice="Turtle"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('[data-timetable-choice="Turtle"]')).to_have_attribute('aria-pressed','true');p.locator('[data-timetable-choice="Dolphin"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.open_scene(33,'airship-docking-schedule');p.locator('[data-timetable-leg="0"][data-timetable-choice="B"]').tap();p.locator('[data-timetable-leg="1"][data-timetable-choice="D"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#feedback')).not_to_contain_text('between trains');mobile.refresh_puzzle(p);expect(p.locator('[data-timetable-leg="0"][data-timetable-choice="B"]')).to_have_attribute('aria-pressed','true');p.locator('[data-timetable-leg="1"][data-timetable-choice="E"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
