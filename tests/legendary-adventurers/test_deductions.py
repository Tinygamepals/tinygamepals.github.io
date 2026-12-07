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
        p=self.page;self.open_scene(18,'code');self.assertNotIn('wrong spot',p.locator('#puzzleControls').inner_text());p.locator('#answer').fill('283');self.check();expect(p.locator('#next')).not_to_be_visible();p.locator('#answer').fill('583');self.check();expect(p.locator('#next')).to_be_visible()
        for ident,scene,order in [(19,'rune-floor-followup-1',['sun','moon','star','cloud','leaf']),(27,'carnival-parade',['cat','owl','frog','fox','rabbit','bat'])]:
            self.open_scene(ident,scene)
            for i,piece in enumerate(order):
                if ident==27 and i==0:continue
                p.locator('[data-assignment-piece="'+piece+'"]').tap();p.locator('[data-space="'+str(i)+'"]').tap()
            p.reload();self.check();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_backward_and_position_associated_recall(self):
        p=self.page;data=self.open_scene(13,'nests');self.assertEqual(data['answer'],list(reversed(data['items'])));p.get_by_role('button',name='Hide and recall',exact=True).tap()
        for value in data['answer']:p.locator('[data-card-value="'+value+'"]').tap()
        self.check();expect(p.locator('#next')).to_be_visible();data=self.open_scene(17,'pages');expect(p.locator('[data-memory-page]')).to_have_count(6);p.get_by_role('button',name='Hide and recall',exact=True).tap()
        for i,value in enumerate(data['items']):p.locator('[data-page-number="'+value+'"]').tap();p.locator('[data-memory-page="'+str(i)+'"]').tap()
        p.reload();p.get_by_role('button',name='Show numbers again',exact=True).tap();p.get_by_role('button',name='Hide and recall',exact=True).tap();expect(p.locator('[data-memory-page]').first).to_contain_text('?')
        for i,value in enumerate(data['items']):p.locator('[data-page-number="'+value+'"]').tap();p.locator('[data-memory-page="'+str(i)+'"]').tap()
        self.check();expect(p.locator('#next')).to_be_visible()
