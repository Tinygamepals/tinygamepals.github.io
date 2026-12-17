"""Focused release checks for Beta; no unrelated adventure playthroughs."""
import json,unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
from test_bonus_mobile import settle_layout as settle_header

class BetaDeliveryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    solve=mobile.BonusMobileTests.solve
    def active_puzzle(self):return self.page.evaluate('AdventureProgress.resolved()')
    def answer_inspection(self,puzzle):
        self.page.locator('[data-inspect]').first.tap()
        for field in puzzle['fields']:
            if field['kind']=='choice':self.page.locator('[data-evidence-field="'+field['id']+'"][data-evidence-choice="'+puzzle['answer'][field['id']]+'"]').tap()
            else:self.page.locator('#evidence-'+field['id']).fill(puzzle['answer'][field['id']])
        self.page.get_by_role('button',name='Check answer',exact=True).tap()
    def solve_followup(self,advance=True):
        p=self.active_puzzle()
        if p.get('type')=='inspection':
            self.answer_inspection(p);expect(self.page.locator('#next')).to_be_visible()
            if advance:self.page.locator('#next').tap()
        else:mobile.BonusMobileTests.solve_followup(self,advance)
    def assert_layout(self):
        p=self.page;settle_header(p)
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        boxes=p.locator('.adventure-screen:visible .adventure-nav').evaluate("n=>[...n.children].map(e=>{const r=e.getBoundingClientRect();return {y:r.y,h:r.height,clip:e.scrollWidth>e.clientWidth+1}})")
        for b in boxes:self.assertAlmostEqual(b['y'],boxes[0]['y'],delta=1);self.assertGreaterEqual(b['h'],48);self.assertFalse(b['clip'])
    def test_beta_complete_story_and_inspection_work(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.hostText=u.text}}});")
        for width in [390]:
            p.goto(self.base+'#home');p.evaluate('localStorage.clear()');p.goto('about:blank');p.set_viewport_size({'width':width,'height':844 if width==390 else 1024});p.goto(self.base+'#adventure-22')
            expect(p.locator('#sceneTitle')).to_have_text('The Mixed-Up Packages');self.assert_layout()
            self.assertNotIn('duck race is Sunday',p.locator('#puzzleControls').inner_text())
            p.locator('[data-inspect="notebook"]').tap();p.locator('[data-evidence-choice="red"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            mobile.refresh_puzzle(p);expect(p.locator('[data-evidence-choice="red"]')).to_have_attribute('aria-pressed','true');expect(p.locator('.inspection-evidence')).to_contain_text('Blue shed')
            p.locator('#readAloud').tap();self.assertEqual(p.evaluate('window.hostText ?? window.lastSpoken'),p.locator('#storyText').inner_text());self.assertNotIn('duck race is Sunday',p.evaluate('window.hostText'));p.locator('#readAloud').tap()
            self.solve_followup()
            for index in range(1,7):
                expect(p.locator('#completionScreen')).not_to_be_visible();self.assert_layout()
                if index==5:
                    p.locator('[data-inspect="lunchbox"]').tap();p.locator('[data-evidence-choice="labels"]').tap();p.locator('[data-evidence-choice="wind"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();mobile.refresh_puzzle(p);expect(p.locator('[data-evidence-choice="labels"]')).to_have_attribute('aria-pressed','true')
                    shown=mobile.reveal_all_hints(p)
                    mobile.refresh_puzzle(p);expect(p.locator('#hintArea p')).to_have_count(shown);expect(p.locator('#hint')).to_be_disabled();expect(p.locator('[data-evidence-choice="wind"]')).to_have_attribute('aria-pressed','true');p.locator('#readAloud').tap();self.assertEqual(p.evaluate('window.hostText ?? window.lastSpoken'),p.locator('#storyText').inner_text());self.assertNotIn('closed and locked all day',p.evaluate('window.hostText'));p.locator('#readAloud').tap()
                self.solve_followup()
            expect(p.locator('#completionStars')).to_have_text('★ 7 / 7');expect(p.locator('#completionStory')).to_contain_text('QUACK!');p.reload();expect(p.locator('#completionScreen')).to_be_visible();expect(p.get_by_role('button',name='Read from beginning',exact=True)).to_have_count(0)
    def test_beta_solved_chapters_can_be_read_without_replaying(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===22),a=AdventureStore.getAdventure(s,c);s.activeAdventure=22;a.completedScenes=c.scenes.slice(0,5).map(s=>s.id);a.currentScene=c.scenes[0].id;AdventureProgress.replace(s)}""")
        p.goto(self.base+'#adventure-22');expect(p.locator('#campaignStars')).to_have_text('★ 5 / 7')
        for _ in range(5):expect(p.locator('#next')).to_be_visible();p.locator('#next').tap()
        expect(p.locator('#sceneTitle')).to_have_text('The Sticky Mystery');expect(p.locator('#next')).not_to_be_visible()
        self.solve_followup();self.solve_followup();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
