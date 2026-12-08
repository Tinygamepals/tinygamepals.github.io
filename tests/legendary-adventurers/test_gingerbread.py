import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class GingerbreadUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    solve=mobile.BonusMobileTests.solve
    def solve_followup(self,advance=True):
        p=self.page;data=p.evaluate('AdventureProgress.resolved()')
        if data.get('type')=='inspection':p.locator('[data-evidence-choice="royal-pantry"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data.get('type')=='jug':
            for action in p.evaluate('AdventureEngine.shortestJug(AdventureProgress.resolved())'):p.locator('[data-jug-action="'+action+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        else:return mobile.BonusMobileTests.solve_followup(self,advance)
        expect(p.locator('#next')).to_be_visible()
        if advance:p.locator('#next').tap()
    def test_eight_chapter_story_both_modes_and_retained_interactions(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.hostText=u.text}}});")
        for mode in ['explorer','challenge']:
            p.goto(self.base+'#home');p.evaluate("mode=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===43),a=AdventureStore.getAdventure(s,c);s.activeAdventure=43;s.difficulty=mode;a.seed='gingerbread-browser-'+mode;AdventureProgress.replace(s)}",mode);p.goto(self.base+'#adventure-43')
            scenes=p.evaluate('AdventureCatalog.campaigns.find(c=>c.id===43).scenes.map(s=>({id:s.id,title:s.title,after:s.after}))')
            for i,scene in enumerate(scenes):
                expect(p.locator('#sceneTitle')).to_have_text(scene['title']);data=p.evaluate('AdventureProgress.resolved()');self.assertNotIn('princess',p.locator('#storyText').inner_text().lower());self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                if i==0:
                    self.assertEqual(data['twoStepMath']['kind'],'subtract-divide');p.locator('#answer').fill('0');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('#answer')).to_have_value('0')
                if i==1:
                    p.locator('[data-inspect="floor-sample"]').tap();p.locator('#readAloud').tap();self.assertIn('sticky golden syrup',p.evaluate('hostText'));self.assertNotIn('star-shaped',p.evaluate('hostText'));p.locator('#readAloud').tap();p.locator('[data-evidence-choice="sugar-shed"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('[data-evidence-choice="sugar-shed"]')).to_have_attribute('aria-pressed','true');expect(p.locator('.is-inspected')).to_have_count(1);p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.inspection-choice-selected')).to_have_count(0)
                if i==2:self.assertEqual(data['type'],'word-detective')
                if i==4:
                    p.locator('[data-jug-action="fill A"]').tap();p.reload();p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.jug-vessels .jug strong').first).to_have_text('0 L');expect(p.locator('[data-jug-source]')).to_have_count(2)
                if i==6:
                    self.assertTrue(data.get('allowRepeat'));self.assertEqual(data['startColors'],['Orange','Blue','Green','Red','Yellow','Purple']);self.assertEqual(len(data['rules']),2);self.assertEqual(data['answer'],['Purple','Yellow','Red','Green','Yellow','Orange'])
                if i==7:
                    p.locator('[data-assignment-piece="chocolate"]').tap();p.locator('[data-space="0"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
                self.solve_followup(False);expect(p.locator('#feedback')).to_have_text(scene['after']);self.assertNotIn('Who would like a cookie?',p.locator('#feedback').inner_text());p.locator('#next').tap()
            expect(p.locator('#completionAdventure')).to_have_text('🍭 The Gingerbread Army');expect(p.locator('#completionStars')).to_have_text('★ 8 / 8');expect(p.locator('#completionStory')).to_contain_text('I meant ordinary cookies!');expect(p.locator('#maxStars')).to_have_text('169');p.reload();expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
