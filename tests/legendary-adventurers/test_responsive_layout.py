"""Page-only orientation lifecycle and optional story speech; puzzle state stays mounted."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class ResponsiveLayoutUI(unittest.TestCase):
    setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp=mobile.BonusMobileTests.setUp
    tearDown=mobile.BonusMobileTests.tearDown
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def device(self,ua):
        import json
        self.page.add_init_script('Object.defineProperty(navigator,"userAgent",{get:()=>'+json.dumps(ua)+'});Object.defineProperty(screen,"orientation",{value:undefined});')
    def speech(self):
        self.page.add_init_script('''window.utterances=[];window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){window.cancels=(window.cancels||0)+1},speak(u){utterances.push(u)}}});''')
    def test_phone_guard_keeps_dom_inputs_and_undo_then_home(self):
        p=self.page;self.device('iPhone');self.speech();self.open_scene(38,'dragon-hiding-clues');p.locator('#cubeTotal').fill('13');p.locator('[data-action="cube-plus"]').click();p.locator('#readAloud').click()
        before=p.evaluate('JSON.stringify(AdventureProgress.snapshot())');p.evaluate('window.savedControls=document.querySelector("#puzzleControls")');p.set_viewport_size({'width':844,'height':390});expect(p.locator('#phoneRotationNotice')).to_be_visible();expect(p.locator('#readAloud')).to_have_text('Read aloud');self.assertTrue(p.locator('#playScreen').evaluate('n=>n.inert'));self.assertEqual(before,p.evaluate('JSON.stringify(AdventureProgress.snapshot())'));self.assertTrue(p.evaluate('savedControls===document.querySelector("#puzzleControls")'))
        p.set_viewport_size({'width':390,'height':844});expect(p.locator('#phoneRotationNotice')).not_to_be_visible();expect(p.locator('#cubeTotal')).to_have_value('13');p.get_by_role('button',name='Undo',exact=True).click();p.set_viewport_size({'width':844,'height':390});expect(p.locator('#phoneRotationNotice')).to_be_visible();p.locator('#rotationHome').click();expect(p.locator('#mapScreen')).to_be_visible();expect(p.locator('#phoneRotationNotice')).not_to_be_visible()
    def test_tablet_layout_rotation_and_story_only_toggle(self):
        p=self.page;self.device('iPad');self.speech();p.set_viewport_size({'width':820,'height':1180});self.open_scene(38,'dragon-hiding-clues');expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','stacked');self.assertAlmostEqual(p.locator('.adventure-challenge').bounding_box()['width'],358,delta=1)
        p.locator('#readAloud').click();expect(p.locator('#readAloud')).to_have_text('Stop reading');self.assertEqual(p.evaluate('utterances.at(-1).text'),p.locator('#storyText').inner_text());p.locator('#readAloud').click();expect(p.locator('#readAloud')).to_have_text('Read aloud');p.locator('#readAloud').click();self.assertEqual(p.evaluate('utterances.length'),2)
        p.locator('[data-action="cube-plus"]').click();expect(p.locator('#readAloud')).to_have_text('Stop reading');p.set_viewport_size({'width':1180,'height':820});expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','landscape');expect(p.locator('#readAloud')).to_have_text('Read aloud');expect(p.locator('#phoneRotationNotice')).not_to_be_visible()
        story=p.locator('.adventure-story').bounding_box();card=p.locator('.adventure-challenge').bounding_box();self.assertAlmostEqual(story['y'],card['y'],delta=1);self.assertLess(story['x'],card['x']);self.assertAlmostEqual(card['width'],358,delta=1)
        p.locator('#readAloud').click();p.evaluate('utterances[1].onend()');expect(p.locator('#readAloud')).to_have_text('Stop reading');p.evaluate('utterances.at(-1).onerror()');expect(p.locator('#readAloud')).to_have_text('Read aloud')
        p.set_viewport_size({'width':700,'height':600});expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','stacked')
