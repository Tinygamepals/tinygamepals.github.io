"""Ordinary puzzle content inherits panel tokens; semantic controls keep their shared style."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class TypographyInheritance(unittest.TestCase):
    setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp=mobile.BonusMobileTests.setUp
    tearDown=mobile.BonusMobileTests.tearDown
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    open_scene=mobile.BonusMobileTests.open_scene

    def typography(self,selector):
        return self.page.locator(selector).first.evaluate('e=>{const s=getComputedStyle(e);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight]}')

    def test_prose_clues_hints_and_unclassified_text_inherit_without_selector_lists(self):
        p=self.page
        for ident,scene,selector in [(12,'code','.reasoning-facts li'),(27,'carnival-parade-followup-1','.interaction-instruction'),(38,'dragon-hiding-clues','.support-instructions'),(38,'dragon-bedrooms','.interaction-instruction')]:
            self.open_scene(ident,scene)
            for width,height in [(390,844),(820,1180)]:
                p.set_viewport_size({'width':width,'height':height})
                body=self.typography('.adventure-challenge')
                self.assertEqual(body,self.typography('.story-text'))
                self.assertEqual(body,self.typography(selector))
                self.assertAlmostEqual(float(body[3][:-2])/float(body[1][:-2]),1.65,places=2)
            # This new, unnamed descendant must work without any stylesheet entry or class list.
            p.evaluate('''()=>{const panel=document.querySelector('.adventure-challenge'),section=document.createElement('section');section.dataset.typographyProbe='';section.innerHTML='<div><p>New instructions inherit naturally.</p><ul><li>A new clue.</li></ul><table><tbody><tr><td>A new record.</td></tr></tbody></table></div>';document.querySelector('#puzzleBody').append(section);panel.style.setProperty('--adventure-body-size','20px');panel.style.setProperty('--adventure-body-weight','500');panel.style.setProperty('--adventure-body-leading','1.9');}''')
            expected=self.typography('.adventure-challenge')
            self.assertEqual(expected[1:],['20px','500','38px'])
            for tag in ['p','li','td']:self.assertEqual(expected,self.typography('[data-typography-probe] '+tag))
            p.evaluate('''()=>{const panel=document.querySelector('.adventure-challenge');for(const prop of ['--adventure-body-size','--adventure-body-weight','--adventure-body-leading'])panel.style.removeProperty(prop);}''')
            p.locator('#hint').click();self.assertEqual(self.typography('.adventure-challenge'),self.typography('#hintArea p'))
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

    def test_inspection_heading_consolidation_and_control_emphasis_remain_distinct(self):
        p=self.page;self.open_scene(22,'delivery-clues')
        p.locator('[data-inspect]').first.click()
        body=self.typography('.adventure-challenge');heading=self.typography('.inspection-evidence h3')
        self.assertEqual(heading[:2]+heading[3:],body[:2]+body[3:]);self.assertEqual(heading[2],'700')
        evidence=p.locator('.inspection-evidence p').first
        expect(evidence).to_be_visible();self.assertEqual(body,evidence.evaluate('e=>{const s=getComputedStyle(e);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight]}'))
        self.open_scene(12,'code')
        button=self.typography('[data-ui-action="check"]');title=self.typography('#sceneTitle')
        p.evaluate("document.querySelector('.adventure-challenge').style.setProperty('--adventure-body-leading','2')")
        self.assertEqual(button,self.typography('[data-ui-action="check"]'));self.assertEqual(title,self.typography('#sceneTitle'))
        self.assertEqual(button[2],'700');self.assertEqual(title[2],'800')

    def test_map_note_keeps_non_puzzle_spacing_while_inheriting_inside_puzzles(self):
        p=self.page;p.goto(self.base+'#map')
        outside=p.locator('#chooseScreen .map-note').first.evaluate('e=>{const s=getComputedStyle(e);return [parseFloat(s.fontSize),parseFloat(s.lineHeight),parseFloat(getComputedStyle(document.documentElement).fontSize)]}')
        self.assertAlmostEqual(outside[0]/outside[2],0.9,places=2)
        self.assertAlmostEqual(outside[1]/outside[0],1.6,places=2)
        self.open_scene(11,'cocoa')
        p.evaluate('''()=>{const n=document.createElement('p');n.className='map-note';n.dataset.mapNoteProbe='';n.textContent='Inherited puzzle note.';document.querySelector('#puzzleBody').append(n);}''')
        self.assertEqual(self.typography('.adventure-challenge'),self.typography('[data-map-note-probe]'))
        self.open_scene(24,'temple-blocks')
        caption=p.locator('.block-photo-grids .map-note').first.evaluate('e=>parseFloat(getComputedStyle(e).fontSize)/parseFloat(getComputedStyle(document.documentElement).fontSize)')
        self.assertAlmostEqual(caption,0.75,places=2)
