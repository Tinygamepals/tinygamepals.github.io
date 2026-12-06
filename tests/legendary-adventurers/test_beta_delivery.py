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
    def active_puzzle(self):return self.page.evaluate("()=>{const s=JSON.parse(AdventureProfiles.storage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===s.active);return AdventureGenerator.puzzle(s,c,s.positions[c.id]||0,s.difficulty)}")
    def answer_inspection(self,puzzle):
        for field in puzzle['fields']:
            if field['kind']=='choice':self.page.locator('[data-evidence-field="'+field['id']+'"][data-evidence-choice="'+puzzle['answer'][field['id']]+'"]').tap()
            else:self.page.locator('#evidence-'+field['id']).fill(puzzle['answer'][field['id']])
        self.page.get_by_role('button',name='Check answer',exact=True).tap()
    def solve_followup(self,advance=True):
        p=self.active_puzzle()
        if p['type']=='inspection':
            self.answer_inspection(p);expect(self.page.locator('#next')).to_be_visible()
            if advance:self.page.locator('#next').tap()
        else:mobile.BonusMobileTests.solve_followup(self,advance)
    def assert_layout(self):
        p=self.page;settle_header(p)
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        boxes=p.locator('.adventure-screen:visible .adventure-nav').evaluate("n=>[...n.children].map(e=>{const r=e.getBoundingClientRect();return {y:r.y,h:r.height,clip:e.scrollWidth>e.clientWidth+1}})")
        for b in boxes:self.assertAlmostEqual(b['y'],boxes[0]['y'],delta=1);self.assertGreaterEqual(b['h'],48);self.assertFalse(b['clip'])
    def test_beta_phone_and_tablet_complete_story_and_inspection_work(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.hostText=u.text}}});")
        for width in [390]:
            p.goto(self.base+'#home');p.evaluate('localStorage.clear()');p.goto('about:blank');p.set_viewport_size({'width':width,'height':844 if width==390 else 1024});p.goto(self.base+'#adventure-22')
            expect(p.locator('#sceneTitle')).to_have_text('The Mixed-Up Packages');self.assert_layout()
            self.assertNotIn('duck race Sunday',p.locator('#puzzleControls').inner_text())
            p.locator('[data-inspect="notebook"]').tap();p.locator('[data-evidence-choice="red"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            p.reload();expect(p.locator('[data-evidence-choice="red"]')).to_have_attribute('aria-pressed','true');expect(p.locator('.inspection-evidence')).to_contain_text('Blue shed')
            p.locator('#readAloud').tap();self.assertIn('Blue shed',p.evaluate('window.hostText'));self.assertNotIn('duck race Sunday',p.evaluate('window.hostText'));p.locator('#readAloud').tap()
            self.solve_followup()
            for index in range(1,7):
                expect(p.locator('#completionScreen')).not_to_be_visible();self.assert_layout()
                if index==5:
                    p.locator('[data-inspect="lunchbox"]').tap();p.locator('[data-evidence-choice="labels"]').tap();p.locator('[data-evidence-choice="wind"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('[data-evidence-choice="labels"]')).to_have_attribute('aria-pressed','true')
                self.solve_followup()
            expect(p.locator('#completionStars')).to_have_text('★ 7 / 7');expect(p.locator('#completionStory')).to_contain_text('QUACK!');p.reload();expect(p.locator('#completionScreen')).to_be_visible()
    def test_beta_returning_player_credit_backup_and_solved_story_continue(self):
        p=self.page;p.goto(self.base+'#home')
        original=p.evaluate("""()=>{const s=AdventureEngine.fresh();delete s.robotDeliveryProgressVersion;s.active=35;s.runs[22]={version:1,seed:'returning-beta'};s.runs[35]={version:1,seed:'returning-pip'};for(const [id,i,reward]of [[22,0,3],[22,1,0],[22,2,0],[35,0,3]])s.ledger[id+':'+i]=reward;s.positions={22:3,35:1};s.completed=[22,35];s.locals['22:1']={rotations:[0,1,2,3,0,1,2,3,0]};s.hints['22:1']=1;s.attempts['22:1']=2;s.ledger['1:0']=2;const main=JSON.stringify(s,null,2),boards=JSON.stringify({version:1,catalogVersion:2,entries:{}},null,2);localStorage.clear();localStorage.setItem('legendary-adventurers-v1',main);localStorage.setItem('legendary-adventurers-bonus-v1',boards);return {main,boards}}""")
        p.goto('about:blank');p.goto(self.base+'#adventure-35');expect(p.locator('#sceneTitle')).to_have_text('The Mixed-Up Packages')
        self.assertTrue(p.url.endswith('#adventure-22'));expect(p.locator('#campaignStars')).to_have_text('★ 4 / 7')
        self.assertEqual(p.evaluate("JSON.parse(localStorage.getItem('legendary-adventurers-robot-delivery-backup-v1:profile:p1'))"),{'version':1,**original})
        self.solve_followup()
        for index in range(1,5):
            if index in [1,2]:expect(p.locator('#bonusContinue')).to_be_visible();p.locator('#bonusContinue').tap()
            else:expect(p.locator('#next')).to_be_visible();p.locator('#next').tap()
        expect(p.locator('#sceneTitle')).to_have_text('The Sticky Mystery')
        p.locator('#regularStoryNavigation').get_by_role('button',name='Previous chapter',exact=True).tap();expect(p.locator('#sceneTitle')).to_have_text('The Returned Parcels');expect(p.locator('#next')).to_be_visible();p.locator('#next').tap()
        expect(p.locator('#campaignStars')).to_have_text('★ 5 / 7');expect(p.locator('#completionScreen')).not_to_be_visible()
        self.assertEqual(p.evaluate("JSON.parse(AdventureProfiles.storage.getItem('legendary-adventurers-v1')).locals['22:3'].rotations"),[0,1,2,3,0,1,2,3,0])
        self.solve_followup();self.solve_followup();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
        self.assertEqual(p.evaluate("JSON.parse(AdventureProfiles.storage.getItem('legendary-adventurers-v1')).ledger['1:0']"),2)
