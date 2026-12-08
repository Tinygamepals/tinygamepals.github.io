import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class UIStabilizationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            "window.SpeechSynthesisUtterance=function(t){this.text=t;};"
            "Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.lastSpoken=u.text}}});"
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    def open_scene(self, adventure_id, scene_id, seed='ui-stab-seed'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """([id, sid, seed]) => {
                const s = AdventureStore.fresh();
                s.activeAdventure = id;
                const c = AdventureCatalog.campaigns.find(x => x.id === id);
                const a = AdventureStore.getAdventure(s, c);
                a.seed = seed;
                a.currentScene = sid;
                a.completedScenes = [];
                a.puzzles = {};
                AdventureProgress.replace(s);
            }""",
            [adventure_id, scene_id, seed],
        )
        p.goto(self.base + f'#adventure-{adventure_id}')
        expect(p.locator('#playScreen')).to_be_visible()

    def test_numeric_code_direct_entry_and_semantic_clue_wrapping(self):
        p = self.page
        self.open_scene(8, 'phoenix')
        expect(p.locator('.digit-pad')).to_have_count(0)
        expect(p.locator('#answer')).to_have_attribute('inputmode', 'numeric')
        expect(p.locator('.clue-phrase')).not_to_have_count(0)
        # Preserve leading zero input
        p.locator('#answer').fill('042')
        expect(p.locator('#answer')).to_have_value('042')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.locator('#answer').press('Enter')
        expect(p.locator('#next')).to_be_visible()

    def test_magic_square_layout_reset_and_valid_solution(self):
        p = self.page
        self.open_scene(8, 'square')
        board = p.locator('.grid-board')
        expect(board).to_be_visible()
        metrics = p.evaluate(
            """() => {
                const b = document.querySelector('.grid-board').getBoundingClientRect();
                const parent = document.querySelector('#puzzleControls').getBoundingClientRect();
                const cells = [...document.querySelectorAll('.grid-board input')].map(n => {
                    const r = n.getBoundingClientRect();
                    return { w: r.width, h: r.height, ro: n.readOnly, val: n.value };
                });
                return { leftOffset: b.left - parent.left, width: b.width, cells };
            }"""
        )
        self.assertLessEqual(metrics['width'], 256)
        self.assertLess(metrics['leftOffset'], 24)
        self.assertEqual(len(metrics['cells']), 9)
        for c in metrics['cells']:
            self.assertAlmostEqual(c['w'], c['h'], delta=2.0)

        # Enter wrong answer, verify feedback clears on edit, and Reset puzzle preserves givens
        inputs = p.locator('.grid-board input')
        editable = [i for i, c in enumerate(metrics['cells']) if not c['ro']]
        for i in editable:
            inputs.nth(i).fill('1')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        inputs.nth(editable[0]).fill('9')
        expect(p.locator('#feedback')).to_have_text('')

        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for i, c in enumerate(metrics['cells']):
            if c['ro']:
                expect(inputs.nth(i)).to_have_value(c['val'])
            else:
                expect(inputs.nth(i)).to_have_value('')

        # Solve with a valid magic square matching the given
        data = p.evaluate('AdventureProgress.resolved()')
        sol = data['answer']
        for i, val in enumerate(sol):
            if not metrics['cells'][i]['ro']:
                inputs.nth(i).fill(str(val))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_logic_quote_cards_and_silent_charades_speech_isolation(self):
        p = self.page
        self.open_scene(8, 'owls')
        expect(p.locator('.logic-clue-card')).to_have_count(3)
        expect(p.locator('.choices .choice')).to_have_count(3)
        # Answer buttons do not repeat full quotes
        for i in range(3):
            self.assertNotIn('“', p.locator('.choices .choice').nth(i).inner_text())

        # Silent Magicians: letter-charades, no timer, secret excluded from Read aloud
        self.open_scene(8, 'silent')
        expect(p.locator('.charades-secret')).to_have_count(1)
        expect(p.locator('.pose-clock')).to_have_count(0)
        letter = p.evaluate('AdventureProgress.resolved().letter')
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        self.assertNotIn(f'Your secret letter: {letter}', spoken)
        p.get_by_role('button', name='I practiced the letter myself', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_wizard_grouped_inspection_responsive_grid(self):
        p = self.page
        # iPhone portrait (390x844): 3 evidence in 1 row, 4 suspects in 2x2 grid
        self.open_scene(8, 'wizard')
        expect(p.locator('.inspection-objects[data-count="3"]')).to_have_count(1)
        expect(p.locator('.inspection-objects[data-count="4"]')).to_have_count(1)
        expect(p.locator('[data-inspect="quill"]')).to_contain_text('Quill')
        expect(p.locator('[data-inspect="quill"]')).to_have_attribute('aria-label', 'Professor Quill, inspect')
        iphone_rows = p.evaluate(
            """() => {
                const tops = [...document.querySelectorAll('.inspection-objects[data-count="4"] button')].map(b => Math.round(b.getBoundingClientRect().top));
                return new Set(tops).size;
            }"""
        )
        self.assertEqual(iphone_rows, 2)

        # iPad portrait (820x1180): 4 suspects in 1 row
        p.set_viewport_size({'width': 820, 'height': 1180})
        ipad_rows = p.evaluate(
            """() => {
                const tops = [...document.querySelectorAll('.inspection-objects[data-count="4"] button')].map(b => Math.round(b.getBoundingClientRect().top));
                return new Set(tops).size;
            }"""
        )
        self.assertEqual(ipad_rows, 1)

    def test_subset_sum_hides_automatic_running_sum(self):
        p = self.page
        p.goto(self.base + '#home')
        # Find a subset_sum board scene dynamically from the catalog
        target = p.evaluate(
            """() => {
                for (const c of AdventureCatalog.visibleCampaigns) {
                    for (const s of c.scenes) {
                        if (s.puzzle && s.puzzle.type === 'reasoning') {
                            const bp = BoardPuzzles.find(b => b.id === s.puzzle.puzzleId);
                            if (bp && bp.mechanic === 'subset_sum') return [c.id, s.id];
                        }
                    }
                }
                return null;
            }"""
        )
        if target:
            self.open_scene(target[0], target[1])
            p.locator('.crystal-card').first.tap()
            summary = p.locator('.board-summary').inner_text()
            self.assertNotIn(' of ', summary)
