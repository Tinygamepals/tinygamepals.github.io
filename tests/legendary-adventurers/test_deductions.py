import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class DeductionUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def check(self):self.page.get_by_role('button',name='Check answer',exact=True).tap()
    def test_exact_position_and_both_placement_geometries(self):
        p=self.page;data=self.open_scene(18,'code');self.assertNotIn('wrong spot',p.locator('#puzzleControls').inner_text());self.assertEqual(len(data['clues']),3);code=data['answer'];p.locator('#answer').fill(code[1:]+code[:1]);self.check();expect(p.locator('#next')).not_to_be_visible();p.locator('#answer').fill(code);self.check();expect(p.locator('#next')).to_be_visible()
        for ident,scene,order in [(38,'dragon-bedrooms',['pipkin','ember','dot','noodle','flick']),(27,'carnival-parade',['cat','owl','frog','fox','rabbit','bat'])]:
            self.open_scene(ident,scene)
            for i,piece in enumerate(order):
                if ident==27 and i==0:continue
                p.locator('[data-assignment-piece="'+piece+'"]').tap();p.locator('[data-space="'+str(i)+'"]').tap()
            mobile.refresh_puzzle(p);self.check();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_backward_and_missing_number_recall(self):
        p=self.page
        data=self.open_scene(27,'carnival-parade-followup-2')
        p.get_by_role('button',name='Hide and recall',exact=True).tap()
        for value in data['answer']:
            p.locator('.sequence-pad [data-card-value="'+value+'"]').tap()
        self.check();expect(p.locator('#next')).to_be_visible()
        data=self.open_scene(17,'pages')
        expect(p.locator('.memory-items .memory-number-card')).to_have_count(5)
        p.get_by_role('button',name='Hide numbers',exact=True).tap()
        expect(p.locator('.memory-remaining .memory-number-card')).to_have_count(4)
        p.locator('#answer').fill(data['answer'][0])
        mobile.refresh_puzzle(p)
        expect(p.locator('#answer')).to_have_value(data['answer'][0])
        p.get_by_role('button',name='Show numbers again',exact=True).tap()
        p.get_by_role('button',name='Hide numbers',exact=True).tap()
        expect(p.locator('#answer')).to_have_value('')
        p.locator('#answer').fill(data['answer'][0])
        self.check();expect(p.locator('#next')).to_be_visible()
