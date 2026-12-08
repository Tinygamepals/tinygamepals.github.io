import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class DuplicateCleanupPart1UI(unittest.TestCase):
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

    def test_canal_currents_loop_undo_reset_and_legal_solve(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})
        self.open_scene(19, 'rune-floor-followup-2')
        expect(p.locator('.canal-maze')).to_have_count(1)
        expect(p.locator('.canal-maze .maze-cell.is-current')).to_have_count(5)
        self.assert_no_overflow()

        # Move right into current (1,0) -> (down arrow), then try illegal right/left
        p.locator('#puzzleControls').get_by_role('button', name='Right', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 1')
        p.locator('#puzzleControls').get_by_role('button', name='Right', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('canal current only flows down')
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 1')
        p.locator('#puzzleControls').get_by_role('button', name='Left', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('canal current only flows down')
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 1')

        # Follow down into (1,1) -> (up arrow), verify loop and escape via Undo and Reset
        p.locator('#puzzleControls').get_by_role('button', name='Down', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 2')
        p.locator('#puzzleControls').get_by_role('button', name='Down', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('canal current only flows up')
        p.get_by_role('button', name='Undo', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 1')
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Steps taken: 0')

        # Solve using verified 8-step legal route
        for direction in ['Down', 'Down', 'Right', 'Right', 'Right', 'Down', 'Right', 'Down']:
            p.locator('#puzzleControls').get_by_role('button', name=direction, exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_missing_object_memory_privacy_and_combinatorics_transfer_scale(self):
        p = self.page
        for width, height in [(375, 812), (390, 844)]:
            p.set_viewport_size({'width': width, 'height': height})

            # 11:packing missing-object memory
            self.open_scene(11, 'packing')
            expect(p.locator('.memory-items .memory-word-card')).to_have_count(5)
            p.get_by_role('button', name='Hide and recall', exact=True).tap()
            expect(p.locator('.memory-items')).to_be_hidden()
            expect(p.locator('.memory-items span')).to_have_count(0)
            expect(p.locator('.memory-remaining .memory-word-card')).to_have_count(4)
            expect(p.locator('.memory-missing-choices .memory-word-card')).to_have_count(5)
            p.locator('#readAloud').tap()
            spoken = p.evaluate('window.lastSpoken || ""')
            self.assertNotIn('Rope', spoken.split('Which one is missing?')[0])
            p.locator('#readAloud').tap()
            p.locator('.memory-missing-choices [data-card-value="Fish"]').tap()
            expect(p.locator('.memory-missing-choices [data-card-value="Fish"]')).to_have_attribute('aria-pressed', 'true')
            p.get_by_role('button', name='Show words again', exact=True).tap()
            expect(p.locator('.memory-items .memory-word-card')).to_have_count(5)
            p.get_by_role('button', name='Hide and recall', exact=True).tap()
            expect(p.locator('.memory-missing-choices [aria-pressed="true"]')).to_have_count(0)
            p.locator('.memory-missing-choices [data-card-value="Fish"]').tap()
            p.get_by_role('button', name='Check answer', exact=True).tap()
            expect(p.locator('#next')).not_to_be_visible()
            p.locator('.memory-missing-choices [data-card-value="Rope"]').tap()
            p.get_by_role('button', name='Check answer', exact=True).tap()
            expect(p.locator('#next')).to_be_visible()
            self.assert_no_overflow()

        # 11:stamps combinatorics (5), 11:cocoa transfer (3), 9:snacks cargo scale (4)
        for adv_id, scene_id, bad, good, selector in [
            (11, 'stamps', '6', '5', '.visual-group-row'),
            (11, 'cocoa', '4', '3', '.visual-fact-card'),
            (9, 'snacks', '2', '4', '.visual-fact-card'),
        ]:
            for width, height in [(375, 812), (390, 844)]:
                p.set_viewport_size({'width': width, 'height': height})
                self.open_scene(adv_id, scene_id)
                self.assertGreaterEqual(p.locator(selector).count(), 2)
                self.assert_no_overflow()
            p.locator('#answer').fill(bad)
            p.get_by_role('button', name='Check answer', exact=True).tap()
            expect(p.locator('#next')).not_to_be_visible()
            p.locator('#answer').fill(good)
            p.get_by_role('button', name='Check answer', exact=True).tap()
            expect(p.locator('#next')).to_be_visible()

    def test_starlight_magic_triangle_and_rotated_constellation(self):
        p = self.page
        for width, height in [(375, 812), (390, 844)]:
            p.set_viewport_size({'width': width, 'height': height})
            self.open_scene(18, 'square')
            expect(p.locator('.assignment-placement--triangle')).to_have_count(1)
            expect(p.locator('[data-space]')).to_have_count(6)
            expect(p.locator('.triangle-side-total')).to_have_count(3)
            self.assert_no_overflow()

            boxes = p.locator('[data-space]').evaluate_all(
                'els => els.map(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, w: r.width, h: r.height }; })'
            )
            for b in boxes:
                self.assertGreaterEqual(b['w'], 44)
                self.assertGreaterEqual(b['h'], 44)
            for i in range(len(boxes)):
                for j in range(i + 1, len(boxes)):
                    a, b = boxes[i], boxes[j]
                    overlap = not (a['right'] <= b['x'] + 1 or b['right'] <= a['x'] + 1 or a['bottom'] <= b['y'] + 1 or b['bottom'] <= a['y'] + 1)
                    self.assertFalse(overlap, f'Triangle buttons {i} and {j} overlap at {width}x{height}')

        # Partial side summing to 10 must stay strictly neutral (identical neutral styling to unfilled totals)
        for space_idx, num in enumerate(['1', '4', '5']):
            p.locator(f'[data-assignment-piece="{num}"]').tap()
            p.locator(f'[data-space="{space_idx}"]').tap()
        expect(p.locator('.triangle-side-total').nth(0)).to_have_text('Left side: 10')
        expect(p.locator('.triangle-side-total').nth(2)).to_have_text('Right side: 1')
        bg_left = p.locator('.triangle-side-total').nth(0).evaluate('e => getComputedStyle(e).backgroundColor')
        bg_right = p.locator('.triangle-side-total').nth(2).evaluate('e => getComputedStyle(e).backgroundColor')
        self.assertEqual(bg_left, bg_right)

        # Alternate valid permutation [3, 2, 5, 4, 1, 6] accepted
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for space_idx, num in enumerate(['3', '2', '5', '4', '1', '6']):
            p.locator(f'[data-assignment-piece="{num}"]').tap()
            p.locator(f'[data-space="{space_idx}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 18:circuit constellation rotation (4 equal-size 3x3 diagrams, Chart B solves)
        p.set_viewport_size({'width': 390, 'height': 844})
        self.open_scene(18, 'circuit')
        expect(p.locator('.star-grid-reference')).to_have_count(1)
        cards = p.locator('.star-grid-choice')
        expect(cards).to_have_count(4)
        self.assert_no_overflow()
        sizes = cards.evaluate_all('els => els.map(e => [e.getBoundingClientRect().width, e.getBoundingClientRect().height])')
        self.assertLessEqual(max(s[0] for s in sizes) - min(s[0] for s in sizes), 2.0)
        self.assertLessEqual(max(s[1] for s in sizes) - min(s[1] for s in sizes), 2.0)
        p.locator('.star-grid-choice[data-choice-value="Chart A"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('.star-grid-choice[data-choice-value="Chart B"]').tap()
        expect(p.locator('#next')).to_be_visible()
