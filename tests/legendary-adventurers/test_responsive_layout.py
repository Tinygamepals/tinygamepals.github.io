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
        self.page.add_init_script('Object.defineProperty(navigator,"userAgent",{get:()=>'+json.dumps(ua)+'});Object.defineProperty(screen,"orientation",{configurable:true,value:undefined});Object.defineProperty(window,"orientation",{value:undefined});')
    def speech(self):
        self.page.add_init_script('''window.utterances=[];window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){window.cancels=(window.cancels||0)+1},speak(u){utterances.push(u)}}});''')
    def test_phone_rotation_keeps_live_portrait_view_and_inputs(self):
        p=self.page;self.device('iPhone');self.speech()
        p.goto(self.base+'#home',wait_until='commit')
        host=p.locator('iframe')
        expect(host).to_be_visible()
        f=host.element_handle().content_frame()
        f.wait_for_function('window.AdventureProgress !== undefined')
        f.evaluate("""()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===38),a=AdventureStore.getAdventure(s,c),index=c.scenes.findIndex(s=>s.id==='dragon-hiding-clues');s.activeAdventure=38;a.seed='browser-variety-38';a.currentScene=c.scenes[index].id;a.completedScenes=c.scenes.slice(0,index).map(s=>s.id);AdventureProgress.replace(s);}""")
        f.goto(self.base+'#adventure-38')
        expect(f.locator('#cubeTotal')).to_be_visible()
        f.locator('#cubeTotal').fill('13');f.locator('[data-action="cube-plus"]').click();f.locator('#readAloud').click()
        before=f.evaluate('JSON.stringify(AdventureProgress.snapshot())')
        geometry=f.evaluate('({width:innerWidth,height:innerHeight,card:document.querySelector(".adventure-challenge").offsetWidth})')
        f.evaluate('window.savedControls=document.querySelector("#puzzleControls")')
        p.set_viewport_size({'width':844,'height':390})
        p.wait_for_function("Math.round(new DOMMatrix(getComputedStyle(document.querySelector('iframe')).transform).b)===-1")
        expect(f.locator('#playScreen')).to_have_attribute('data-page-layout','stacked')
        expect(f.locator('#readAloud')).to_have_text('Stop reading')
        self.assertEqual(geometry,f.evaluate('({width:innerWidth,height:innerHeight,card:document.querySelector(".adventure-challenge").offsetWidth})'))
        self.assertEqual(before,f.evaluate('JSON.stringify(AdventureProgress.snapshot())'))
        self.assertTrue(f.evaluate('savedControls===document.querySelector("#puzzleControls")'))
        expect(f.locator('#cubeTotal')).to_have_value('13')
        p.evaluate("Object.defineProperty(screen,'orientation',{configurable:true,value:{type:'landscape-secondary',angle:270}});dispatchEvent(new Event('orientationchange'))")
        p.wait_for_function("Math.round(new DOMMatrix(getComputedStyle(document.querySelector('iframe')).transform).b)===1")
        self.assertTrue(f.evaluate('savedControls===document.querySelector("#puzzleControls")'))
        p.evaluate("Object.defineProperty(screen,'orientation',{configurable:true,value:undefined})")
        p.set_viewport_size({'width':390,'height':844})
        p.wait_for_function("Math.round(new DOMMatrix(getComputedStyle(document.querySelector('iframe')).transform).a)===1")
        f.get_by_role('button',name='Undo',exact=True).click()
        p.set_viewport_size({'width':844,'height':390})
        # Use physical touch coordinates to verify input hit-testing through the rotated frame.
        p.wait_for_function("Math.round(new DOMMatrix(getComputedStyle(document.querySelector('iframe')).transform).b)===-1")
        x,y=f.locator('#backMap').evaluate("""e=>{e.scrollIntoView();const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}""")
        p.touchscreen.tap(y,390-x)
        expect(f.locator('#mapScreen')).to_be_visible()
        self.assertEqual(f.evaluate('innerWidth'),390)
    def test_tablet_layout_rotation_and_story_only_toggle(self):
        p=self.page;self.device('iPad');self.speech();p.set_viewport_size({'width':820,'height':1180});self.open_scene(38,'dragon-hiding-clues');expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','stacked');self.assertAlmostEqual(p.locator('.adventure-challenge').bounding_box()['width'],358,delta=1)
        p.locator('#readAloud').click();expect(p.locator('#readAloud')).to_have_text('Stop reading');self.assertEqual(p.evaluate('utterances.at(-1).text'),p.locator('#storyText').inner_text());p.locator('#readAloud').click();expect(p.locator('#readAloud')).to_have_text('Read aloud');p.locator('#readAloud').click();self.assertEqual(p.evaluate('utterances.length'),2)
        p.locator('[data-action="cube-plus"]').click();expect(p.locator('#readAloud')).to_have_text('Stop reading');p.set_viewport_size({'width':1180,'height':820});expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','landscape');expect(p.locator('#readAloud')).to_have_text('Read aloud')
        story=p.locator('.adventure-story').bounding_box();card=p.locator('.adventure-challenge').bounding_box();self.assertAlmostEqual(story['y'],card['y'],delta=1);self.assertLess(story['x'],card['x']);self.assertAlmostEqual(card['width'],358,delta=1)
        p.locator('#readAloud').click();p.evaluate('utterances[1].onend()');expect(p.locator('#readAloud')).to_have_text('Stop reading');p.evaluate('utterances.at(-1).onerror()');expect(p.locator('#readAloud')).to_have_text('Read aloud')
        p.set_viewport_size({'width':700,'height':600});expect(p.locator('#playScreen')).to_have_attribute('data-page-layout','stacked')
