"""Focused Phase 2 mechanics and mobile presentation contracts."""
import unittest
from pathlib import Path
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class PhaseTwoUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def check(self):self.page.get_by_role('button',name='Check answer',exact=True).click()
    def plan(self,name):
        for action in mobile.PLANS[name]:
            if action.startswith('total-answer-'):self.page.locator('#cubeTotal').fill(action[13:])
            else:self.page.locator('[data-action="'+action+'"]').click()
    def test_fixed_domino_chains_hide_turn_control(self):
        p=self.page
        for aid,sid,room,count in [(11,'welcome','ice-bridge-chain',4),(34,'stone-bridge','stone-bridge',5),(27,'clock-password','clock-chain',5)]:
            self.open_scene(aid,sid)
            expect(p.locator('[data-action="turn-link"]')).to_have_count(0)
            expect(p.locator('.domino-palette button')).to_have_count(count)
            p.locator('[data-action="stone-0"]').click()
            expect(p.locator('[data-action="turn-link"]')).to_have_count(0)
            expect(p.locator('[data-action="connect-link"]')).to_have_count(0)
            expect(p.locator('[data-action="stone-0"]')).to_be_disabled()
            p.locator('[data-ui-action="undo"]').click()
            expect(p.locator('[data-action="stone-0"]')).to_be_enabled()
            self.plan(room)
            self.check()
            expect(p.locator('#next')).to_be_visible()
    def test_replacement_boards_relay_and_saved_attempts(self):
        p=self.page
        for aid,sid,room in [(27,'clock-password','clock-chain'),(38,'dragon-hiding-clues','pipkin-hideout'),(46,'homework-investigation','homework-traffic')]:
            self.open_scene(aid,sid);self.check();expect(p.locator('#next')).not_to_be_visible();
            if room=='homework-traffic':
                node=p.get_by_role('button',name='Lane A: unpainted. Paint with red',exact=True);node.focus();node.press('Enter');expect(p.locator('[data-action="node-0"]')).to_have_attribute('aria-label','Lane A: red. Paint with red');p.get_by_role('button',name='Undo',exact=True).click()
            self.plan(room);mobile.refresh_puzzle(p);self.check();expect(p.locator('#next')).to_be_visible()
        self.open_scene(43,'gingerbread-trail');p.emulate_media(reduced_motion='reduce');p.get_by_role('button',name='Test beam',exact=True).click();expect(p.locator('#next')).not_to_be_visible()
        for i in [0,2]:p.locator('[data-mirror="'+str(i)+'"]').click()
        p.get_by_role('button',name='Test beam',exact=True).click();expect(p.locator('#next')).to_be_visible()
    def test_discoveries_gate_correct_suspect_without_exposing_unseen_evidence(self):
        p=self.page;self.open_scene(8,'wizard');expect(p.locator('.inspection-evidence')).to_have_count(0);p.locator('[data-evidence-choice="quill"]').click();self.check();expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#feedback')).to_have_text('Inspect more evidence before deciding.')
        for id in ['mask','feather']:p.locator('[data-inspect="'+id+'"]').click()
        self.check();expect(p.locator('#next')).not_to_be_visible();expect(p.locator('.inspection-evidence')).to_have_count(1)
        mobile.refresh_puzzle(p);expect(p.locator('[data-evidence-choice="quill"]')).to_have_attribute('aria-pressed','true');p.locator('[data-inspect="passage"]').click();self.check();expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-inspect="records"]').click();self.check();expect(p.locator('#next')).to_be_visible()
    def test_note_requires_construction_and_preserves_placed_piece_geometry(self):
        p=self.page;self.open_scene(46,'homework-note');expect(p.locator('.image-piece')).to_have_count(6);expect(p.locator('[data-image-slot]')).to_have_count(4);p.locator('[data-image-answer="pencil"]').click();self.check();expect(p.locator('#next')).not_to_be_visible()
        mobile.solve_note(p);mobile.refresh_puzzle(p);expect(p.locator('.image-piece--placed')).to_have_count(4);expect(p.locator('.image-piece--placed').first).to_be_disabled();self.check();expect(p.locator('#next')).to_be_visible()
    def test_inverse_gear_preview_is_neutral_and_preserves_answers(self):
        p=self.page;p.clock.install();self.open_scene(15,'reverse-gears')
        p.locator('#gearTurns').fill('6')
        p.locator('[data-gear-direction="counterclockwise"]').click()
        rotors=p.locator('.gear-svg g[transform^="rotate"]')
        before=rotors.evaluate_all('es=>es.map(e=>Number(e.getAttribute("transform").slice(7,-1)))')
        p.get_by_role('button',name='Turn A once',exact=True).click()
        p.clock.run_for(700)
        middle=rotors.evaluate_all('es=>es.map(e=>Number(e.getAttribute("transform").slice(7,-1)))')
        self.assertGreater(middle[0],before[0])
        self.assertLess(middle[1],before[1])
        p.get_by_role('button',name='Reset preview',exact=True).click()
        expect(p.locator('#gearTurns')).to_have_value('6')
        expect(p.locator('[data-gear-direction="counterclockwise"]')).to_have_attribute('aria-pressed','true')
        self.check();expect(p.locator('#next')).to_be_visible()

    def test_gear_preview_moves_continuously_and_reset_preserves_fields(self):
        p=self.page;p.clock.install();self.open_scene(46,'homework-gears');p.locator('[data-gear-teeth="A"]').fill('6');p.locator('[data-gear-teeth="B"]').fill('9');p.locator('#gearTurns').fill('2');p.locator('[data-gear-direction="counterclockwise"]').click()
        rotors=p.locator('.gear-svg g[transform^="rotate"]');before=rotors.evaluate_all('es=>es.map(e=>e.getAttribute("transform"))');p.get_by_role('button',name='Turn A once',exact=True).click();p.clock.run_for(700);middle=rotors.evaluate_all('es=>es.map(e=>e.getAttribute("transform"))');self.assertNotEqual(before,middle);expect(p.get_by_role('button',name='Turn A once',exact=True)).to_be_disabled();p.get_by_role('button',name='Reset preview',exact=True).click();expect(p.locator('#gearTurns')).to_have_value('2');expect(p.locator('[data-gear-teeth="B"]')).to_have_value('9');self.check();expect(p.locator('#next')).to_be_visible()
    def test_seat_placement_move_swap_remove_undo_and_reload(self):
        p=self.page;self.open_scene(20,'ghost-swap');p.locator('[data-seat-animal="Bat"]').click();p.locator('[data-action="seat-0"]').click();expect(p.locator('[data-seat-animal="Bat"]')).to_be_disabled();p.locator('[data-seat-animal="Cat"]').click();p.locator('[data-action="seat-1"]').click();p.locator('[data-action="seat-0"]').click();p.locator('[data-action="seat-1"]').click();self.assertEqual(p.evaluate('AdventureProgress.challenge().board.state.order[:2]'.replace('[:2]','.slice(0,2)')),['Cat','Bat']);p.get_by_role('button',name='Undo',exact=True).click();mobile.refresh_puzzle(p);expect(p.locator('[data-action="seat-0"]')).to_contain_text('Bat');p.get_by_role('button',name='Reset puzzle',exact=True).click();self.plan('ghost-swap');self.check();expect(p.locator('#next')).to_be_visible()
    def test_compact_block_family_geometry(self):
        p=self.page
        photos=[(24,'sky-castle'),(24,'temple-blocks'),(34,'bridge-support'),(33,'airship-platform-supports')]
        repairs=[(38,'dragon-hiding-clues'),(8,'together')]
        for width,height in [(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            for aid,sid in photos:
                self.open_scene(aid,sid);mobile.settle_layout(p)
                grids=p.locator('.block-photo-grids .bonus-board')
                expect(grids).to_have_count(2)
                first,second=[grids.nth(i).bounding_box() for i in range(2)]
                self.assertAlmostEqual(first['width'],140,delta=1)
                self.assertAlmostEqual(second['width'],140,delta=1)
                self.assertAlmostEqual(first['y'],second['y'],delta=1)
                self.assertGreater(second['x'],first['x']+first['width'])
                cell=grids.nth(1).locator('.bonus-cell').first
                self.assertAlmostEqual(cell.bounding_box()['width'],44,delta=1)
                self.assertAlmostEqual(cell.bounding_box()['height'],44,delta=1)
                model=p.locator('.block-photo-model svg')
                self.assertGreater(model.bounding_box()['width'],260)
                expect(model).to_have_attribute('viewBox','0 0 360 320')
                expect(model).to_have_attribute('data-turn','0')
                expect(model.locator('.support-marker')).to_have_count(0)
                expect(p.locator('.block-photo-model [data-orientation]')).to_have_count(2)
                expect(p.locator('.block-photo-model polygon').first).to_be_visible()
                expect(p.locator('.block-photo-grids section').first.locator('.block-photo-direction')).to_have_text(['Back','Front'])
                self.assertGreaterEqual(second['x']-first['x']-first['width'],11)
                cell.click();expect(cell).to_have_attribute('aria-pressed','true')
                controls=p.locator('.support-edit-controls:has([data-view-turn])')
                expect(controls).to_have_count(1)
                bar=controls.bounding_box()
                left,right=[controls.locator('[data-action="view-'+side+'"]').bounding_box() for side in ['left','right']]
                self.assertAlmostEqual((left['x']+right['x']+right['width'])/2,bar['x']+bar['width']/2,delta=2)
                plan_text=grids.nth(0).inner_text()
                p.locator('[data-action="view-right"]').click()
                expect(model).to_have_attribute('data-turn','1')
                expect(model.locator('[data-orientation="right"]')).to_have_count(1)
                expect(cell).to_have_attribute('aria-pressed','true')
                self.assertEqual(grids.nth(0).inner_text(),plan_text)
                p.locator('[data-action="view-left"]').click()
                expect(model).to_have_attribute('data-turn','0')
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            for aid,sid in repairs:
                self.open_scene(aid,sid);mobile.settle_layout(p)
                controls=p.locator('.support-edit-controls:has([data-view-turn])')
                expect(controls).to_have_count(1)
                bar=controls.bounding_box()
                left,right=[controls.locator('[data-action="view-'+side+'"]').bounding_box() for side in ['left','right']]
                self.assertAlmostEqual((left['x']+right['x']+right['width'])/2,bar['x']+bar['width']/2,delta=2)
                models=p.locator('.bonus-support-models .support-model')
                expect(models).to_have_count(2)
                first,second=[models.nth(i).bounding_box() for i in range(2)]
                self.assertGreater(first['width'],160)
                self.assertAlmostEqual(first['width'],second['width'],delta=1)
                self.assertAlmostEqual(first['x'],second['x'],delta=1)
                self.assertGreaterEqual(second['y'],first['y']+first['height'])
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

    def test_same_mobile_card_geometry_on_larger_screens(self):
        p=self.page
        scenes=[(45,'syrup-pipes'),(42,'kingdom-split-followup-2'),(27,'carnival-parade'),(7,'piano'),(7,'pedestal'),(46,'homework-note'),(31,'frost-fold'),(24,'temple-blocks'),(38,'dragon-hiding-clues'),(22,'correct-deliveries')]
        wide={(42,'kingdom-split-followup-2'),(7,'pedestal'),(46,'homework-note')}
        for aid,sid in scenes:
            geometry=[]
            for width,height in [(390,844),(820,1180),(1180,820)]:
                p.set_viewport_size({'width':width,'height':height});self.open_scene(aid,sid);mobile.settle_layout(p)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'),(width,aid,sid))
                card_w=p.locator('.adventure-challenge').bounding_box()['width']
                if width==390 or (aid,sid) not in wide:
                    self.assertAlmostEqual(card_w,358,delta=1)
                elif width==820:
                    self.assertGreater(card_w,430);self.assertLessEqual(card_w,581)
                else:
                    self.assertAlmostEqual(card_w,580,delta=1)
                geometry.append(p.locator('#puzzleControls').evaluate('(n)=>({w:n.getBoundingClientRect().width,font:getComputedStyle(n).fontSize})'))
            if (aid,sid) in wide:
                self.assertEqual(geometry[0]['font'],geometry[1]['font']);self.assertEqual(geometry[0]['font'],geometry[2]['font'])
                self.assertLess(geometry[0]['w'],geometry[1]['w']);self.assertLess(geometry[1]['w'],geometry[2]['w'])
            else:
                self.assertEqual(geometry[0],geometry[1]);self.assertEqual(geometry[0],geometry[2])
