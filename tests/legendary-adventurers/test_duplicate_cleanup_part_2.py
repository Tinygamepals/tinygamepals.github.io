import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class DuplicateCleanupPart2UI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            """
            window.SpeechSynthesisUtterance = function(t) { this.text = t; this.rate = 1; };
            Object.defineProperty(window, 'speechSynthesis', {
                configurable: true,
                value: {
                    speaking: false,
                    cancel() { this.speaking = false; },
                    speak(u) { window.lastSpoken = u.text; this.speaking = false; }
                }
            });
            """
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    open_scene = mobile.BonusMobileTests.open_scene
    open_checkpoint = mobile.BonusMobileTests.open_checkpoint

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_branching_tower_network_and_preserved_maple_syrup(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})
        self.open_scene(33, 'tower-network-followup-1')
        expect(p.locator('.pipe-grid')).to_have_count(1)
        expect(p.locator('.tile-blocked')).to_have_count(3)
        expect(p.locator('[data-pipe-endpoint^="exit-signal-"]')).to_have_count(2)
        self.assert_no_overflow()

        # Check wrong orientation gives cable-appropriate feedback (no maple syrup leak)
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        feedback_text = p.locator('#feedback').inner_text().lower()
        self.assertNotIn('syrup', feedback_text)
        self.assertNotIn('water', feedback_text)

        # Solve with an alternate valid orientation: rotate initial [0,1,1,1,1,0,0,2,1] -> [0,0,2,0,0,0,0,0,2]
        # taps needed: tile 1:3, tile 2:1, tile 3:3, tile 4:3, tile 7:2, tile 8:1
        for idx, taps in [(1, 3), (2, 1), (3, 3), (4, 3), (7, 2), (8, 1)]:
            for _ in range(taps):
                p.locator(f'[data-pipe-tile="{idx}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # Regression: Maple Syrup still keeps Check the pipes and dual exits
        self.open_scene(45, 'syrup-pipes')
        expect(p.locator('[data-pipe-endpoint="exit-water"]')).to_have_count(1)
        expect(p.locator('[data-pipe-endpoint="exit-syrup"]')).to_have_count(1)
        expect(p.get_by_role('button', name='Check the pipes', exact=True)).to_be_visible()

    def test_railway_switches_sequential_simulation_and_state(self):
        p = self.page
        for vw, vh in [(375, 812), (390, 844)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            self.open_scene(16, 'luggage')
            expect(p.locator('.railway-diagram')).to_have_count(1)
            expect(p.locator('[data-train-marker]')).to_have_count(2)
            expect(p.locator('[data-switch]')).to_have_count(3)
            self.assert_no_overflow()

        # Toggling S1 only affects S1 and does not auto-validate
        p.locator('[data-switch="S1"]').tap()
        expect(p.locator('[data-switch="S1"] .railway-state')).to_have_text('Left')
        expect(p.locator('[data-switch="S2"] .railway-state')).to_have_text('Left')
        expect(p.locator('[data-switch="S3"] .railway-state')).to_have_text('Crossed')
        expect(p.locator('#next')).not_to_be_visible()

        # Check answer runs sequential simulation and reports both train destinations
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('.railway-status')).to_contain_text('Red train → Blue Station.')
        expect(p.locator('.railway-status')).to_contain_text('Blue train → siding.')
        expect(p.locator('#next')).not_to_be_visible()

        # Solve: S1=left (already), toggle S2 -> right, toggle S3 -> straight
        p.locator('[data-switch="S2"]').tap()
        p.locator('[data-switch="S3"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        expect(p.locator('.railway-status')).to_contain_text('Red train → Red Station.')
        expect(p.locator('.railway-status')).to_contain_text('Blue train → Blue Station.')

    def test_clockwork_switches_and_level_lever(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 15:keeper 3-switch toggle deduction
        self.open_scene(15, 'keeper')
        expect(p.locator('[data-switch-toggle]')).to_have_count(3)
        expect(p.locator('.visual-fact-card')).to_have_count(3)
        before_lamps = p.locator('.visual-fact-cards').inner_text()
        self.assert_no_overflow()

        # Toggle A and C -> wrong; lamp clues stay immutable
        p.locator('[data-switch-toggle="A"]').tap()
        p.locator('[data-switch-toggle="C"]').tap()
        expect(p.locator('[data-switch-toggle="A"]')).to_have_attribute('aria-pressed', 'true')
        expect(p.locator('[data-switch-toggle="C"]')).to_have_attribute('aria-pressed', 'true')
        self.assertEqual(p.locator('.visual-fact-cards').inner_text(), before_lamps)
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()

        # Fix to A + B
        p.locator('[data-switch-toggle="C"]').tap()
        p.locator('[data-switch-toggle="B"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 15:lock level SVG lever with equal-spaced ticks
        self.open_scene(15, 'lock')
        expect(p.locator('.lever-svg')).to_have_count(1)
        beam_box = p.locator('.lever-svg rect').first.bounding_box()
        self.assertLess(beam_box['height'], 14)  # flat beam, zero tilt
        self.assert_no_overflow()
        p.locator('[data-choice-value="2 units"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-choice-value="3 units"]').tap()
        expect(p.locator('#next')).to_be_visible()

    def test_stone_bridge_budget_path_rainbow_transform_and_parade_charades(self):
        p = self.page
        for vw, vh in [(375, 812), (390, 844)]:
            p.set_viewport_size({'width': vw, 'height': vh})

            # 34:stone-bridge-followup-1 exact budget
            self.open_scene(34, 'stone-bridge-followup-1')
            expect(p.locator('.path-cell.path-stone')).to_have_count(16)
            self.assertNotIn('🍎', p.locator('#puzzleControls').inner_text())
            self.assertNotIn('🍐', p.locator('#puzzleControls').inner_text())
            expect(p.locator('.path-points')).to_have_text('Stones used: 0 of 12')
            self.assert_no_overflow()

        # Try an over-budget route: 0 -> 1(2) -> 2(4) -> 3(1) -> 7(4) -> 11(2) -> 15(0) = 13
        for cell in [1, 2, 3, 7, 11, 15]:
            p.locator(f'[data-path-cell="{cell}"]').tap()
        expect(p.locator('.path-points')).to_have_text('Stones used: 13 of 12')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('13 stone units, but the route must use exactly 12')
        expect(p.locator('#next')).not_to_be_visible()

        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for cell in [4, 8, 12, 13, 14, 15]:
            p.locator(f'[data-path-cell="{cell}"]').tap()
        expect(p.locator('.path-points')).to_have_text('Stones used: 12 of 12')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 43:rainbow transformation with repeated Yellow
        self.open_scene(43, 'rainbow')
        expect(p.locator('.rainbow-start-chip')).to_have_count(6)
        self.assert_no_overflow()
        for color in ['Purple', 'Yellow', 'Red', 'Green', 'Yellow', 'Orange']:
            p.locator(f'.rainbow-palette [data-card-value="{color}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 10:parade uses solo charades from disjoint {I, L, V}
        self.open_scene(10, 'parade')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertIn(data['letter'], ['I', 'L', 'V'])
        expect(p.locator('.pose-illustration')).to_have_count(1)
        self.assert_no_overflow()
        p.get_by_role('button', name='I practiced the letter myself', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_responsive_tablet_viewports(self):
        p = self.page
        for vw, vh in [(820, 1180), (1180, 820)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            for adv_id, scene_id in [
                (33, 'tower-network-followup-1'),
                (16, 'luggage'),
                (15, 'keeper'),
                (15, 'lock'),
                (34, 'stone-bridge-followup-1'),
                (43, 'rainbow'),
            ]:
                self.open_scene(adv_id, scene_id)
                self.assert_no_overflow()
