"""Same-chapter DOM, viewport and animation invariants; no production cloud access."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class StableRenderingUI(unittest.TestCase):
    setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp=mobile.BonusMobileTests.setUp
    tearDown=mobile.BonusMobileTests.tearDown
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def remember(self,selectors):
        self.page.evaluate('(selectors)=>window.retained=selectors.map(s=>document.querySelector(s))',selectors)
    def same(self,selectors):
        self.assertEqual(self.page.evaluate('(selectors)=>selectors.filter((s,i)=>document.querySelector(s)!==retained[i]||!retained[i]?.isConnected)',selectors),[])
    def test_note_responsive_shared_artwork_scale_and_stable_slots(self):
        p=self.page
        for width,height in [(320,720),(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height});self.open_scene(46,'homework-note');mobile.settle_layout(p)
            shell=['#storyText','#sceneTitle','#puzzleBody','#puzzleListening','#hintArea']
            self.remember(shell)
            clips=p.locator('.image-palette clipPath').evaluate_all('nodes=>nodes.map(n=>n.id)')
            geom=p.evaluate('()=>({source:document.querySelector(".image-piece svg").getScreenCTM().a*120,frame:document.querySelector(".fragment-frame").getScreenCTM().a*240})')
            body_w=p.locator('#puzzleBody').evaluate('n=>n.clientWidth')
            self.assertGreater(geom['source'],body_w*(0.26 if body_w>=480 else 0.4))
            if width>=390:self.assertGreater(geom['source'],100)
            self.assertAlmostEqual(geom['source'],geom['frame']/2,delta=.2)
            source_before=p.locator('[data-image-piece="p1"]').evaluate('n=>({width:n.offsetWidth,height:n.offsetHeight})')
            # Localized selection updates affected elements without rebuilding palette/clips or scrolling
            p.locator('[data-image-piece="p1"]').scroll_into_view_if_needed();before=p.evaluate('scrollY');p.locator('[data-image-piece="p1"]').evaluate('n=>n.click()');mobile.settle_layout(p);self.same(shell);self.assertEqual(p.locator('.image-palette clipPath').evaluate_all('nodes=>nodes.map(n=>n.id)'),clips);self.assertAlmostEqual(before,p.evaluate('scrollY'),delta=1)
            expect(p.locator('[data-image-piece="p1"]')).to_have_attribute('aria-pressed','true')
            for _ in range(3):p.locator('[data-image-action="rotate"]').evaluate('n=>n.click()')
            p.locator('[data-image-slot="0"]').evaluate('n=>n.dispatchEvent(new MouseEvent("click",{bubbles:true}))');mobile.settle_layout(p);self.same(shell)
            # Placed source slot remains stably reserved in the palette
            expect(p.locator('[data-image-piece="p1"]')).to_have_class('secondary image-piece image-piece--placed')
            self.assertEqual(p.locator('[data-image-piece="p1"]').evaluate('n=>({width:n.offsetWidth,height:n.offsetHeight})'),source_before)
            self.assertAlmostEqual(before,p.evaluate('scrollY'),delta=1)
            p.get_by_role('button',name='Undo',exact=True).evaluate('n=>n.click()');p.get_by_role('button',name='Reset puzzle',exact=True).evaluate('n=>n.click()');self.same(shell);expect(p.locator('#next')).not_to_be_visible()
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_representative_families_keep_controls_and_latest_state(self):
        p=self.page
        cases=[(20,'ghost-mirror','[data-action="tool-A"]','[data-action="cell-0"]'),(38,'dragon-trade-followup-2','[data-switch]','[data-switch]'),(22,'delivery-clues','[data-inspect]','[data-inspect]'),(43,'gingerbread-trail','[data-mirror]','[data-mirror]'),(45,'syrup-pipes','[data-pipe-tile]','[data-pipe-tile]')]
        for aid,sid,first,second in cases:
            self.open_scene(aid,sid);shell=['#storyText','#sceneTitle','#puzzleBody','#puzzleListening','#hintArea'];self.remember(shell)
            p.locator(first).first.evaluate('n=>n.click()');p.locator(second).first.evaluate('n=>n.click()');self.same(shell)
            expect(p.locator(first).first).to_be_visible()
            p.reload();expect(p.locator('#puzzleBody')).to_be_visible()
    def test_numeric_input_caret_feedback_hint_and_solved_shell(self):
        p=self.page;self.open_scene(24,'temple-blocks');shell=['#storyText','#puzzleBody','#hintArea'];self.remember(shell)
        p.evaluate('window.SpeechSynthesisUtterance=function(t){this.text=t};window.speechCancelCount=0;Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{speaking:true,cancel(){window.speechCancelCount++;},speak(){}}});')
        p.locator('#cubeTotal').fill('1234');p.locator('#cubeTotal').evaluate('n=>{n.focus();n.setSelectionRange(1,3)}');p.locator('[data-action="view-right"]').evaluate('n=>n.click()');self.same(shell);expect(p.locator('#cubeTotal')).to_be_focused();self.assertEqual(p.locator('#cubeTotal').evaluate('n=>[n.selectionStart,n.selectionEnd]'),[1,3]);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        p.get_by_role('button',name='Check answer',exact=True).evaluate('n=>n.click()');self.same(shell);wrong=p.locator('#feedback').inner_text();p.locator('#hint').evaluate('n=>n.click()');self.assertEqual(p.locator('#feedback').inner_text(),wrong);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        p.locator('#cubeTotal').fill('123');expect(p.locator('#feedback')).to_be_empty()
        p.get_by_role('button',name='Reset puzzle',exact=True).evaluate('n=>n.click()');self.same(shell);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        for _ in range(3):p.locator('[data-action="cube-plus"]').evaluate('n=>n.click()')
        p.locator('#cubeTotal').fill('14');p.get_by_role('button',name='Check answer',exact=True).evaluate('n=>n.click()');expect(p.locator('#next')).to_be_visible();self.same(shell)
        p.locator('#next').click();expect(p.locator('#sceneTitle')).not_to_have_text('The Wand on the Shelf');self.assertEqual(p.evaluate('scrollY'),0);self.assertGreater(p.evaluate('window.speechCancelCount'),0)
    def test_gear_preview_survives_answer_selection_and_navigation_cancels(self):
        p=self.page;p.clock.install();self.open_scene(46,'homework-gears');selectors=['.gear-svg','#gearTurns','[data-gear-preview="turn"]'];self.remember(selectors)
        p.get_by_role('button',name='Turn A once',exact=True).click();p.clock.run_for(500);before=p.locator('.gear-svg g[transform^="rotate"]').first.get_attribute('transform');p.locator('[data-gear-direction="counterclockwise"]').evaluate('n=>n.click()');self.same(selectors);p.clock.run_for(500);self.assertNotEqual(before,p.locator('.gear-svg g[transform^="rotate"]').first.get_attribute('transform'));expect(p.locator('[data-gear-preview="turn"]')).to_be_disabled()
        p.locator('#gearTurns').fill('4');p.get_by_role('button',name='Undo',exact=True).evaluate('n=>n.click()');self.same(selectors);expect(p.locator('#gearTurns')).to_have_value('');middle=p.locator('.gear-svg g[transform^="rotate"]').first.get_attribute('transform');p.clock.run_for(300);self.assertNotEqual(middle,p.locator('.gear-svg g[transform^="rotate"]').first.get_attribute('transform'))
        p.locator('#backMap').click();p.clock.run_for(3000);expect(p.locator('#mapScreen')).to_be_visible()
    def test_listening_nodes_survive_answers_and_solved_replay(self):
        p=self.page;self.open_scene(44,'spy-sounds');selectors=['#puzzleListening','#puzzleListening button','#storyText','#puzzleBody'];self.remember(selectors)
        data=p.evaluate('AdventureProgress.resolved()');self.assertTrue(data.get('listening'))
        buttons=p.locator('#puzzleBody button[data-card-value]')
        if buttons.count():buttons.first.evaluate('n=>n.click()');self.same(selectors)
    def test_pose_countdown_and_bfcache_keep_the_mounted_chapter(self):
        p=self.page;p.clock.install();self.open_scene(15,'festival');chapterShell=['#storyText','#sceneTitle','#puzzleControls']
        p.locator('[data-switch="A"]').click()
        expect(p.locator('[data-light="0"]')).to_have_class('linked-light is-on')
        self.remember(chapterShell)
        p.evaluate('window.dispatchEvent(new PageTransitionEvent("pagehide",{persisted:true}));window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true}));');self.same(chapterShell);expect(p.locator('[data-light="0"]')).to_have_class('linked-light')
        p.evaluate("""()=>{
          const host=document.createElement('div');host.id='poseHarness';document.querySelector('#puzzleBody').append(host);
          const puzzle={type:'balance-pose',pose:'airplane',name:'Airplane balance',instruction:'Hold.',seated:'Hold.'},local={};
          const ctx={local:()=>local,save(){},check(){},active:()=>true,render(){host.replaceChildren();VarietyUI.render(puzzle,host,ctx);}};
          ctx.render();
        }""")
        p.locator('#poseHarness').get_by_role('button',name='Start 10 seconds',exact=True).click()
        self.remember([*chapterShell,'#puzzleBody','.pose-clock'])
        p.clock.run_for(1000);expect(p.locator('#poseHarness .pose-clock')).to_have_text('9 seconds');self.same([*chapterShell,'#puzzleBody','.pose-clock'])
        p.clock.run_for(9000);expect(p.locator('#poseHarness').get_by_role('button',name='I held the pose',exact=True)).to_be_enabled();expect(p.locator('#next')).not_to_be_visible()
        p.evaluate('document.getElementById("poseHarness")?.remove();VarietyUI.cancel();')

    def test_viewport_preserves_local_scroll_and_yields_to_new_input(self):
        p=self.page;self.open_scene(46,'homework-note')
        result=p.evaluate("""async()=>{
          const host=document.createElement('div');host.style.cssText='height:100px;overflow:auto';host.dataset.puzzleScroll='test';
          const child=document.createElement('div');child.style.height='1000px';host.append(child);document.querySelector('#puzzleBody').append(host);
          const viewport=PuzzleViewport.create(host,()=>true);host.scrollTop=80;
          // The local scroller belongs to the retained host's parent region.
          const outer=PuzzleViewport.create(host.parentElement,()=>true);
          outer.run(()=>{host.scrollTop=0});const restored=host.scrollTop;
          window.scrollTo(0,100);viewport.run(()=>window.scrollTo(0,0));
          window.dispatchEvent(new WheelEvent('wheel'));window.scrollTo(0,160);
          await new Promise(requestAnimationFrame);const after=scrollY;viewport.destroy();outer.destroy();host.remove();return{restored,after};
        }""")
        self.assertEqual(result['restored'],80);self.assertAlmostEqual(result['after'],160,delta=1)

    def test_image_and_fitting_share_source_destination_units(self):
        p=self.page
        for width,height in [(320,720),(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            for aid,sid in [(7,'pedestal'),(39,'crystal-reactor-followup-2')]:
                self.open_scene(aid,sid);mobile.settle_layout(p)
                scale=p.evaluate('()=>[document.querySelector(".image-piece svg").getScreenCTM().a,document.querySelector(".assembly-art").getScreenCTM().a]')
                self.assertAlmostEqual(*scale,delta=.02)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            self.open_scene(33,'tower-network-followup-2');mobile.settle_layout(p)
            geometry=p.evaluate("""()=>{const r=document.querySelector('[data-fit-square]'),svg=r.ownerSVGElement,board=document.querySelector('.fit-board'),cell=document.querySelector('[data-fit-cell]'),u=r.getScreenCTM().a;return{source:(Number(r.getAttribute('width'))+Number(r.getAttribute('stroke-width')))*u,target:cell.getBoundingClientRect().width,pitch:13*u,boardPitch:cell.getBoundingClientRect().width+parseFloat(getComputedStyle(board).columnGap)};}""")
            self.assertAlmostEqual(geometry['source'],geometry['target'],delta=.2)
            self.assertAlmostEqual(geometry['pitch'],geometry['boardPitch'],delta=.2)
            self.assertGreaterEqual(geometry['target'],44)
            self.assertLessEqual(p.locator('.fit-palette').evaluate('n=>n.clientHeight'),p.locator('[data-fit-piece]').first.evaluate('n=>n.offsetHeight')+1)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_image_answer_change_clears_failed_attempt_but_tool_selection_does_not(self):
        p=self.page;self.open_scene(46,'homework-note')
        p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#feedback')).not_to_be_empty()
        wrong=p.locator('#feedback').inner_text();p.locator('[data-image-piece="p1"]').click()
        expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-image-answer="pencil"]').click();expect(p.locator('#feedback')).to_be_empty()
        expect(p.locator('#next')).not_to_be_visible()
