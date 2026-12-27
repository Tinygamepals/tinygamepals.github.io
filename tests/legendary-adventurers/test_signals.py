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
        for ident,scene,answer in [(9,'launch','13'),(18,'signal','8'),(46,'homework-bells','13')]:
            self.open_scene(ident,scene);expect(p.locator('.pulse-clock')).to_have_text('Beat 0 / 7')
            experiment=p.locator('.signal-experiment')
            expect(experiment.locator('h3')).to_have_text('Test the first 7 beats')
            self.assertTrue(p.locator('.signal-schedule').evaluate("e=>e.nextElementSibling.matches('.signal-experiment')"))
            self.assertTrue(experiment.evaluate("e=>e.nextElementSibling.matches('.answer-form')"))
            next_beat=p.get_by_role('button',name='Next beat',exact=True)
            for n in range(1,8):next_beat.tap();expect(p.locator('.pulse-clock')).to_have_text('Beat '+str(n)+' / 7')
            expect(next_beat).to_be_disabled()
            expect(p.locator('.pulse-timeline')).to_have_count(0)
            expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#signalPrediction')).to_have_value('')
            p.locator('#signalPrediction').fill('2');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('#signalPrediction')).to_have_value('2');expect(p.locator('.pulse-clock')).to_have_text('Beat 7 / 7')
            p.locator('#signalPrediction').fill(answer);p.get_by_role('button',name='Reset preview',exact=True).tap();expect(p.locator('.pulse-clock')).to_have_text('Beat 0 / 7');expect(p.locator('#signalPrediction')).to_have_value(answer)
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_timetable_whole_choice_check_and_readability(self):
        p=self.page
        self.open_scene(33,'airship-docking-schedule')
        expect(p.locator('#puzzlePrompt')).to_be_hidden()
        expect(p.locator('.evidence-question')).to_have_count(0)
        facts=p.locator('.reasoning-facts')
        expect(facts.locator('li')).to_have_text(['The passengers reach Station B at 9:00 AM.','The shuttle must leave from Platform 2.','The passengers must reach the terminal before 9:40 AM.'])
        self.assertEqual(facts.evaluate('e=>getComputedStyle(e).listStyleType'),'none')
        q=p.locator('#puzzleBody .puzzle-prompt')
        expect(q).to_have_text('Which shuttle should the passengers take?')
        self.assertEqual(q.evaluate('e=>getComputedStyle(e).borderTopWidth'),'0px')
        q_box=q.bounding_box();facts_box=facts.bounding_box();table_box=p.locator('.puzzle-table-scroll').bounding_box()
        self.assertGreater(q_box['y'],facts_box['y'])
        self.assertLess(q_box['y'],table_box['y'])
        p.locator('[data-timetable-choice="C"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('[data-timetable-choice="C"]')).to_have_attribute('aria-pressed','true');p.locator('[data-timetable-choice="A"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.open_scene(16,'welcome')
        q=p.locator('#puzzlePrompt')
        expect(q).to_be_visible()
        expect(q).to_contain_text('The second train must leave at least 5 minutes after the first train arrives.')
        expect(q).to_contain_text('Choose one train from each table.')
        expect(p.locator('.reasoning-facts')).to_have_count(0)
        expect(p.locator('.evidence-question')).to_have_count(0)
        expect(p.locator('.timetable-leg-title')).to_have_text(['Coral Station → Shell Station','Shell Station → Ocean Station'])
        self.assertLess(q.bounding_box()['y'],p.locator('.timetable-leg').first.bounding_box()['y'])
        p.locator('[data-timetable-leg="0"][data-timetable-choice="B"]').tap();p.locator('[data-timetable-leg="1"][data-timetable-choice="D"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('[data-timetable-leg="0"][data-timetable-choice="B"]')).to_have_attribute('aria-pressed','true');p.locator('[data-timetable-leg="1"][data-timetable-choice="E"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
