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
    for i,digit in enumerate('0246'):
        p.locator(f'[data-code-slot="{i}"]').tap();p.locator('[data-code-digit="'+digit+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
    p.locator('[data-code-digit="6"]').tap();p.locator('[data-code-slot="0"]').tap();expect(p.locator('[data-code-digit="6"]')).to_be_disabled();mobile.refresh_puzzle(p);expect(p.locator('.code-slot').first.locator('strong')).to_have_text('6');p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.code-slot').first).to_have_text('·')
    for i,digit in enumerate('6024'):
        p.locator(f'[data-code-slot="{i}"]').tap();p.locator('[data-code-digit="'+digit+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();p.locator('#next').tap()
    route=p.evaluate('AdventureEngine.shortestMaze(AdventureProgress.resolved())')
    for d in route:p.locator('[data-slide-direction="'+d+'"]').tap()
    p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#feedback')).to_contain_text('pile of books');p.locator('#next').tap()
    p.get_by_role('button',name='Books and art for the whole island',exact=True).tap();p.locator('#next').tap()
    p.locator('[data-inspect="receipt"]').tap();expect(p.locator('.evidence-section')).to_have_count(2);expect(p.locator('.evidence-section').first.locator('li')).to_have_count(3)
    p.locator('#readAloud').tap();self.assertEqual(p.evaluate('window.hostText ?? window.lastSpoken'),p.locator('#storyText').inner_text());self.assertNotIn('Yesterday, I left exactly one',p.evaluate('hostText'));p.locator('#readAloud').tap()
    p.locator('[data-inspect="catalog"]').tap();expect(p.locator('.evidence-table tbody tr')).to_have_count(4);p.locator('#evidence-password').fill('0460');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
    for _ in range(3):p.locator('#hint').tap()
    mobile.refresh_puzzle(p);expect(p.locator('#hintArea p')).to_have_count(3);expect(p.locator('#evidence-password')).to_have_value('0460');p.locator('#evidence-password').fill('4602');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();p.locator('#next').tap()
    p.get_by_role('button',name='Let’s draw a treasure map!',exact=True).tap();expect(p.locator('#feedback')).not_to_contain_text('Arrr');p.locator('#next').tap();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7');expect(p.locator('#completionStory')).to_contain_text('whispers, “Arrr.”');p.reload();expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')

def movement(self):
    p=self.page;p.emulate_media(reduced_motion='reduce');self.open_scene(12,'trail');p.evaluate("()=>{Object.assign(AdventureProgress.challenge(),{sliding:{position:[1,0],previousDirection:'up'},mazeUndo:[{position:[0,5],previousDirection:null},{position:[1,5],previousDirection:'right'}]});AdventureProgress.refresh()}");p.get_by_role('button',name='Undo',exact=True).tap();p.locator('[data-slide-direction="left"]').tap();p.reload();self.assertEqual(p.evaluate('AdventureProgress.challenge().sliding||{position:AdventureProgress.resolved().start}'),{'position':[0,5]});p.get_by_role('button',name='Reset puzzle',exact=True).tap();state=lambda:p.evaluate('AdventureProgress.challenge().sliding||{position:AdventureProgress.resolved().start}')
    p.locator('[data-slide-direction="right"]').tap();p.locator('[data-slide-direction="up"]').tap();mobile.refresh_puzzle(p);self.assertEqual(state(),{'position':[1,0]});p.get_by_role('button',name='Undo',exact=True).tap();self.assertEqual(state(),{'position':[1,5]})
    p.locator('[data-slide-direction="left"]').tap();self.assertEqual(state(),{'position':[0,5]});p.locator('[data-slide-direction="down"]').tap();self.assertEqual(state(),{'position':[0,5]});expect(p.locator('#feedback')).to_contain_text('blocks');p.get_by_role('button',name='Reset puzzle',exact=True).tap();self.assertEqual(state(),{'position':[0,5]});p.reload();self.assertEqual(state(),{'position':[0,5]})

PirateTests.test_pirate_story=story
PirateTests.test_sliding_undo_reload_and_reversing=movement
