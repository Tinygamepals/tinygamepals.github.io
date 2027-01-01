"""Phase 4 universal sizing, tablet visual optimization, and interaction polish UI checks."""
import json
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class Phase4UICorrectionsTests(unittest.TestCase):
    setUpClass = classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass = classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp = mobile.BonusMobileTests.setUp
    tearDown = mobile.BonusMobileTests.tearDown
    open_scene = mobile.BonusMobileTests.open_scene
    open_checkpoint = mobile.BonusMobileTests.open_checkpoint

    def switch_device(self, ua, width, height):
        if getattr(self, 'context', None):
            self.context.close()
        self.context = self.browser.new_context(viewport={'width': width, 'height': height}, has_touch=True)
        self.page = self.context.new_page()
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))
        self.page.add_init_script(
            f'Object.defineProperty(navigator,"userAgent",{{get:()=> {json.dumps(ua)}}});'
            'Object.defineProperty(screen,"orientation",{value:undefined});'
        )
        if ua == 'iPhone':
            # The phone host rotates a live portrait frame. Measure the actual game,
            # not the outer host; keep all existing phone/tablet assertions.
            self.page.goto(self.base+'#home', wait_until='commit')
            host = self.page.locator('iframe')
            expect(host).to_be_visible()
            self.page = host.element_handle().content_frame()
            self.page.wait_for_function('window.AdventureProgress !== undefined')

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_universal_sizing_and_overlay_layout_across_viewports(self):
        devices = [
            ('phone_portrait', 'iPhone', 390, 844),
            ('tablet_portrait', 'iPad', 820, 1180),
            ('tablet_landscape', 'iPad', 1180, 820),
        ]
        note_frames = {}
        window_frames = {}
        fit_cells = {}
        for key, ua, w, h in devices:
            self.switch_device(ua, w, h)
            p = self.page

            # 46:homework-note — shared 1:2 piece-to-frame scale, >100px scraps, stable source slots
            self.open_scene(46, 'homework-note')
            mobile.settle_layout(p)
            self.assert_no_overflow()
            note = p.evaluate('()=>({piece:document.querySelector("[data-image-piece=p1] svg").getScreenCTM().a*120,frame:document.querySelector(".fragment-frame").getScreenCTM().a*240})')
            self.assertGreater(note['piece'], 100)
            self.assertAlmostEqual(note['piece'], note['frame'] / 2, delta=0.5)
            note_frames[key] = note['frame']
            before_box = p.locator('[data-image-piece="p1"]').evaluate('n=>({w:n.offsetWidth,h:n.offsetHeight})')
            p.locator('[data-image-piece="p1"]').tap()
            p.locator('[data-image-slot="0"]').tap()
            mobile.settle_layout(p)
            expect(p.locator('[data-image-piece="p1"]')).to_have_class('secondary image-piece image-piece--placed')
            self.assertEqual(p.locator('[data-image-piece="p1"]').evaluate('n=>({w:n.offsetWidth,h:n.offsetHeight})'), before_box)
            piece = p.locator('[data-image-piece="p1"]')
            expect(piece).to_be_visible()
            expect(piece).to_be_disabled()
            expect(piece).to_have_attribute('aria-pressed', 'false')
            slot = p.locator('[data-image-slot="0"]')
            slot.tap()
            expect(slot).to_have_attribute('aria-pressed', 'true')
            expect(slot.locator('.fragment-slot-selection')).to_be_visible()
            p.locator('[data-image-action="rotate"]').tap()
            expect(slot).to_have_attribute('aria-pressed', 'true')
            p.locator('[data-image-action="remove"]').tap()
            expect(piece).to_be_enabled()
            expect(piece).to_be_visible()
            expect(slot).to_have_attribute('data-piece', '')

            # 40:rune-security-followup-2 — no 70px piece / 140px frame cap
            self.open_scene(40, 'rune-security-followup-2')
            mobile.settle_layout(p)
            self.assert_no_overflow()
            frag = p.evaluate('()=>({piece:document.querySelector("[data-image-piece=A] .image-art").getScreenCTM().a*6,frame:document.querySelector(".assembly-art").getScreenCTM().a*12})')
            self.assertGreater(frag['piece'], 100)
            self.assertAlmostEqual(frag['piece'], frag['frame'] / 2, delta=0.5)
            window_frames[key] = frag['frame']

            # 31:snow-cancel-stamp — overlay 1:1 scale parity, side-by-side 2 columns on tablet
            self.open_scene(31, 'snow-cancel-stamp')
            mobile.settle_layout(p)
            self.assert_no_overflow()
            overlay_scale = p.evaluate('()=>[document.querySelector(".overlay-piece svg").getScreenCTM().a,document.querySelector(".assembly-art").getScreenCTM().a]')
            self.assertAlmostEqual(*overlay_scale, delta=0.02)
            ys = p.locator('.overlay-piece').evaluate_all('ns=>ns.map(n=>Math.round(n.getBoundingClientRect().y))')
            self.assertEqual(len(set(ys)), 1)
            self.assertLessEqual(p.locator('.assembly-art').bounding_box()['width'],116.5)

            # 42:kingdom-split-followup-2 — tile-fit matching source square & destination cell
            self.open_scene(42, 'kingdom-split-followup-2')
            mobile.settle_layout(p)
            self.assert_no_overflow()
            fit = p.evaluate('()=>{const r=document.querySelector("[data-fit-square]"),b=document.querySelector(".fit-board"),c=document.querySelector("[data-fit-cell]"),u=r.getScreenCTM().a;return{source:(Number(r.getAttribute("width"))+Number(r.getAttribute("stroke-width")))*u,target:c.getBoundingClientRect().width,pitch:13*u,boardPitch:c.getBoundingClientRect().width+parseFloat(getComputedStyle(b).columnGap)};}')
            self.assertLess(fit['source'], fit['target'])
            self.assertAlmostEqual(fit['pitch'] / fit['source'], fit['boardPitch'] / fit['target'], delta=0.02)
            self.assertTrue(p.locator('.fit-palette').evaluate('n=>n.scrollWidth <= n.clientWidth + 1 && getComputedStyle(n).gridTemplateColumns.split(" ").length === 3'))
            fit_cells[key] = fit['target']

        for tablet_key in ('tablet_portrait', 'tablet_landscape'):
            self.assertGreater(note_frames[tablet_key], note_frames['phone_portrait'])
            self.assertGreater(window_frames[tablet_key], window_frames['phone_portrait'])
            self.assertGreaterEqual(fit_cells[tablet_key]+0.2, fit_cells['phone_portrait'])
            self.assertLessEqual(fit_cells[tablet_key], 56.5)

    def test_phase4_tablet_enlargement_and_out_of_scope_exclusions(self):
        targets = [
            (10, 'seeds', '.maze'),
            (7, 'accuse', '.count-route-board'),
            (34, 'stone-bridge-followup-1', '.score-path-board'),
            (46, 'homework-footprints', '.grid-select-svg'),
            (15, 'parts', '.route-grid-board'),
            (43, 'gingerbread-trail', '.relay-board'),
            (10, 'path', '.crossing-banks'),
            (45, 'syrup-cart', '.crossing-banks'),
            (34, 'stone-bridge-followup-2', '.sled-art'),
            (7, 'cupcakes', '.escape-scale'),
            (46, 'homework-gears', '.gear-svg'),
            (46, 'homework-bells', '.signal-lamps'),
            (45, 'syrup-energy', '.battery-grid'),
        ]
        widths = {}
        for key, ua, w, h in [('phone', 'iPhone', 390, 844), ('tab_p', 'iPad', 820, 1180), ('tab_l', 'iPad', 1180, 820)]:
            self.switch_device(ua, w, h)
            p = self.page
            widths[key] = {}
            for aid, sid, sel in targets:
                self.open_scene(aid, sid)
                mobile.settle_layout(p)
                self.assert_no_overflow()
                bw = p.locator(sel).first.bounding_box()['width']
                widths[key][(aid, sid)] = bw
                if key != 'phone':
                    self.assertGreater(bw, 380, f'{aid}:{sid} ({sel}) width on {key}')
                    self.assertGreater(bw, widths['phone'][(aid, sid)] + 30, f'{aid}:{sid} did not enlarge on {key}')

            if key != 'phone':
                # Balance parcel scale consistency between source palette and placed slot
                self.open_scene(34, 'stone-bridge-followup-2')
                mobile.settle_layout(p)
                p.locator('[data-parcel]').first.tap()
                p.locator('[data-parcel-side="L"]').tap()
                src_fs = p.locator('.parcel-piece .parcel-icon').first.evaluate('n=>parseFloat(getComputedStyle(n).fontSize)')
                dst_fs = p.locator('.parcel-slot .parcel-icon').first.evaluate('n=>parseFloat(getComputedStyle(n).fontSize)')
                self.assertAlmostEqual(src_fs, dst_fs, delta=0.5)

                # Battery cells enlarge >20px on tablet and stay uniform across all packs
                self.open_scene(45, 'syrup-energy')
                mobile.settle_layout(p)
                cell_widths = p.locator('.battery-cell').evaluate_all('ns=>ns.map(n=>Math.round(n.getBoundingClientRect().width*10)/10)')
                self.assertGreater(min(cell_widths), 20.0)
                self.assertEqual(len(set(cell_widths)), 1)

                # Out-of-scope families (memory recall, visual investigations) stay at canonical 358px
                for aid, sid in [(20, 'ghost-swap-followup-1'), (22, 'delivery-clues')]:
                    self.open_scene(aid, sid)
                    mobile.settle_layout(p)
                    self.assertAlmostEqual(p.locator('.adventure-challenge').bounding_box()['width'], 358, delta=1)

    def test_feedback_clearing_non_interrupting_parcel_select_and_orientation_state(self):
        self.switch_device('iPad', 820, 1180)
        p = self.page

        # 34:stone-bridge-followup-2: failed check -> tilt -> parcel select preserves beam & feedback -> placement clears feedback
        self.open_scene(34, 'stone-bridge-followup-2')
        p.locator('[data-parcel]').nth(0).tap()
        p.locator('[data-parcel-side="L"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        wrong = p.locator('#feedback').inner_text()
        p.evaluate('window._savedBeam = document.querySelector(".sled-beam")')
        beam_tf = p.locator('.sled-beam').evaluate('n=>n.style.transform')
        self.assertTrue(beam_tf.startswith('rotate('))
        p.locator('[data-parcel]').nth(1).tap()
        expect(p.locator('#feedback')).to_have_text(wrong)
        self.assertTrue(p.evaluate('window._savedBeam === document.querySelector(".sled-beam")'))
        self.assertEqual(p.locator('.sled-beam').evaluate('n=>n.style.transform'), beam_tf)
        p.locator('[data-parcel-side="L"]').tap()
        expect(p.locator('#feedback')).to_be_empty()

        # 45:syrup-energy: hint retains wrong feedback; answer selection clears it
        self.open_scene(45, 'syrup-energy')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        wrong_energy = p.locator('#feedback').inner_text()
        p.locator('#hint').tap()
        expect(p.locator('#feedback')).to_have_text(wrong_energy)
        p.locator('[data-subset-item="A"]').tap()
        expect(p.locator('#feedback')).to_be_empty()

        # 10:seeds: sliding move and Reset clear stale wrong feedback
        self.open_scene(10, 'seeds')
        p.locator('#puzzleControls').get_by_role('button', name='Down', exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        p.locator('#puzzleControls').get_by_role('button', name='Right', exact=True).tap()
        expect(p.locator('#feedback')).to_be_empty()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        expect(p.locator('#feedback')).to_be_empty()

        # Orientation rotation (820x1180 -> 1180x820 -> 820x1180) keeps DOM & active state intact
        for aid, sid, setup_fn, verify_fn in [
            (
                46,
                'homework-note',
                lambda: (
                    p.locator('[data-image-piece="p1"]').tap(),
                    p.locator('[data-image-slot="0"]').tap(),
                    p.locator('[data-image-answer="pencil"]').tap(),
                ),
                lambda: (
                    expect(p.locator('[data-image-piece="p1"]')).to_have_class('secondary image-piece image-piece--placed'),
                    expect(p.locator('[data-image-answer="pencil"]')).to_have_attribute('aria-pressed', 'true'),
                ),
            ),
            (
                34,
                'stone-bridge-followup-2',
                lambda: (
                    p.locator('[data-parcel]').first.tap(),
                    p.locator('[data-parcel-side="L"]').tap(),
                ),
                lambda: (
                    expect(p.locator('[data-parcel-slot="0"]')).not_to_contain_text('·'),
                ),
            ),
        ]:
            self.open_scene(aid, sid)
            setup_fn()
            p.evaluate('window._retainedPuzzleBody = document.querySelector("#puzzleBody")')
            p.set_viewport_size({'width': 1180, 'height': 820})
            mobile.settle_layout(p)
            self.assertTrue(p.evaluate('window._retainedPuzzleBody === document.querySelector("#puzzleBody")'))
            expect(p.locator('#playScreen')).to_have_attribute('data-page-layout', 'landscape')
            verify_fn()
            self.assert_no_overflow()
            p.set_viewport_size({'width': 820, 'height': 1180})
            mobile.settle_layout(p)
            self.assertTrue(p.evaluate('window._retainedPuzzleBody === document.querySelector("#puzzleBody")'))
            expect(p.locator('#playScreen')).to_have_attribute('data-page-layout', 'stacked')
            verify_fn()
            self.assert_no_overflow()


if __name__ == '__main__':
    unittest.main()
