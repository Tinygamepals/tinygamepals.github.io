"""Shared placement/sequence behavior on the sixteen approved scene presentations."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class InteractionConsistency(unittest.TestCase):
    setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp=mobile.BonusMobileTests.setUp
    tearDown=mobile.BonusMobileTests.tearDown
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    open_scene=mobile.BonusMobileTests.open_scene

    def source(self,id):return self.page.locator('[data-object-id="'+id+'"]')
    def dest(self,i):return self.page.locator('[data-destination="'+str(i)+'"]')
    def action(self,name):return self.page.get_by_role('button',name=name,exact=True)
    def cells(self):return self.page.evaluate('()=>{const s=AdventureProgress.challenge();return(s.shellCode||s.lineupPlacement||s.activityState).cells}')
    def layout(self):
        p=self.page
        self.assertTrue(p.evaluate('''()=>{const sep=document.querySelector('.interaction-separator'),note=sep.nextElementSibling,pad=note.nextElementSibling;return note.matches('.interaction-instruction')&&pad.matches('.interaction-palette')&&!!pad.nextElementSibling&&sep.compareDocumentPosition(pad)&Node.DOCUMENT_POSITION_FOLLOWING}'''))
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.assertEqual(p.locator('.interaction-palette').count(),1)
        self.assertEqual(p.locator('.puzzle-action-area').count(),1)
        expect(p.locator('#puzzleControls input')).to_have_count(0)

    def test_standard_placement_is_bidirectional_and_feedback_tracks_edits(self):
        for id,scene,items in [(12,'code',['0','2','4','6']),(27,'carnival-parade-followup-1',['Bat','Owl','Frog','Fox'])]:
            self.open_scene(id,scene);p=self.page;self.layout()
            self.assertEqual(p.locator('#puzzleControls [aria-pressed="true"]').count(),0)
            self.assertEqual(self.dest(0).inner_text(),'·')
            self.source(items[0]).tap();expect(self.source(items[0])).to_have_attribute('aria-pressed','true');self.dest(0).tap();expect(self.source(items[0])).to_be_disabled()
            self.dest(1).tap();self.source(items[1]).tap();self.assertEqual(self.cells()[:2],items[:2])
            self.source(items[2]).tap();self.dest(0).tap();expect(self.source(items[0])).to_be_enabled()
            self.dest(0).tap();self.source(items[3]).tap();expect(self.source(items[2])).to_be_enabled()
            self.dest(0).tap();self.dest(2).tap();self.assertEqual(self.cells()[2],items[3])
            self.dest(3).tap();self.dest(2).tap();self.assertEqual(self.cells()[3],items[3])
            self.dest(1).tap();self.dest(3).tap();self.assertEqual(self.cells()[1],items[3])
            self.dest(1).tap();self.action('Erase').tap();expect(self.source(items[3])).to_be_enabled();self.action('Undo').tap();self.assertEqual(self.cells()[1],items[3])
            self.action('Reset puzzle').tap();self.assertEqual(self.cells(),['']*4)
            # Wrong full submission; selection, deselection and blocked fixed/used sources do not clear it.
            for i,item in enumerate(items):self.source(item).tap();self.dest(i).tap()
            self.action('Check answer').tap();before=p.locator('#feedback').inner_text();self.assertTrue(before)
            self.dest(0).tap();self.assertEqual(p.locator('#feedback').inner_text(),before);self.dest(0).tap();self.assertEqual(p.locator('#feedback').inner_text(),before)
            self.dest(0).tap();self.dest(1).tap();expect(p.locator('#feedback')).to_have_text('')
            self.action('Reset puzzle').tap()
            answer=p.evaluate('AdventureProgress.resolved().answer')
            for i,item in enumerate(answer):self.dest(i).tap();self.source(item).tap()
            self.action('Check answer').tap();expect(p.locator('#next')).to_be_visible()

    def test_custom_assignments_preserve_art_fixed_cells_and_source_slots(self):
        cases=[(5,'rescue'),(22,'correct-deliveries'),(6,'wheel'),(43,'party'),(27,'carnival-parade'),(38,'dragon-bedrooms')]
        for id,scene in cases:
            p=self.page;data=self.open_scene(id,scene);self.layout()
            for width,height in [(390,844),(820,1180),(1180,820)]:
                p.set_viewport_size({'width':width,'height':height});self.layout()
            if data.get('spaceLayout')=='circle':expect(self.dest(0)).to_be_disabled();expect(self.source('cat')).to_have_count(0)
            fixed=data.get('fixedPlacements',{})
            for i,item in enumerate(data['answer']):
                if str(i) in fixed:continue
                rect=self.source(item).bounding_box();destination_rect=self.dest(i).bounding_box();self.dest(i).tap();self.source(item).tap();expect(self.source(item)).to_be_disabled()
                now=self.source(item).bounding_box();destination_now=self.dest(i).bounding_box();self.assertAlmostEqual(destination_rect['height'],destination_now['height'],delta=1,msg=f'{id}:{scene}:{i}');self.assertAlmostEqual(rect['width'],now['width'],delta=1);self.assertAlmostEqual(rect['height'],now['height'],delta=1)
                self.assertEqual(self.source(item).evaluate('(e)=>getComputedStyle(e).backgroundColor'),'rgb(255, 255, 255)')
                self.assertLess(self.source(item).evaluate('(e)=>Number(getComputedStyle(e.firstElementChild).opacity)'),1)
                self.assertEqual(self.source(item).get_attribute('aria-pressed'),'false')
                src=self.source(item).locator('.activity-icon').bounding_box();dst=self.dest(i).locator('.activity-icon').bounding_box();self.assertAlmostEqual(src['width'],dst['width'],delta=1);self.assertAlmostEqual(src['height'],dst['height'],delta=1)
            self.action('Undo').tap();self.assertFalse(all(self.cells()))
            i=len(data['answer'])-1;self.source(data['answer'][i]).tap();self.dest(i).tap()
            self.action('Check answer').tap();expect(p.locator('#next')).to_be_visible()
        # The mathematical triangle remains native numeric entry, not object matching.
        self.open_scene(18,'square');expect(p.locator('input[data-space]')).to_have_count(6);expect(p.locator('.interaction-palette')).to_have_count(0)

    def test_all_sequence_presentations_preserve_answers_capacity_history_and_order(self):
        cases=[(44,'spy-entrance'),(20,'ghost-mirror-followup-2'),(24,'palace-safety-order'),(5,'rainbow'),(43,'rainbow'),(6,'diary'),(44,'spy-sounds'),(27,'carnival-parade-followup-2')]
        for id,scene in cases:
            p=self.page;data=self.open_scene(id,scene);self.layout()
            shoes=data['type']=='escape-shoes';answer=p.evaluate('EscapePuzzles.shoeAnswer(AdventureProgress.resolved())') if shoes else data['answer']
            self.assertEqual(p.locator('.interaction-answers button').count(),0)
            expect(self.action('Check answer')).to_be_disabled();expect(self.action('Erase')).to_have_count(0)
            answer_area=p.locator('.interaction-answers,.interaction-custom-answer');initial_height=answer_area.bounding_box()['height']
            for i,item in enumerate(answer):
                target=self.source(item) if shoes else p.locator('[data-card-value="'+item+'"]')
                if shoes:target=p.get_by_role('button',name='↑ Up' if item=='up' else '↓ Down',exact=True)
                target.tap()
                if not shoes and not(data.get('allowRepeat') or data['interaction'].get('allowRepeat')):expect(target).to_be_disabled()
            expect(self.action('Check answer')).to_be_enabled()
            self.assertAlmostEqual(initial_height,answer_area.bounding_box()['height'],delta=1,msg=scene)
            if data.get('presentation')=='tone-pad':
                sizes=p.evaluate('''()=>[document.querySelector('.tone-pad strong'),document.querySelector('.tone-slots strong')].map(e=>getComputedStyle(e).font)''');self.assertEqual(sizes[0],sizes[1])
            if data.get('presentation')=='rainbow-bridge':
                sizes=p.evaluate('''()=>[document.querySelector('.rainbow-palette .interaction-source>span:last-child'),document.querySelector('.rainbow-slot-label')].map(e=>getComputedStyle(e).font)''');self.assertEqual(sizes[0],sizes[1])
            self.assertTrue(all(p.locator('.interaction-palette button').evaluate_all('es=>es.map(e=>e.disabled)')))
            self.action('Undo').tap();expect(self.action('Check answer')).to_be_disabled();self.action('Reset puzzle').tap();expect(self.action('Check answer')).to_be_disabled()
            if not shoes:self.assertEqual(p.locator('.interaction-empty, .rainbow-dot:has-text("·")').count(),len(answer))
            for item in answer:
                if shoes:p.get_by_role('button',name='↑ Up' if item=='up' else '↓ Down',exact=True).tap()
                else:p.locator('[data-card-value="'+item+'"]').tap()
            self.action('Check answer').tap();expect(p.locator('#next')).to_be_visible()
