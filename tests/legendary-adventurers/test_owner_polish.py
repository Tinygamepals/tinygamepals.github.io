"""Focused shared-control and authored puzzle checks for the owner polish bundle."""
import os
from pathlib import Path
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class OwnerPolishUI(unittest.TestCase):
    setUpClass = classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass = classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp = mobile.BonusMobileTests.setUp
    tearDown = mobile.BonusMobileTests.tearDown
    open_scene = mobile.BonusMobileTests.open_scene
    open_checkpoint = mobile.BonusMobileTests.open_checkpoint

    def capture(self, name):
        directory = os.environ.get('OWNER_POLISH_SCREENSHOTS')
        if directory:
            Path(directory).mkdir(parents=True, exist_ok=True)
            self.page.screenshot(path=str(Path(directory) / (name + '.png')), full_page=True)

    def test_shared_question_order_colors_and_responsive_assignments(self):
        p = self.page
        for width, height in [(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            self.open_scene(5,'diary')
            question = p.locator('.evidence-question')
            expect(question).to_contain_text('What most likely happened')
            self.assertGreater(question.bounding_box()['y'],p.locator('.reasoning-facts').bounding_box()['y'])
            self.assertEqual(p.locator('.choice').first.evaluate('(b)=>getComputedStyle(b).color'),'rgb(24, 61, 72)')
            self.capture(f'diary-{width}')
            self.open_scene(22,'correct-deliveries')
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            palette=p.locator('.assignment-palette')
            placements=p.locator('.assignment-placement')
            self.assertEqual(palette.evaluate('(e)=>getComputedStyle(e).gridTemplateColumns'),placements.evaluate('(e)=>getComputedStyle(e).gridTemplateColumns'))
            label_font='e=>{const s=getComputedStyle(e);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight]}'
            self.assertEqual(palette.locator('button > span:last-child').first.evaluate(label_font),placements.locator('.assignment-customer').first.evaluate(label_font))
            self.assertNotIn('Empty',p.locator('#puzzleControls').inner_text())
            self.capture(f'assignment-{width}')

    def test_route_history_and_piano_whole_answer_validation(self):
        p=self.page
        self.open_scene(7,'piano')
        expect(p.locator('.bell-keys button')).to_have_count(6)
        data=p.evaluate('AdventureProgress.resolved()')
        p.locator('[data-switch-toggle]').first.tap()
        p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_hidden()
        p.get_by_role('button',name='Reset puzzle',exact=True).tap()
        for key in data['answerSet']:p.locator(f'[data-switch-toggle="{key}"]').tap()
        self.capture('piano-phone')
        p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.open_scene(7,'accuse')
        expect(p.locator('.count-route-board')).to_have_attribute('aria-label', 'Visited-room clues. Rows from top to bottom: 4, 2, 3, 3, 1. Columns from left to right: 1, 1, 3, 4, 4. Diamond: row 1, column 1. Door: row 5, column 5.')
        for step in ['Right','Right','Right']:
            p.get_by_role('button',name=step,exact=True).tap()
        mobile.refresh_puzzle(p)
        expect(p.locator('.route-room.is-visited')).to_have_count(4)
        p.get_by_role('button',name='Undo',exact=True).tap()
        expect(p.locator('.route-room.is-visited')).to_have_count(3)
        p.get_by_role('button',name='Right',exact=True).tap()
        for step in ['Down','Right','Down','Left','Left','Down','Right','Right','Down']:
            p.get_by_role('button',name=step,exact=True).tap()
        self.capture('route-phone')
        p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.reload()
        expect(p.locator('#next')).to_be_visible()

    def test_inspection_white_history_and_selected_state(self):
        p=self.page
        self.open_scene(22,'delivery-clues')
        first=p.locator('[data-inspect]').nth(0);second=p.locator('[data-inspect]').nth(1)
        self.assertEqual(p.locator('.inspection-question').first.evaluate('(e)=>getComputedStyle(e).fontWeight'),'400')
        labels=p.locator('.inspection-choices .choice-label')
        expect(labels).to_have_text(['Red shed','Green shed','Blue shed'])
        self.assertEqual(labels.evaluate_all('(els)=>els.map(e=>getComputedStyle(e).fontWeight)'),['700']*3)
        expect(first.locator('span:not(.activity-icon,.inspection-check)')).to_have_css('font-weight','400')
        first_id=first.get_attribute('data-inspect');second_id=second.get_attribute('data-inspect')
        first.tap();second.tap()
        first=p.locator(f'[data-inspect="{first_id}"]');second=p.locator(f'[data-inspect="{second_id}"]')
        expect(first).to_have_css('background-color','rgb(255, 255, 255)')
        expect(second).to_have_css('background-color','rgb(213, 235, 223)')
        expect(first.locator('.inspection-check')).to_have_text('✓')
        mobile.refresh_puzzle(p);expect(second).to_have_attribute('aria-pressed','true')
        self.capture('inspection-phone')

    def test_listening_is_inspection_evidence_on_first_submit(self):
        p=self.page
        # Simulate successful platform speech events, not a direct mutation of puzzle state.
        p.add_init_script("""Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
            speaking:false,pending:false,paused:false,getVoices:()=>[],cancel(){},
            addEventListener(){},removeEventListener(){},speak(u){u.onstart?.();u.onend?.();}
        }});window.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};""")
        self.open_scene(44,'spy-investigation')
        p.locator('[data-listening-play="w1"]').tap()
        p.locator('[data-listening-play="w2"]').tap()
        p.locator('[data-evidence-choice="fox"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
