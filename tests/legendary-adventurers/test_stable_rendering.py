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
        cases=[(39,'crystal-reactor-followup-1','[data-action="tool-A"]','[data-action="cell-0"]'),(38,'dragon-trade-followup-2','[data-switch]','[data-switch]'),(22,'delivery-clues','[data-inspect]','[data-inspect]'),(43,'gingerbread-trail','[data-mirror]','[data-mirror]'),(45,'syrup-pipes','[data-pipe-tile]','[data-pipe-tile]')]
        for aid,sid,first,second in cases:
            self.open_scene(aid,sid);shell=['#storyText','#sceneTitle','#puzzleBody','#puzzleListening','#hintArea'];self.remember(shell)
            p.locator(first).first.evaluate('n=>n.click()');p.locator(second).first.evaluate('n=>n.click()');self.same(shell)
            expect(p.locator(first).first).to_be_visible()
            p.reload();expect(p.locator('#puzzleBody')).to_be_visible()
    def test_numeric_input_caret_feedback_hint_and_solved_shell(self):
        p=self.page;self.open_scene(38,'dragon-hiding-clues');shell=['#storyText','#puzzleBody','#hintArea'];self.remember(shell)
        p.evaluate('window.SpeechSynthesisUtterance=function(t){this.text=t};window.speechCancelCount=0;Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{speaking:true,cancel(){window.speechCancelCount++;},speak(){}}});')
        p.locator('#cubeTotal').fill('1234');p.locator('#cubeTotal').evaluate('n=>{n.focus();n.setSelectionRange(1,3)}');p.locator('[data-action="view-right"]').evaluate('n=>n.click()');self.same(shell);expect(p.locator('#cubeTotal')).to_be_focused();self.assertEqual(p.locator('#cubeTotal').evaluate('n=>[n.selectionStart,n.selectionEnd]'),[1,3]);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        p.get_by_role('button',name='Check answer',exact=True).evaluate('n=>n.click()');self.same(shell);wrong=p.locator('#feedback').inner_text();p.locator('#hint').evaluate('n=>n.click()');self.assertEqual(p.locator('#feedback').inner_text(),wrong);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        p.locator('#cubeTotal').fill('123');expect(p.locator('#feedback')).to_be_empty()
        p.get_by_role('button',name='Reset puzzle',exact=True).evaluate('n=>n.click()');self.same(shell);self.assertEqual(p.evaluate('window.speechCancelCount'),0)
        for action in ['cube-plus','cube-plus']:p.locator('[data-action="'+action+'"]').evaluate('n=>n.click()')
        p.locator('#cubeTotal').fill('12');p.get_by_role('button',name='Check answer',exact=True).evaluate('n=>n.click()');expect(p.locator('#next')).to_be_visible();self.same(shell)
        p.locator('#next').click();expect(p.locator('#sceneTitle')).not_to_have_text('Pipkin’s Secret Hideout');self.assertEqual(p.evaluate('scrollY'),0);self.assertGreater(p.evaluate('window.speechCancelCount'),0)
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

    def test_image_matching_scale_and_fitting_miniature_proportions(self):
        p=self.page
        for width,height in [(320,720),(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            for aid,sid in [(7,'pedestal'),(39,'crystal-reactor-followup-2')]:
                self.open_scene(aid,sid);mobile.settle_layout(p)
                # Overlay sheets use direct per-sheet controls, not selectable image-piece buttons.
                source=p.locator('.image-piece svg, .overlay-piece svg').first
                expect(source).to_be_visible()
                expect(p.locator('.assembly-art')).to_be_visible()
                scale=p.evaluate('()=>[document.querySelector(".image-piece svg, .overlay-piece svg").getScreenCTM().a,document.querySelector(".assembly-art").getScreenCTM().a]')
                self.assertAlmostEqual(*scale,delta=.02)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            self.open_scene(42,'kingdom-split-followup-2');mobile.settle_layout(p)
            geometry=p.evaluate("""()=>{const r=document.querySelector('[data-fit-square]'),svg=r.ownerSVGElement,board=document.querySelector('.fit-board'),cell=document.querySelector('[data-fit-cell]'),u=r.getScreenCTM().a;return{source:(Number(r.getAttribute('width'))+Number(r.getAttribute('stroke-width')))*u,target:cell.getBoundingClientRect().width,pitch:13*u,boardPitch:cell.getBoundingClientRect().width+parseFloat(getComputedStyle(board).columnGap)};}""")
            self.assertLess(geometry['source'], geometry['target'])
            self.assertAlmostEqual(geometry['pitch'] / geometry['source'], geometry['boardPitch'] / geometry['target'], delta=.02)
            self.assertGreaterEqual(geometry['target'],44)
            self.assertTrue(p.locator('.fit-palette').evaluate('n=>n.scrollWidth <= n.clientWidth + 1 && getComputedStyle(n).gridTemplateColumns.split(" ").length === 3'))
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_image_answer_change_clears_failed_attempt_but_tool_selection_does_not(self):
        p=self.page;self.open_scene(46,'homework-note')
        p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#feedback')).not_to_be_empty()
        wrong=p.locator('#feedback').inner_text();p.locator('[data-image-piece="p1"]').click()
        expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-image-answer="pencil"]').click();expect(p.locator('#feedback')).to_be_empty()
        expect(p.locator('#next')).not_to_be_visible()

    def test_placed_piece_selection_across_placement_activities(self):
        p=self.page
        # 46:homework-note — placed piece keeps inset selection border without shifting geometry or rebuilding palette
        self.open_scene(46,'homework-note');mobile.settle_layout(p)
        p.locator('[data-image-piece="p1"]').tap()
        p.locator('[data-image-slot="0"]').tap();mobile.settle_layout(p)
        slot0=p.locator('[data-image-slot="0"]');sel0=slot0.locator('.fragment-slot-selection')
        expect(slot0).to_have_attribute('aria-pressed','false');expect(sel0).to_be_hidden()
        box_before=slot0.bounding_box();clips=p.locator('.image-palette clipPath').evaluate_all('ns=>ns.map(n=>n.id)')
        slot0.tap();mobile.settle_layout(p)
        expect(slot0).to_have_attribute('aria-pressed','true');expect(sel0).to_be_visible()
        expect(p.locator('[data-image-piece="p1"]')).to_have_attribute('aria-pressed','false')
        expect(p.locator('.fragment-frame [aria-pressed="true"]')).to_have_count(1)
        self.assertEqual(p.locator('.image-palette clipPath').evaluate_all('ns=>ns.map(n=>n.id)'),clips)
        self.assertEqual(slot0.bounding_box(),box_before)
        self.assertEqual(sel0.evaluate('n=>getComputedStyle(n).stroke'),'rgb(21, 107, 93)')
        # Selecting another piece clears placed highlight locally without rebuild
        p.locator('[data-image-piece="p2"]').tap();mobile.settle_layout(p)
        expect(slot0).to_have_attribute('aria-pressed','false');expect(sel0).to_be_hidden()
        expect(p.locator('[data-image-piece="p2"]')).to_have_attribute('aria-pressed','true')
        self.assertEqual(p.locator('.image-palette clipPath').evaluate_all('ns=>ns.map(n=>n.id)'),clips)
        # Place p2 in slot 1 (clearing selection), re-select slot 0 (p1), rotate, relocate to slot 2, remove, then undo
        slot1=p.locator('[data-image-slot="1"]');slot2=p.locator('[data-image-slot="2"]')
        slot1.tap()
        slot0.tap();expect(slot0).to_have_attribute('aria-pressed','true')
        p.locator('[data-image-action="rotate"]').tap()
        expect(slot0).to_have_attribute('aria-pressed','true');expect(slot0.locator('.fragment-slot-selection')).to_be_visible()
        slot2.tap();expect(slot0).to_have_attribute('aria-pressed','false');expect(slot2).to_have_attribute('aria-pressed','false')
        slot2.tap();expect(slot2).to_have_attribute('aria-pressed','true')
        p.locator('[data-image-action="remove"]').tap()
        expect(slot2).to_have_attribute('aria-pressed','false')
        expect(p.locator('[data-image-piece="p1"]')).to_be_visible()
        expect(p.locator('[data-image-piece="p1"]')).to_have_attribute('aria-pressed','true')
        p.get_by_role('button',name='Undo',exact=True).tap()
        expect(slot2).to_have_attribute('aria-pressed','true')

        # 40:rune-security-followup-2 — non-note fragment assembly highlights placed frame slot and syncs with palette
        self.open_scene(40,'rune-security-followup-2');mobile.settle_layout(p)
        p.locator('[data-image-piece="A"]').tap()
        f_slot0=p.locator('[data-image-slot="0"]')
        f_slot0.tap()
        expect(p.locator('[data-image-piece="A"]')).to_be_disabled()
        expect(f_slot0).to_have_attribute('aria-pressed','false')
        f_slot0.tap()
        expect(f_slot0).to_have_attribute('aria-pressed','true')
        expect(f_slot0.locator('.fragment-slot-selection')).to_be_visible()
        p.locator('[data-image-piece="B"]').tap()
        expect(f_slot0).to_have_attribute('aria-pressed','false')
        expect(f_slot0.locator('.fragment-slot-selection')).to_be_hidden()

        # 20:ghost-swap — seat placement highlights selected seated animal only on its destination seat
        self.open_scene(20,'ghost-swap');mobile.settle_layout(p)
        animal=p.locator('.seat-animal').first;name=animal.get_attribute('data-seat-animal')
        animal.tap();p.locator('[data-action="seat-0"]').tap()
        expect(p.locator('[data-action="seat-0"]')).to_have_attribute('aria-pressed','false')
        p.locator('[data-action="seat-0"]').tap()
        expect(p.locator('[data-action="seat-0"]')).to_have_attribute('aria-pressed','true')
        expect(p.locator(f'[data-seat-animal="{name}"]')).to_have_attribute('aria-pressed','false')
        expect(p.locator('#puzzleBody [aria-pressed="true"]')).to_have_count(1)
        p.locator('[data-action="seat-0"]').tap()
        expect(p.locator('[data-action="seat-0"]')).to_have_attribute('aria-pressed','false')

        # 34:stone-bridge-followup-2 — balance parcel selection syncs across palette and placed slots without rebuilding beam
        self.open_scene(34,'stone-bridge-followup-2');mobile.settle_layout(p)
        p.locator('[data-parcel]').nth(0).tap();p.locator('[data-parcel-side="L"]').tap()
        p.locator('[data-parcel-slot="0"]').tap()
        p.evaluate('window._beam = document.querySelector(".sled-beam")')
        expect(p.locator('[data-parcel-slot="0"]')).to_have_attribute('aria-pressed','true')
        p.locator('[data-parcel]').nth(1).tap()
        expect(p.locator('[data-parcel-slot="0"]')).to_have_attribute('aria-pressed','false')
        expect(p.locator('[data-parcel]').nth(1)).to_have_attribute('aria-pressed','true')
        self.assertTrue(p.evaluate('window._beam === document.querySelector(".sled-beam")'))

    def test_feedback_clearing_and_retention_consistency(self):
        p=self.page
        # 46:homework-note — retain on tool selection, placed-piece selection & no-op Reset; clear on answer-changing Undo/Reset
        self.open_scene(46,'homework-note')
        p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#feedback')).not_to_be_empty()
        wrong=p.locator('#feedback').inner_text()
        p.get_by_role('button',name='Reset puzzle',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-image-piece="p1"]').click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-image-slot="0"]').evaluate('n=>n.dispatchEvent(new MouseEvent("click",{bubbles:true}))')
        expect(p.locator('#feedback')).to_be_empty()
        p.get_by_role('button',name='Check answer',exact=True).click();wrong=p.locator('#feedback').inner_text()
        p.locator('[data-image-slot="0"]').evaluate('n=>n.dispatchEvent(new MouseEvent("click",{bubbles:true}))')
        expect(p.locator('#feedback')).to_have_text(wrong)
        p.get_by_role('button',name='Undo',exact=True).click();expect(p.locator('#feedback')).to_be_empty()

        # 42:kingdom-split-followup-2 (tile-fit) — retain on tool/rotate/blocked paint/no-op reset; clear on real paint/undo/reset
        self.open_scene(42,'kingdom-split-followup-2')
        p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#feedback')).not_to_be_empty()
        wrong=p.locator('#feedback').inner_text()
        p.get_by_role('button',name='Reset puzzle',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-fit-piece]').nth(0).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.get_by_role('button',name='Rotate',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('[data-fit-cell="0"]').click();expect(p.locator('#feedback')).to_be_empty()
        p.get_by_role('button',name='Check answer',exact=True).click();wrong=p.locator('#feedback').inner_text()
        # Tapping cell 0 with piece 1 selected is blocked ("belongs to piece ...") and leaves cells unchanged
        p.locator('[data-fit-piece]').nth(1).click();p.locator('[data-fit-cell="0"]').click()
        expect(p.locator('#feedback')).to_have_text(wrong)
        p.get_by_role('button',name='Undo',exact=True).click();expect(p.locator('#feedback')).to_be_empty()

        # 46:homework-bells (periodic-sync) — retain on preview Next beat / Reset preview / no-op Reset; clear on prediction change
        self.open_scene(46,'homework-bells')
        p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#feedback')).not_to_be_empty()
        wrong=p.locator('#feedback').inner_text()
        p.get_by_role('button',name='Next beat',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.get_by_role('button',name='Reset preview',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.get_by_role('button',name='Reset puzzle',exact=True).click();expect(p.locator('#feedback')).to_have_text(wrong)
        p.locator('#signalPrediction').fill('12');expect(p.locator('#feedback')).to_be_empty()
