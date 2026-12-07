"""Focused shared UI checks for the diversity increments."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class DiversityUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def test_three_jug_instances_and_history(self):
        p=self.page
        for ident,scene,length in [(38,'dragon-bath-jugs',6),(25,'goblin-market-followup-1',6),(8,'jug',7)]:
            self.open_scene(ident,scene);path=p.evaluate('AdventureEngine.shortestJug(AdventureProgress.resolved())');self.assertEqual(len(path),length);p.locator('[data-jug-action="'+path[0]+'"]').tap();p.reload();before=p.evaluate('AdventureProgress.snapshot().adventures[AdventureProgress.snapshot().activeAdventure].puzzles[AdventureProgress.snapshot().adventures[AdventureProgress.snapshot().activeAdventure].currentScene].jugs');p.get_by_role('button',name='Undo',exact=True).tap();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            for action in path:p.locator('[data-jug-action="'+action+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.assertEqual(p.locator('[data-jug-action^="fill"]').count(),0)
    def test_single_evidence_selection_reload_and_accumulated_mode(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.hostText=u.text}}});")
        for ident,scene,first,second in [(38,'dragon-hiding-clues','basket','diary'),(22,'delivery-clues','notebook','calendar'),(12,'island-escape-clues','receipt','catalog')]:
            self.open_scene(ident,scene);expect(p.locator('.inspection-row')).to_have_count(2);expect(p.locator('.inspection-row').first.locator('[data-inspect]')).to_have_count(3);self.assertNotIn('Inspect',p.locator('.inspection-objects').first.inner_text());heights=p.locator('[data-inspect]').evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().height)');p.locator('[data-inspect="'+first+'"]').tap();first_text=p.locator('.inspection-evidence').inner_text();height=p.locator('.inspection-central').evaluate('n=>n.getBoundingClientRect().height');p.locator('[data-inspect="'+second+'"]').scroll_into_view_if_needed();y=p.evaluate('scrollY');p.locator('[data-inspect="'+second+'"]').tap();self.assertAlmostEqual(y,p.evaluate('scrollY'),delta=1);expect(p.locator('.inspection-evidence')).to_have_count(1);self.assertEqual(p.locator('.inspection-central').evaluate('n=>n.getBoundingClientRect().height'),height);self.assertEqual(heights,p.locator('[data-inspect]').evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().height)'));expect(p.locator('.is-inspected')).to_have_count(2);p.locator('#readAloud').tap();self.assertNotIn(first_text,p.evaluate('hostText'));p.locator('#readAloud').tap();p.reload();expect(p.locator('[data-inspect="'+second+'"]').first).to_have_attribute('aria-current','true');expect(p.locator('.is-inspected')).to_have_count(2);p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('.is-inspected')).to_have_count(0)
        self.open_scene(22,'sticky-mystery');p.locator('[data-inspect]').nth(0).tap();p.locator('[data-inspect]').nth(1).tap();expect(p.locator('.inspection-evidence')).to_have_count(2);expect(p.locator('.is-inspected')).to_have_count(2)
