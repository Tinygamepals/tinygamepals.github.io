import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class ImageUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def orient(self,piece,turn,allowed=(0,1,2,3)):
        p=self.page;p.locator('[data-image-piece="'+piece+'"]').tap()
        for _ in range((len(allowed)-allowed.index(turn))%len(allowed)):p.locator('[data-image-action="rotate"]').tap()
    def test_transparent_lenses_and_raw_code_reload(self):
        p=self.page;data=self.open_scene(39,'crystal-reactor-followup-2');p.locator('#imageAnswer').fill('024');p.reload();expect(p.locator('#imageAnswer')).to_have_value('024');p.get_by_role('button',name='Reset puzzle',exact=True).tap()
        for piece in data['pieces']:self.orient(piece['id'],data['initialTurns'][piece['id']]);p.locator('[data-image-action="place"]').tap()
        p.get_by_role('button',name='Undo',exact=True).tap();p.locator('[data-image-action="place"]').tap();p.locator('#imageAnswer').fill('274');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.locator('#imageAnswer').fill('247');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
    def test_both_fragment_discoveries(self):
        p=self.page
        for ident,scene,order,answer in [(4,'dragon',['C','A','B'],'7'),(7,'pedestal',['D','B','F','E','A','C'],'A')]:
            data=self.open_scene(ident,scene)
            for i,piece in enumerate(order):self.orient(piece,data['initialTurns'][piece],data.get('allowedTurns',(0,1,2,3)));p.locator('[data-image-slot="'+str(i)+'"]').tap()
            before=p.evaluate("AdventureProgress.snapshot().adventures["+str(ident)+"].puzzles['"+scene+"'].image")
            p.reload()
            self.assertEqual(p.evaluate("AdventureProgress.snapshot().adventures["+str(ident)+"].puzzles['"+scene+"'].image"),before)
            if ident==4:p.locator('#imageAnswer').fill(answer)
            else:
                p.locator('[data-image-answer="B"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.locator('[data-image-answer="A"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_previously_completed_painting_keeps_credit(self):
        p=self.page;self.open_scene(7,'pedestal')
        p.evaluate("""()=>{const s=AdventureProgress.snapshot(),c=AdventureCatalog.campaigns.find(c=>c.id===7),a=s.adventures[7];a.completedScenes=c.scenes.map(x=>x.id);a.currentScene='pedestal';a.puzzles.pedestal.image.text='B';AdventureProgress.replace(s);}""")
        p.goto(self.base+'#adventure-7');p.reload()
        expect(p.get_by_text('This chapter was already completed.',exact=True)).to_be_visible()
        self.assertIn('pedestal',p.evaluate('AdventureProgress.snapshot().adventures[7].completedScenes'))
        expect(p.locator('#next')).to_be_visible()
