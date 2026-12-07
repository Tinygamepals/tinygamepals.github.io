"""Focused pirate story, movement and current-format progress checks."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class PirateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    open_scene=mobile.BonusMobileTests.open_scene

def story(self):
    p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.hostText=u.text}}});")
    p.goto(self.base+'#adventure-12')
    data=p.evaluate('AdventureProgress.resolved()');p.locator('#answer').fill(str(data['answer']));p.get_by_role('button',name='Check answer',exact=True).tap();p.locator('#next').tap()
    expect(p.locator('.treasure-map-choice')).to_have_count(4);p.locator('[data-action="map-B"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.locator('[data-action="map-A"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();p.locator('#next').tap()
    for digit in '0246':p.locator('[data-code-digit="'+digit+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
    p.locator('[data-code-digit="6"]').tap();expect(p.locator('[data-code-digit="6"]')).to_be_disabled();p.reload();expect(p.locator('.code-slot').first).to_have_text('6');p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.code-slot').first).to_have_text('·')
    for digit in '6024':p.locator('[data-code-digit="'+digit+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();p.locator('#next').tap()
    route=p.evaluate('AdventureEngine.shortestMaze(AdventureProgress.resolved())')
    for d in route:p.locator('[data-slide-direction="'+d+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#feedback')).to_contain_text('pile of books');p.locator('#next').tap()
    p.get_by_role('button',name='Books and art for the whole island',exact=True).tap();p.locator('#next').tap()
    p.locator('[data-inspect="receipt"]').tap();expect(p.locator('.evidence-section')).to_have_count(2);expect(p.locator('.evidence-section').first.locator('li')).to_have_count(3)
    p.locator('#readAloud').tap();self.assertIn('Currently borrowed: Boats, Shells, Silly Hats.',p.evaluate('hostText'));self.assertNotIn('Mangoes make me seasick',p.evaluate('hostText'));p.locator('#readAloud').tap()
    p.locator('[data-evidence-choice="mango"]').tap();p.locator('[data-evidence-choice="turtle"]').tap();p.locator('#evidence-books').fill('5');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
    for _ in range(3):p.locator('#hint').tap()
    p.reload();expect(p.locator('#hintArea p')).to_have_count(3);expect(p.locator('#evidence-books')).to_have_value('5');p.locator('[data-evidence-choice="banana"]').tap();p.locator('#evidence-books').fill('3');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();p.locator('#next').tap()
    p.get_by_role('button',name='Let’s draw a treasure map!',exact=True).tap();expect(p.locator('#feedback')).not_to_contain_text('Arrr');p.locator('#next').tap();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7');expect(p.locator('#completionStory')).to_contain_text('whispers, “Arrr.”');p.reload();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')

def movement(self):
    p=self.page;self.open_scene(12,'trail');state=lambda:p.evaluate('AdventureProgress.snapshot().adventures[12].puzzles.trail.sliding')
    p.locator('[data-slide-direction="right"]').tap();p.locator('[data-slide-direction="up"]').tap();p.reload();self.assertEqual(state(),{'position':[1,0],'previousDirection':'up'});p.get_by_role('button',name='Undo',exact=True).tap();self.assertEqual(state(),{'position':[1,5],'previousDirection':'right'})
    p.locator('[data-slide-direction="left"]').tap();self.assertEqual(state(),{'position':[1,5],'previousDirection':'right'});expect(p.locator('#feedback')).to_contain_text('blocked');p.get_by_role('button',name='Reset puzzle',exact=True).tap();self.assertEqual(state(),{'position':[0,5],'previousDirection':None});p.reload();self.assertEqual(state(),{'position':[0,5],'previousDirection':None})

PirateTests.test_pirate_story=story
PirateTests.test_sliding_undo_reload_and_restrictions=movement

def returning_player(self):
    import json
    p=self.page;p.goto(self.base+'#home')
    old={'version':2,'activeAdventure':41,'difficulty':'explorer','adventures':{
        '12':{'version':1,'seed':'returning-captain','currentScene':None,'completedScenes':['supplies','code','trail','treasure','crew'],'puzzles':{'supplies':{'text':'17'},'code':{'text':'0123'},'trail':{'position':[2,2]}}},
        '41':{'version':1,'seed':'old-map','currentScene':None,'completedScenes':['map-forgery'],'puzzles':{'map-forgery':{'hintsShown':1}}}}}
    p.evaluate('(s)=>localStorage.setItem("legendary-adventurers-progress-v2:profile:p1",JSON.stringify(s))',old)
    p.reload();p.goto(self.base+'#adventure-41');expect(p.locator('#sceneTitle')).to_have_text('The Door That Remembers');expect(p.locator('#campaignStars')).to_have_text('★ 6 / 7')
    a=p.evaluate('AdventureProgress.snapshot().adventures[12]');self.assertEqual(a['seed'],'returning-captain');self.assertEqual(a['puzzles']['supplies']['text'],'17');self.assertNotIn('code',a['puzzles']);self.assertNotIn('trail',a['puzzles']);self.assertEqual(a['puzzles']['map-forgery']['hintsShown'],1)
    p.locator('[data-evidence-choice="banana"]').tap();p.locator('[data-evidence-choice="turtle"]').tap();p.locator('#evidence-books').fill('3');p.get_by_role('button',name='Check answer',exact=True).tap();p.locator('#next').tap();expect(p.locator('#sceneTitle')).to_have_text('A Pirate Greeting');expect(p.locator('#next')).to_be_visible();p.locator('#next').tap();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
    p.goto(self.base+'#home');p.locator('summary').tap();p.locator('#progressFile').set_input_files({'name':'captain.json','mimeType':'application/json','buffer':json.dumps({'format':'legendary-adventurers-progress-v2','progress':old}).encode()});p.locator('#confirmAction').tap();expect(p.get_by_text('Progress imported.',exact=True)).to_be_visible();p.get_by_role('button',name='Continue your journey',exact=True).tap();expect(p.locator('#sceneTitle')).to_have_text('The Door That Remembers');expect(p.locator('#campaignStars')).to_have_text('★ 6 / 7');p.reload();expect(p.locator('#campaignStars')).to_have_text('★ 6 / 7')

PirateTests.test_returning_player_and_current_import=returning_player
