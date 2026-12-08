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

    def test_visual_and_interaction_polish(self):
        p = self.page
        # 1. Storm Shelter: simple house emojis, no custom SVG diagram
        self.open_scene(1, 'shelter')
        expect(p.locator('.shelter-illustration')).to_have_count(0)
        expect(p.locator('.choice-card-icon')).to_have_count(4)
        self.assertEqual(p.locator('.choice-card-icon').first.inner_text(), '🏠')

        # 2. Mystery Mansion Bookshelf: proportional heights on a common baseline
        self.open_scene(7, 'books')
        books = p.evaluate(
            """() => [...document.querySelectorAll('.illustrated-book')].map(el => {
                const spine = el.querySelector('.book-spine').getBoundingClientRect();
                return { cm: parseInt(el.querySelector('.book-height').textContent, 10), h: spine.height, bottom: Math.round(spine.bottom) };
            })"""
        )
        self.assertEqual(len(books), 4)
        self.assertEqual(len(set(b['bottom'] for b in books)), 1)
        by_cm = {b['cm']: b['h'] for b in books}
        self.assertAlmostEqual(by_cm[24] / by_cm[12], 2.0, delta=0.05)

        # 3. Coral Express / Top View: simple filled square '■' instead of '■ tower'
        p.goto(self.base + '#home')
        top_target = p.evaluate(
            """() => {
                for (const c of AdventureCatalog.visibleCampaigns) {
                    for (const s of c.scenes) {
                        if (s.puzzle && s.puzzle.type === 'reasoning') {
                            const bp = BoardPuzzles.find(b => b.id === s.puzzle.puzzleId);
                            if (bp && bp.mechanic === 'top_view') return [c.id, s.id];
                        }
                    }
                }
                return null;
            }"""
        )
        if top_target:
            self.open_scene(top_target[0], top_target[1])
            first_cell = p.locator('.bonus-grid button').first
            first_cell.tap()
            self.assertEqual(first_cell.inner_text().strip(), '■')

        # 4. Audio clues (multi-recording): compact Listen/Stop rows, starting second stops first
        self.open_scene(44, 'spy-investigation')
        expect(p.locator('[data-listening-speed]')).to_have_count(0)
        b1 = p.locator('[data-listening-play="w1"]')
        b2 = p.locator('[data-listening-play="w2"]')
        b1.tap()
        expect(b1).to_have_text('Stop')
        b2.tap()
        expect(b1).to_have_text('Listen')
        expect(b2).to_have_text('Stop')

        # 5. Maple Syrup Investigation: concise shortLabels on buttons, full label in evidence panel
        self.open_scene(45, 'syrup-investigation')
        expect(p.locator('[data-inspect="weather-manual"]')).to_contain_text('Machine manual')
        p.locator('[data-inspect="weather-manual"]').tap()
        expect(p.locator('.inspection-evidence h3')).to_contain_text('Weather machine manual')

        # 6. Homework Footprints: 3 distinct trail colors and dash patterns
        self.open_scene(46, 'homework-footprints')
        trails = p.evaluate(
            """() => {
                const lines = [...document.querySelectorAll('.grid-select-svg line')];
                return {
                    colors: new Set(lines.map(l => l.getAttribute('stroke'))).size,
                    dashes: new Set(lines.map(l => l.getAttribute('stroke-dasharray'))).size
                };
            }"""
        )
        self.assertEqual(trails['colors'], 3)
        self.assertEqual(trails['dashes'], 3)

        # 7. Homework Worksheet Investigation: 4 structured cards
        self.open_scene(46, 'homework-investigation')
        expect(p.locator('.inspection-choices.is-structured .inspection-choice-card')).to_have_count(4)
        expect(p.locator('[data-evidence-choice="D"] .inspection-card-details li')).to_have_count(3)

