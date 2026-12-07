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
        p.locator('[data-mirror="0"]').tap();p.reload();expect(p.locator('[data-mirror="0"]')).to_have_attribute('aria-label','Reflector 1: rising diagonal');p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-mirror="0"]')).to_have_attribute('aria-label','Reflector 1: falling diagonal')
        for i in [0,1]:p.locator('[data-mirror="'+str(i)+'"]').tap()
        p.get_by_role('button',name='Test beam',exact=True).tap();expect(p.locator('#next')).to_be_visible();expect(p.locator('.relay-receiver')).to_have_class('relay-cell relay-receiver is-lit')
    def test_predictions_persist_and_only_complete_after_preview(self):
        p=self.page
        for ident,scene,answer in [(9,'launch','13'),(18,'signal','22')]:
            self.open_scene(ident,scene);p.emulate_media(reduced_motion='reduce');run=p.get_by_role('button',name='Run the signals',exact=True);expect(run).to_be_disabled();p.locator('#signalPrediction').fill('2');run.tap();expect(p.locator('#feedback')).to_contain_text('not the first');expect(p.locator('#signalPrediction')).to_have_value('2');p.reload();expect(p.locator('#signalPrediction')).to_have_value('2');p.locator('#signalPrediction').fill(answer);run.tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.open_scene(9,'launch');p.emulate_media(reduced_motion='no-preference');p.locator('#signalPrediction').fill('13');p.get_by_role('button',name='Run the signals',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('#signalPrediction')).to_have_value('');p.wait_for_timeout(600);expect(p.locator('.pulse-clock')).to_contain_text('Predict');expect(p.locator('#next')).not_to_be_visible()
    def test_timetable_whole_choice_check_and_readability(self):
        p=self.page
        for ident,correct,wrong in [(11,'B','A'),(16,'Dolphin','Turtle')]:
            self.open_scene(ident,'welcome');p.locator('[data-timetable-choice="'+wrong+'"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('[data-timetable-choice="'+wrong+'"]')).to_have_attribute('aria-pressed','true');p.locator('[data-timetable-choice="'+correct+'"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
