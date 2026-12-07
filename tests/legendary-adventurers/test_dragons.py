"""Focused nursery flow, mechanical lifecycle and returning-player checks."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class DragonTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def releases(self,a,b,c):
        for key,n in [('A',a),('B',b),('C',c)]:self.page.locator('[data-release="'+key+'"][data-beat="'+str(n)+'"]').tap()
    def next(self):self.page.locator('#next').tap()
    def check(self):self.page.get_by_role('button',name='Check answer',exact=True).tap()
    def beds(self):
        for i,name in enumerate(['pipkin','ember','dot','noodle','flick']):self.page.locator('[data-assignment-piece="'+name+'"]').tap();self.page.locator('[data-space="'+str(i)+'"]').tap()
    def test_seven_chapter_story_and_reusable_controls(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.hostText=u.text}}});");p.emulate_media(reduced_motion='reduce');p.goto(self.base+'#adventure-38')
        p.locator('[data-inspect="diary"]').tap();p.locator('#readAloud').tap();self.assertIn('I hate cold places',p.evaluate('hostText'));self.assertNotIn('Pipkin loves apples',p.evaluate('hostText'));p.locator('#readAloud').tap();p.locator('[data-evidence-choice="cupboard"]').tap();self.check();expect(p.locator('#next')).not_to_be_visible();p.locator('[data-evidence-choice="basket"]').tap();self.check();self.next()
        expect(p.locator('#storyText')).to_contain_text('not living dragon eggs')
        for _ in range(4):p.locator('[data-action="trade-0"]').tap()
        for _ in range(6):p.locator('[data-action="trade-2"]').tap()
        self.check();self.next();p.locator('#featherAnswer').fill('7');self.check();expect(p.locator('#next')).not_to_be_visible();p.locator('#featherAnswer').fill('8');self.check();self.next()
        self.releases(2,4,6);p.locator('#readAloud').tap();self.assertIn('Tank A opens at beat 2',p.evaluate('hostText'));self.assertNotIn('arrived at beat',p.evaluate('hostText'));p.locator('#readAloud').tap();p.get_by_role('button',name='Run the machine',exact=True).tap();expect(p.locator('.flow-arrivals')).to_contain_text('Tank A arrived at beat 10');expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('[data-release="A"][data-beat="2"]')).to_have_attribute('aria-pressed','true');expect(p.locator('.flow-arrivals')).to_be_empty();self.releases(1,4,6);p.get_by_role('button',name='Run the machine',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.next()
        for action in p.evaluate('AdventureEngine.shortestJug(AdventureProgress.resolved())'):p.locator('[data-jug-action="'+action+'"]').tap()
        self.check();self.next();initial=p.locator('.linked-light.is-on').count();p.locator('[data-switch="A"]').tap();p.locator('[data-switch="A"]').tap();self.assertEqual(p.locator('.linked-light.is-on').count(),initial);p.get_by_role('button',name='Undo',exact=True).tap();p.reload();self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures[38].puzzles["dragon-trade-followup-2"].mechanical.history.length'),1)
        p.get_by_role('button',name='Reset puzzle',exact=True).tap()
        for name in ['A','C','D']:p.locator('[data-switch="'+name+'"]').tap()
        expect(p.locator('#next')).to_be_visible();expect(p.locator('.mechanical-status')).to_contain_text('open');expect(p.locator('.linked-light.is-on')).to_have_count(6);self.next()
        self.beds();p.locator('[data-assignment-piece="flick"]').tap();p.locator('[data-space="3"]').tap();self.check();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Undo',exact=True).tap();self.check();expect(p.locator('#feedback')).to_have_text('All five baby dragons finally fall asleep.');self.next();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7');expect(p.locator('#completionStory')).to_contain_text('two holes in a blanket');p.reload();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
    def test_simulation_does_not_complete_early_and_cancels_on_reset_or_navigation(self):
        p=self.page;self.open_scene(38,'dragon-trade-followup-1');self.releases(1,4,6);p.get_by_role('button',name='Run the machine',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();expect(p.locator('.water-clock')).to_contain_text('Simulation beat');p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('[data-release="A"][aria-pressed="true"]')).to_have_count(0);expect(p.locator('.water-clock')).to_contain_text('Choose');self.releases(1,4,6);p.get_by_role('button',name='Run the machine',exact=True).tap();p.locator('#backMap').tap();p.wait_for_timeout(120);p.get_by_role('button',name='Continue your journey',exact=True).tap();expect(p.locator('.water-clock')).to_contain_text('Choose');expect(p.locator('#next')).not_to_be_visible();p.reload();expect(p.locator('[data-release="A"][data-beat="1"]')).to_have_attribute('aria-pressed','true');expect(p.locator('.water-clock')).to_contain_text('Choose')
    def test_source_credit_and_compatible_boards_survive_merger(self):
        p=self.page;p.goto(self.base+'#home');p.evaluate("""()=>{const r=id=>AdventureCatalog.rooms.find(p=>p.id===id),s=AdventureStore.fresh();s.activeAdventure=26;s.adventures[38]={version:1,seed:'host-seed',currentScene:null,completedScenes:['dragon-trade','dragon-trade-followup-1','dragon-trade-followup-2'],puzzles:{'dragon-trade':{board:BonusEngine.session(r('dragon-trade'))},'dragon-trade-followup-1':{jugs:[4,3],hintsShown:2},'dragon-trade-followup-2':{text:'14'}}};s.adventures[26]={version:1,seed:'donor-seed',currentScene:null,completedScenes:['dragon-scale'],puzzles:{'dragon-scale':{board:BonusEngine.reduce(r('dragon-scale'),BonusEngine.session(r('dragon-scale')),{kind:'feather-answer',value:5}),hintsShown:1}}};localStorage.setItem('legendary-adventurers-progress-v2:profile:p1',JSON.stringify(s));}""");p.reload();p.goto(self.base+'#adventure-26');expect(p.locator('#sceneTitle')).to_have_text('Where Is Pipkin?');expect(p.locator('#campaignStars')).to_have_text('★ 4 / 7')
        a=p.evaluate('AdventureProgress.snapshot().adventures[38]');self.assertEqual(a['seed'],'host-seed');self.assertEqual(a['puzzles']['dragon-scale']['board']['state']['count'],5);self.assertNotIn('hintsShown',a['puzzles']['dragon-trade-followup-1'])
        p.locator('[data-evidence-choice="basket"]').tap();self.check();self.next();expect(p.locator('#next')).to_be_visible();self.next();expect(p.locator('#featherAnswer')).to_have_value('5');expect(p.locator('#next')).to_be_visible();self.next();expect(p.get_by_text('This chapter was already completed.',exact=True)).to_be_visible();expect(p.locator('#next')).to_be_visible();self.next();expect(p.locator('#sceneTitle')).to_have_text('The Perfect Bath');expect(p.locator('#next')).not_to_be_visible();
        for action in p.evaluate('AdventureEngine.shortestJug(AdventureProgress.resolved())'):p.locator('[data-jug-action="'+action+'"]').tap()
        self.check();self.next();expect(p.locator('.linked-light.is-on')).to_have_count(6);self.next();expect(p.locator('#sceneTitle')).to_have_text('Five Sleepy Dragons');expect(p.locator('#campaignStars')).to_have_text('★ 6 / 7');expect(p.locator('#next')).not_to_be_visible()
