import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class ExpandedRedesignUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    open_checkpoint = mobile.BonusMobileTests.open_checkpoint
    open_scene = mobile.BonusMobileTests.open_scene
    solve = mobile.BonusMobileTests.solve

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def check_viewports(self, aid, sid):
        p = self.page
        for vw, vh in [(390, 844), (820, 1180), (1180, 820)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            self.open_scene(aid, sid)
            mobile.settle_layout(p)
            self.assert_no_overflow()
        p.set_viewport_size({'width': 390, 'height': 844})

    def test_tile_fit_shared_compact_scale_and_rotation(self):
        p = self.page
        for aid, sid, cols in [(19, 'rune-floor', 3), (42, 'kingdom-split-followup-2', 5)]:
            for vw, vh in [(320, 700), (390, 844), (820, 1180), (1180, 820)]:
                p.set_viewport_size({'width': vw, 'height': vh})
                self.open_scene(aid, sid)
                mobile.settle_layout(p)
                self.assert_no_overflow()
                metric = p.evaluate("""() => {
                    const board=document.querySelector('.consistent-fit .fit-board');
                    const cell=board.querySelector('.fit-cell').getBoundingClientRect();
                    const palette=document.querySelector('.consistent-fit .fit-palette');
                    const pieces=[...palette.querySelectorAll('[data-fit-piece]')];
                    return {unit:cell.width,height:cell.height,board:board.getBoundingClientRect().width,
                        paletteWidth:palette.clientWidth,paletteScroll:palette.scrollWidth,
                        sizes:pieces.map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]),
                        tops:pieces.map(e=>e.getBoundingClientRect().top),
                        squares:pieces.flatMap(e=>[...e.querySelectorAll('[data-fit-square]')].map(s=>s.getBoundingClientRect().width))};
                }""")
                self.assertGreaterEqual(metric['unit'], 43.5)
                self.assertLessEqual(metric['unit'], 56.5)
                self.assertAlmostEqual(metric['unit'], metric['height'], delta=1)
                self.assertAlmostEqual(metric['board'], metric['unit']*(cols+(cols-1)/12), delta=2)
                for square in metric['squares']:
                    self.assertAlmostEqual(square, metric['squares'][0], delta=0.5)
                    self.assertLess(square, metric['unit'])
                for width, height in metric['sizes']:
                    self.assertAlmostEqual(width, metric['sizes'][0][0], delta=1)
                    self.assertAlmostEqual(height, metric['sizes'][0][1], delta=1)
                self.assertAlmostEqual(metric['tops'][0], metric['tops'][2], delta=1)
                if cols == 5:
                    self.assertGreater(metric['tops'][3], metric['tops'][2])
                self.assertLessEqual(metric['paletteScroll'], metric['paletteWidth']+1)
                p.locator('[data-fit-piece]').first.tap()
                p.get_by_role('button', name='Rotate', exact=True).tap()
                self.assertEqual(metric['sizes'], p.locator('[data-fit-piece]').evaluate_all(
                    'es=>es.map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height])'))

    def test_tile_fit_used_cards_and_compact_edit_row(self):
        p = self.page
        self.open_scene(42, 'kingdom-split-followup-2')
        rotate = p.get_by_role('button', name='Rotate', exact=True)
        erase = p.get_by_role('button', name='Erase', exact=True)
        expect(rotate).to_be_visible()
        expect(erase).to_be_visible()
        self.assertAlmostEqual(rotate.bounding_box()['y'], erase.bounding_box()['y'], delta=1)
        self.assertAlmostEqual(rotate.bounding_box()['width'], erase.bounding_box()['width'], delta=1)
        data = p.evaluate('AdventureProgress.resolved()')
        piece = data['pieces'][0]
        card = p.locator('[data-fit-piece="'+piece['id']+'"]')
        card.tap()
        for i in range(len(piece['shape'])):
            p.locator('[data-fit-cell="'+str(i)+'"]').tap()
        expect(card).to_be_disabled()
        expect(card).to_have_attribute('aria-pressed', 'false')
        expect(rotate).to_be_disabled()
        # Disabled pieces retain a white card; dim only its contents, not the surface.
        self.assertEqual(card.evaluate('e=>getComputedStyle(e).backgroundColor'), 'rgb(255, 255, 255)')
        self.assertEqual(float(card.evaluate('e=>getComputedStyle(e).opacity')), 1)
        for child in card.locator(':scope > *').all():
            self.assertLess(float(child.evaluate('e=>getComputedStyle(e).opacity')), 1)
        erase.tap()
        p.locator('[data-fit-cell="0"]').tap()
        expect(card).to_be_enabled()
        p.get_by_role('button', name='Undo', exact=True).tap()
        expect(card).to_be_disabled()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        expect(card).to_be_enabled()

    def test_garden_and_airship_new_and_parameterized_chapters(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 42:kingdom-split-followup-1 Moon Seed Shop custom resource names (sparks/moons/seeds, not egg/dragon)
        self.check_viewports(42, 'kingdom-split-followup-1')
        controls_text = p.locator('#puzzleControls').inner_text()
        self.assertIn('sparks', controls_text.lower())
        self.assertIn('moon tokens', controls_text.lower())
        self.assertIn('moon seeds', controls_text.lower())
        self.assertNotIn('egg', controls_text.lower())
        self.solve('moon-seed-shop')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 42:seed-rescue-route exact 20 with visible running sum
        self.check_viewports(42, 'seed-rescue-route')
        expect(p.locator('.score-path-board')).to_have_count(1)
        expect(p.locator('.path-points')).to_have_text('Stones used: 0 of 20')
        expect(p.locator('.path-cell')).to_have_count(16)
        expect(p.locator('.path-cell small')).to_have_count(0)
        for idx,total in [(4,3),(5,6),(9,11),(10,17),(11,20),(15,20)]:
            p.locator(f'[data-path-cell="{idx}"]').tap()
            expect(p.locator('.path-points')).to_have_text(f'Stones used: {total} of 20')
            expect(p.locator('.path-position')).to_have_count(1)
            expect(p.locator(f'[data-path-cell="{idx}"] .path-position')).to_be_visible()
            expect(p.locator('.path-visited')).to_have_count(0)
            expect(p.locator(f'[data-path-cell="{idx}"]')).to_have_class('path-cell path-stone path-traversed')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 42:kingdom-split-followup-2 Legendary 5x4 tile-fit
        self.check_viewports(42, 'kingdom-split-followup-2')
        expect(p.locator('[data-fit-cell]')).to_have_count(20)
        expect(p.locator('[data-fit-piece]')).to_have_count(5)
        cells = p.evaluate('(p)=>TilingPuzzles.solve(p,{limit:1}).solutions[0]', p.evaluate('AdventureProgress.resolved()'))
        pieces = p.evaluate('AdventureProgress.resolved().pieces')
        for piece in pieces:
            p.locator(f'[data-fit-piece="{piece["id"]}"]').tap()
            for i, ident in enumerate(cells):
                if ident == piece['id']:
                    p.locator(f'[data-fit-cell="{i}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 33:airship-platform-supports Explorer top-view photograph
        self.check_viewports(33, 'airship-platform-supports')
        self.solve('airship-platform-supports')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 33:tower-network-followup-2 3-station cycle diagram renders cleanly inside viewBox
        self.check_viewports(33, 'tower-network-followup-2')
        self.solve('airship-landing-sign')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 33:airship-docking-schedule two-leg transfer uses neutral non-train feedback
        self.check_viewports(33, 'airship-docking-schedule')
        p.locator('[data-timetable-leg="0"][data-timetable-choice="B"]').tap()
        p.locator('[data-timetable-leg="1"][data-timetable-choice="D"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        self.assertNotIn('between trains', p.locator('#feedback').inner_text())
        p.locator('[data-timetable-leg="1"][data-timetable-choice="E"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_lighthouse_library_and_fountain(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 39:crystal-reactor-followup-1 right-edge reflection
        self.check_viewports(39, 'crystal-reactor-followup-1')
        self.solve('lighthouse-mirror')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 39:lighthouse-storage-chart coordinate decode LENSES
        self.check_viewports(39, 'lighthouse-storage-chart')
        self.solve('lighthouse-storage-chart')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 17:lock preserves Bookmark story and 17:key solves owl
        self.open_scene(17, 'lock')
        self.assertIn('Bookmark', p.locator('#storyText').inner_text())
        self.open_scene(17, 'key')
        p.locator('#wordAnswer').fill('owl')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 17:spell Torn Dream Page: verify WebKit SVG text bounding boxes fit inside note bounds without clipping
        self.check_viewports(17, 'spell')
        expect(p.locator('.image-piece')).to_have_count(6)
        expect(p.locator('[data-image-slot]')).to_have_count(4)
        # Check the assembled full preview / piece SVG text width fits strictly inside frame bounds
        data = p.evaluate('AdventureProgress.resolved()')
        for i, pid in enumerate(data['solutionPieces']):
            p.locator(f'[data-image-piece="{pid}"]').tap()
            turns = p.evaluate('(id)=>AdventureProgress.challenge().image.turns[id]', pid)
            for _ in range((4 - turns) % 4):
                p.locator('[data-image-action="rotate"]').tap()
            p.locator(f'[data-image-slot="{i}"]').tap()
        bbox_ok = p.evaluate("""() => {
            const texts = [...document.querySelectorAll('.assembly-art text')];
            return texts.length >= 4 && texts.every(t => {
                const b = t.getBBox();
                return b.width > 0 && b.x >= 16 && (b.x + b.width) <= 224;
            });
        }""")
        self.assertTrue(bbox_ok, '17:spell riddle text clipped outside noteArt box bounds in WebKit')
        p.locator('[data-image-answer="clock"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 17:ending Dream character reverse swaps
        self.check_viewports(17, 'ending')
        self.solve('dream-character-seats')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 19:rune-floor-followup-1 Toothbrush Pump gear-train + countTeeth
        self.check_viewports(19, 'rune-floor-followup-1')
        p.locator('[data-gear-teeth="A"]').fill('6')
        p.locator('[data-gear-teeth="B"]').fill('6')
        p.locator('#gearTurns').fill('2')
        p.locator('[data-gear-direction="counterclockwise"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 19:rune-floor-followup-2 Fountain water-sync
        p.emulate_media(reduced_motion='reduce')
        self.check_viewports(19, 'rune-floor-followup-2')
        self.assertIn('fountain', p.locator('.water-diagram').get_attribute('aria-label').lower())
        p.locator('[data-release="A"][data-beat="1"]').tap()
        p.locator('[data-release="B"][data-beat="3"]').tap()
        expect(p.locator('[data-release="C"]')).to_have_count(0)
        p.get_by_role('button', name='Run the machine', exact=True).tap()
        expect(p.locator('#next')).to_be_visible(timeout=5000)

    def test_moon_boot_and_penguin_sled_redesigned_chapters(self):
        p = self.page
        p.emulate_media(reduced_motion='reduce')
        p.set_viewport_size({'width': 390, 'height': 844})

        # 9:mailbags Punched Space Map fold/unfold
        self.check_viewports(9, 'mailbags')
        self.solve('moon-boot-fold')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 9:cargo Suspicious Cargo Records set_deduction
        self.check_viewports(9, 'cargo')
        self.assertIn('Record A', p.locator('#puzzleControls').inner_text())
        self.solve('moon-cargo-records')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 9:snacks Robot With Broken Button: no left-turn count input, neutral feedback without "Beta"
        self.check_viewports(9, 'snacks')
        expect(p.locator('#robotLeftTurns')).to_have_count(0)
        p.locator('[data-action="forward"]').tap()
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#feedback')).to_contain_text('destination')
        self.assertNotIn('Beta', p.locator('#feedback').inner_text())
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        self.solve('moon-boot-robot')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 11:stamps 6-box balance capped at maxWeighings = 2
        self.check_viewports(11, 'stamps')
        expect(p.locator('[data-scale-box]')).to_have_count(6)
        expect(p.locator('.scale-count')).to_have_text('Weighings used: 0 / 2')
        p.locator('[data-scale-box="1"]').tap()
        p.locator('[data-scale-box="2"]').tap()
        p.get_by_role('button', name='Right pan', exact=True).tap()
        p.locator('[data-scale-box="3"]').tap()
        p.locator('[data-scale-box="4"]').tap()
        p.get_by_role('button', name='Weigh boxes', exact=True).tap()
        expect(p.locator('.scale-count')).to_have_text('Weighings used: 1 / 2')

        p.get_by_role('button', name='Clear plan', exact=True).tap()
        p.locator('[data-scale-box="3"]').tap()
        p.get_by_role('button', name='Right pan', exact=True).tap()
        p.locator('[data-scale-box="4"]').tap()
        p.get_by_role('button', name='Weigh boxes', exact=True).tap()
        expect(p.locator('.scale-count')).to_have_text('Weighings used: 2 / 2')
        expect(p.get_by_role('button', name='Weigh boxes', exact=True)).to_be_disabled()
        p.locator('#heavyBoxAnswer').fill('4')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 11:cocoa Sled Junction railway SVG reflects parameterized S1/S2/S3 & Blue-top/Red-bottom stations
        self.check_viewports(11, 'cocoa')
        svg = p.locator('.railway-diagram')
        aria = svg.get_attribute('aria-label')
        self.assertIn('S1 right leads to the upper input of S3', aria)
        self.assertIn('S2 left leads to the lower input of S3', aria)
        self.assertIn('S3 straight sends the upper input to Blue Station and the lower input to Red Station', aria)
        self.assertIn('sled', aria)
        expect(p.locator('[data-train-marker="Red"]')).to_have_count(1)
        expect(p.locator('[data-train-marker="Blue"]')).to_have_count(1)
        p.locator('[data-switch="S1"]').tap()
        p.locator('[data-switch="S2"]').tap()
        p.locator('[data-switch="S3"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible(timeout=5000)

        # 11:welcome Broken Ice Bridge domino chain with Start: 2 / End: 6 labels
        self.check_viewports(11, 'welcome')
        ctrl_text = p.locator('#puzzleControls').inner_text()
        self.assertIn('Start 2', ctrl_text)
        self.assertIn('Café 6', ctrl_text)
        self.solve('ice-bridge-chain')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()


if __name__ == '__main__':
    unittest.main()
