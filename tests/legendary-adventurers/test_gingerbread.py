import json,tempfile,unittest
from pathlib import Path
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
            p.goto(self.base+'#home');p.evaluate("mode=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===5),a=AdventureStore.getAdventure(s,c);s.activeAdventure=5;s.difficulty=mode;a.seed='gingerbread-browser-'+mode;AdventureProgress.replace(s)}",mode);p.goto(self.base+'#adventure-5')
            scenes=p.evaluate('AdventureCatalog.campaigns.find(c=>c.id===5).scenes.map(s=>({id:s.id,title:s.title,after:s.after}))')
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
                    self.assertIn(' before ',data['prompt']);self.assertEqual(len(data['answer']),6)
                if i==7:
                    p.locator('[data-assignment-piece="chocolate"]').tap();p.locator('[data-space="0"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
                self.solve_followup(False);expect(p.locator('#feedback')).to_have_text(scene['after']);self.assertNotIn('Who would like a cookie?',p.locator('#feedback').inner_text());p.locator('#next').tap()
            expect(p.locator('#completionAdventure')).to_have_text('🍭 The Gingerbread Army');expect(p.locator('#completionStars')).to_have_text('★ 8 / 8');expect(p.locator('#completionStory')).to_contain_text('I meant ordinary cookies!');expect(p.locator('#maxStars')).to_have_text('162');p.reload();expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
    def legacy(self):
        p=self.page;p.goto(self.base+'#home')
        return p.evaluate("""()=>{const s=AdventureStore.fresh(),room=AdventureCatalog.rooms.find(p=>p.id==='goblin-market');s.activeAdventure=25;s.adventures[5]={version:1,seed:'host-return',currentScene:null,completedScenes:['candies','memory','rainbow','party'],puzzles:{memory:{varietyVersion:'variety-v1|5:memory',varietyState:{word:'ca'},hintsShown:1},rainbow:{cardTokens:['Red','Blue']},party:{activityState:{version:'reflection-a|5:party',cells:['','','chocolate'],choices:{},history:[]}}}};s.adventures[25]={version:1,seed:'donor-return',currentScene:null,completedScenes:['goblin-market','goblin-market-followup-1','goblin-market-followup-2'],puzzles:{'goblin-market':{board:BonusEngine.reduce(room,BonusEngine.session(room),{kind:'trade',index:0})},'goblin-market-followup-1':{stateVersion:2,jugs:[1,3],jugUndo:[[0,0],[4,0]],hintsShown:2},'goblin-market-followup-2':{text:'(2+4)'}}};return s}""")
    def test_completed_sources_keep_credit_and_inputs_without_replaying_old_chapters(self):
        p=self.page;old=self.legacy();p.evaluate("s=>localStorage.setItem('legendary-adventurers-progress-v2:profile:p1',JSON.stringify(s))",old);p.reload();p.goto(self.base+'#adventure-25');expect(p).to_have_url(self.base+'#adventure-5');expect(p.locator('#sceneTitle')).to_have_text('The Sticky Footprints');expect(p.locator('#campaignStars')).to_have_text('★ 7 / 8');self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures[5].seed'),'host-return');self.assertFalse(p.evaluate('!!AdventureProgress.snapshot().adventures[25]'));self.solve_followup();expect(p.locator('#wordAnswer')).to_have_value('ca');expect(p.locator('#next')).to_be_visible();p.locator('#next').tap();self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures[5].puzzles["goblin-market"].board.undo.length'),1);p.locator('#next').tap();expect(p.locator('.jug-vessels .jug strong').first).to_have_text('1 L');p.locator('#next').tap();expect(p.locator('#answer')).to_have_value('(2+4)');p.locator('#next').tap();expect(p.locator('.card-answer')).to_contain_text('Red');p.locator('#next').tap();expect(p.locator('[data-space="2"]')).to_contain_text('Chocolate');p.locator('#next').tap();expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
    def test_current_progress_file_import_uses_the_same_merge(self):
        p=self.page;old=self.legacy()
        with tempfile.TemporaryDirectory() as directory:
            path=Path(directory)/'returning.json';path.write_text(json.dumps({'format':'legendary-adventurers-progress-v2','name':'Player','progress':old}));p.locator('#progressFile').set_input_files(path);expect(p.locator('#confirmDialog')).to_be_visible();p.locator('#confirmAction').click();p.get_by_role('button',name='Continue your journey',exact=True).click();expect(p.locator('#sceneTitle')).to_have_text('The Sticky Footprints');expect(p.locator('#campaignStars')).to_have_text('★ 7 / 8');p.reload();expect(p.locator('#campaignStars')).to_have_text('★ 7 / 8')
